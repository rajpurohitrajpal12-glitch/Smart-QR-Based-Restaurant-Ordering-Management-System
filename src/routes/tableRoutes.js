const express = require('express');
const { body } = require('express-validator');
const db = require('../config/db');
const { authenticate, requireRole } = require('../middleware/auth');
const { handleValidation } = require('../middleware/errorHandler');
const { generateTableQrPayload } = require('../utils/qrHelper');
const { broadcast } = require('../utils/eventBus');

const router = express.Router();

// GET /api/tables (Lists tables + active QR code + active order count)
router.get('/', async (req, res, next) => {
  try {
    const { rows } = await db.query(
      `SELECT t.*,
              q.token AS qr_token,
              q.qr_url,
              q.qr_image_data,
              q.scans_count,
              u.name AS waiter_name,
              (SELECT COUNT(*) FROM orders o WHERE o.table_id = t.id AND o.status IN ('pending','received','preparing','ready')) AS active_orders_count,
              (SELECT COALESCE(SUM(o.total_amount), 0) FROM orders o WHERE o.table_id = t.id AND o.status != 'rejected' AND o.status != 'cancelled' AND o.payment_status = 'pending') AS pending_bill_amount
       FROM tables t
       LEFT JOIN qr_codes q ON q.table_id = t.id AND q.is_active = 1
       LEFT JOIN users u ON t.assigned_waiter_id = u.id
       ORDER BY t.table_number ASC`
    );
    res.json({ success: true, tables: rows });
  } catch (err) {
    next(err);
  }
});

// GET /api/tables/qr/:token (QR-based table identification)
router.get('/qr/:token', async (req, res, next) => {
  try {
    const token = req.params.token.trim();
    const { rows } = await db.query(
      `SELECT t.*, q.id AS qr_id, q.token AS qr_token, q.qr_url, q.scans_count, r.name AS restaurant_name, r.tax_rate, r.currency
       FROM qr_codes q
       JOIN tables t ON q.table_id = t.id
       JOIN restaurants r ON t.restaurant_id = r.id
       WHERE q.token = ? AND q.is_active = 1`,
      [token]
    );
    if (!rows.length) {
      return res.status(404).json({ success: false, message: 'Invalid or expired table QR code.' });
    }
    const tableInfo = rows[0];
    await db.query('UPDATE qr_codes SET scans_count = scans_count + 1 WHERE id = ?', [tableInfo.qr_id]);

    const activeOrdersRes = await db.query(
      `SELECT * FROM orders
       WHERE table_id = ? AND status NOT IN ('completed', 'rejected', 'cancelled')
       ORDER BY created_at DESC`,
      [tableInfo.id]
    );

    res.json({
      success: true,
      table: {
        ...tableInfo,
        scans_count: Number(tableInfo.scans_count) + 1
      },
      activeOrders: activeOrdersRes.rows
    });
  } catch (err) {
    next(err);
  }
});

// POST /api/tables (Admin: create table + auto generate QR)
router.post(
  '/',
  authenticate,
  requireRole('admin'),
  [
    body('table_number').trim().isLength({ min: 1, max: 20 }).withMessage('Table number is required.'),
    body('capacity').optional().isInt({ min: 1, max: 24 }),
    body('zone').optional().trim().isLength({ min: 2, max: 80 })
  ],
  handleValidation,
  async (req, res, next) => {
    try {
      const { table_number, capacity = 4, zone = 'Main Dining', assigned_waiter_id = null } = req.body;
      const existing = await db.query('SELECT id FROM tables WHERE table_number = ?', [table_number.trim()]);
      if (existing.rows.length) {
        return res.status(409).json({ success: false, message: `Table ${table_number} already exists.` });
      }

      const tableRes = await db.query(
        `INSERT INTO tables (restaurant_id, table_number, capacity, zone, status, assigned_waiter_id)
         VALUES (1, ?, ?, ?, 'available', ?)`,
        [table_number.trim(), Number(capacity), zone, assigned_waiter_id ? Number(assigned_waiter_id) : null]
      );
      const tableId = tableRes.insertId;
      const { token, qrUrl, qrImageData } = await generateTableQrPayload(table_number.trim());

      await db.query(
        `INSERT INTO qr_codes (restaurant_id, table_id, token, qr_url, qr_image_data, scans_count, is_active)
         VALUES (1, ?, ?, ?, ?, 0, 1)`,
        [tableId, token, qrUrl, qrImageData]
      );

      const { rows } = await db.query(
        `SELECT t.*, q.token AS qr_token, q.qr_url, q.qr_image_data, q.scans_count
         FROM tables t
         LEFT JOIN qr_codes q ON q.table_id = t.id AND q.is_active = 1
         WHERE t.id = ?`,
        [tableId]
      );
      broadcast('table_updated', rows[0]);
      res.status(201).json({ success: true, table: rows[0] });
    } catch (err) {
      next(err);
    }
  }
);

// PUT /api/tables/:id (Admin or Waiter: update status/details)
router.put(
  '/:id',
  authenticate,
  requireRole('admin', 'waiter'),
  [
    body('status').optional().isIn(['available', 'occupied', 'reserved', 'cleaning']).withMessage('Invalid table status.'),
    body('capacity').optional().isInt({ min: 1, max: 24 })
  ],
  handleValidation,
  async (req, res, next) => {
    try {
      const id = Number(req.params.id);
      const existing = await db.query('SELECT * FROM tables WHERE id = ?', [id]);
      if (!existing.rows.length) {
        return res.status(404).json({ success: false, message: 'Table not found.' });
      }
      const cur = existing.rows[0];
      const {
        table_number = cur.table_number,
        capacity = cur.capacity,
        zone = cur.zone,
        status = cur.status,
        assigned_waiter_id = cur.assigned_waiter_id
      } = req.body;

      await db.query(
        `UPDATE tables
         SET table_number = ?, capacity = ?, zone = ?, status = ?, assigned_waiter_id = ?
         WHERE id = ?`,
        [table_number, Number(capacity), zone, status, assigned_waiter_id ? Number(assigned_waiter_id) : null, id]
      );

      const { rows } = await db.query(
        `SELECT t.*, q.token AS qr_token, q.qr_url, q.qr_image_data, q.scans_count, u.name AS waiter_name
         FROM tables t
         LEFT JOIN qr_codes q ON q.table_id = t.id AND q.is_active = 1
         LEFT JOIN users u ON t.assigned_waiter_id = u.id
         WHERE t.id = ?`,
        [id]
      );
      broadcast('table_updated', rows[0]);
      res.json({ success: true, table: rows[0] });
    } catch (err) {
      next(err);
    }
  }
);

// POST /api/tables/:id/qr/regenerate (Admin: generate new unique QR code)
router.post('/:id/qr/regenerate', authenticate, requireRole('admin'), async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const existing = await db.query('SELECT * FROM tables WHERE id = ?', [id]);
    if (!existing.rows.length) {
      return res.status(404).json({ success: false, message: 'Table not found.' });
    }
    const table = existing.rows[0];
    await db.query('UPDATE qr_codes SET is_active = 0 WHERE table_id = ?', [id]);

    const { token, qrUrl, qrImageData } = await generateTableQrPayload(table.table_number);
    await db.query(
      `INSERT INTO qr_codes (restaurant_id, table_id, token, qr_url, qr_image_data, scans_count, is_active)
       VALUES (1, ?, ?, ?, ?, 0, 1)`,
      [id, token, qrUrl, qrImageData]
    );

    const { rows } = await db.query(
      `SELECT t.*, q.token AS qr_token, q.qr_url, q.qr_image_data, q.scans_count
       FROM tables t
       LEFT JOIN qr_codes q ON q.table_id = t.id AND q.is_active = 1
       WHERE t.id = ?`,
      [id]
    );
    res.json({ success: true, table: rows[0] });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/tables/:id (Admin)
router.delete('/:id', authenticate, requireRole('admin'), async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const result = await db.query('DELETE FROM tables WHERE id = ?', [id]);
    if (!result.affectedRows) {
      return res.status(404).json({ success: false, message: 'Table not found.' });
    }
    res.json({ success: true, message: 'Table deleted.' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
