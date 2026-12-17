const express = require('express');
const bcrypt = require('bcryptjs');
const { body } = require('express-validator');
const db = require('../config/db');
const { authenticate, requireRole } = require('../middleware/auth');
const { handleValidation } = require('../middleware/errorHandler');

const router = express.Router();

router.use(authenticate, requireRole('admin'));

// GET /api/admin/analytics
router.get('/analytics', async (req, res, next) => {
  try {
    const summaryRes = await db.query(
      `SELECT
         COUNT(*) AS total_orders,
         COALESCE(SUM(CASE WHEN status NOT IN ('rejected','cancelled') THEN total_amount ELSE 0 END), 0) AS total_revenue,
         COALESCE(SUM(CASE WHEN payment_status = 'paid' THEN total_amount ELSE 0 END), 0) AS collected_revenue,
         SUM(CASE WHEN status IN ('pending','received','preparing','ready') THEN 1 ELSE 0 END) AS active_orders
       FROM orders`
    );

    const customerRes = await db.query(`SELECT COUNT(*) AS total_customers FROM users WHERE role = 'customer'`);
    const guestCustomersRes = await db.query(`SELECT COUNT(DISTINCT customer_name) AS guest_diners FROM orders`);
    const tableStatsRes = await db.query(
      `SELECT COUNT(*) AS total_tables,
              SUM(CASE WHEN status = 'occupied' THEN 1 ELSE 0 END) AS occupied_tables
       FROM tables`
    );
    const reviewStatsRes = await db.query(
      `SELECT COUNT(*) AS total_reviews, COALESCE(AVG(rating), 0) AS avg_rating FROM reviews`
    );

    const dailySalesRes = await db.query(
      `SELECT DATE(created_at) AS sale_date,
              COUNT(*) AS orders_count,
              COALESCE(SUM(total_amount), 0) AS revenue
       FROM orders
       WHERE status NOT IN ('rejected', 'cancelled')
       GROUP BY DATE(created_at)
       ORDER BY sale_date ASC
       LIMIT 14`
    );

    const topDishesRes = await db.query(
      `SELECT oi.item_name,
              SUM(oi.quantity) AS total_qty,
              COALESCE(SUM(oi.total_price), 0) AS total_sales
       FROM order_items oi
       JOIN orders o ON oi.order_id = o.id
       WHERE o.status NOT IN ('rejected', 'cancelled')
       GROUP BY oi.item_name
       ORDER BY total_qty DESC
       LIMIT 6`
    );

    const categorySalesRes = await db.query(
      `SELECT fc.name AS category_name,
              COALESCE(SUM(oi.total_price), 0) AS revenue,
              COALESCE(SUM(oi.quantity), 0) AS items_sold
       FROM food_categories fc
       LEFT JOIN food_items fi ON fi.category_id = fc.id
       LEFT JOIN order_items oi ON oi.food_item_id = fi.id
       GROUP BY fc.id, fc.name
       ORDER BY revenue DESC`
    );

    const summary = summaryRes.rows[0] || {};
    res.json({
      success: true,
      summary: {
        total_orders: Number(summary.total_orders || 0),
        total_revenue: Number(Number(summary.total_revenue || 0).toFixed(2)),
        collected_revenue: Number(Number(summary.collected_revenue || 0).toFixed(2)),
        active_orders: Number(summary.active_orders || 0),
        total_customers: Math.max(
          Number(customerRes.rows[0]?.total_customers || 0),
          Number(guestCustomersRes.rows[0]?.guest_diners || 0)
        ),
        total_tables: Number(tableStatsRes.rows[0]?.total_tables || 0),
        occupied_tables: Number(tableStatsRes.rows[0]?.occupied_tables || 0),
        total_reviews: Number(reviewStatsRes.rows[0]?.total_reviews || 0),
        avg_rating: Number(Number(reviewStatsRes.rows[0]?.avg_rating || 0).toFixed(1))
      },
      dailySales: dailySalesRes.rows,
      topDishes: topDishesRes.rows,
      categorySales: categorySalesRes.rows
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/admin/reports?period=daily|monthly
router.get('/reports', async (req, res, next) => {
  try {
    const period = req.query.period === 'monthly' ? 'monthly' : 'daily';
    const isSqlite = db.getClientType() === 'sqlite';
    const groupExpr =
      period === 'monthly'
        ? isSqlite
          ? "strftime('%Y-%m', created_at)"
          : "DATE_FORMAT(created_at, '%Y-%m')"
        : 'DATE(created_at)';

    const { rows } = await db.query(
      `SELECT ${groupExpr} AS period_label,
              COUNT(*) AS total_orders,
              COALESCE(SUM(subtotal), 0) AS subtotal_sum,
              COALESCE(SUM(tax_amount), 0) AS tax_sum,
              COALESCE(SUM(total_amount), 0) AS revenue_sum,
              SUM(CASE WHEN payment_status = 'paid' THEN 1 ELSE 0 END) AS paid_orders
       FROM orders
       WHERE status NOT IN ('rejected', 'cancelled')
       GROUP BY ${groupExpr}
       ORDER BY period_label DESC`
    );

    res.json({ success: true, period, rows });
  } catch (err) {
    next(err);
  }
});

// Staff Management (Kitchen & Waiter & Admin)
router.get('/staff', async (req, res, next) => {
  try {
    const { rows } = await db.query(
      `SELECT id, restaurant_id, name, email, role, phone, is_active, created_at
       FROM users
       WHERE role IN ('kitchen', 'waiter', 'admin')
       ORDER BY role ASC, id ASC`
    );
    res.json({ success: true, staff: rows });
  } catch (err) {
    next(err);
  }
});

router.post(
  '/staff',
  [
    body('name').trim().isLength({ min: 2, max: 120 }).withMessage('Staff name is required.'),
    body('email').trim().isEmail().normalizeEmail().withMessage('Valid email is required.'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters.'),
    body('role').isIn(['kitchen', 'waiter', 'admin']).withMessage('Role must be kitchen, waiter, or admin.')
  ],
  handleValidation,
  async (req, res, next) => {
    try {
      const { name, email, password, role, phone } = req.body;
      const existing = await db.query('SELECT id FROM users WHERE email = ?', [email]);
      if (existing.rows.length) {
        return res.status(409).json({ success: false, message: 'Email already exists.' });
      }
      const hash = await bcrypt.hash(password, 10);
      const resInsert = await db.query(
        `INSERT INTO users (restaurant_id, name, email, password_hash, role, phone, is_active)
         VALUES (1, ?, ?, ?, ?, ?, 1)`,
        [name, email, hash, role, phone || null]
      );
      const { rows } = await db.query(
        'SELECT id, restaurant_id, name, email, role, phone, is_active, created_at FROM users WHERE id = ?',
        [resInsert.insertId]
      );
      res.status(201).json({ success: true, member: rows[0] });
    } catch (err) {
      next(err);
    }
  }
);

router.patch('/staff/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const existing = await db.query('SELECT * FROM users WHERE id = ?', [id]);
    if (!existing.rows.length) {
      return res.status(404).json({ success: false, message: 'Staff member not found.' });
    }
    const cur = existing.rows[0];
    const {
      name = cur.name,
      role = cur.role,
      phone = cur.phone,
      is_active = cur.is_active
    } = req.body;

    await db.query('UPDATE users SET name = ?, role = ?, phone = ?, is_active = ? WHERE id = ?', [
      name,
      role,
      phone,
      is_active ? 1 : 0,
      id
    ]);

    const { rows } = await db.query(
      'SELECT id, restaurant_id, name, email, role, phone, is_active, created_at FROM users WHERE id = ?',
      [id]
    );
    res.json({ success: true, member: rows[0] });
  } catch (err) {
    next(err);
  }
});

router.delete('/staff/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (id === req.user.id) {
      return res.status(400).json({ success: false, message: 'You cannot delete your own active admin account.' });
    }
    const result = await db.query('DELETE FROM users WHERE id = ?', [id]);
    if (!result.affectedRows) {
      return res.status(404).json({ success: false, message: 'Staff member not found.' });
    }
    res.json({ success: true, message: 'Staff member removed.' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
