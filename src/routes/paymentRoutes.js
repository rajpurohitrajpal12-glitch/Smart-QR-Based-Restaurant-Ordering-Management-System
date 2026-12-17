const express = require('express');
const { body } = require('express-validator');
const db = require('../config/db');
const { authenticate, requireRole } = require('../middleware/auth');
const { handleValidation } = require('../middleware/errorHandler');
const { broadcast } = require('../utils/eventBus');

const router = express.Router();

async function buildReceipt(orderId) {
  const orderRes = await db.query(
    `SELECT o.*, t.table_number, t.zone,
            r.name AS restaurant_name, r.address AS restaurant_address, r.phone AS restaurant_phone, r.currency, r.tax_rate
     FROM orders o
     JOIN tables t ON o.table_id = t.id
     JOIN restaurants r ON o.restaurant_id = r.id
     WHERE o.id = ?`,
    [orderId]
  );
  if (!orderRes.rows.length) return null;
  const order = orderRes.rows[0];

  const itemsRes = await db.query('SELECT * FROM order_items WHERE order_id = ?', [orderId]);
  const payRes = await db.query('SELECT * FROM payments WHERE order_id = ? ORDER BY id DESC LIMIT 1', [orderId]);

  return {
    order,
    items: itemsRes.rows,
    payment: payRes.rows[0] || null
  };
}

// POST /api/payments/checkout (Test Mode Payment Gateway: Cash, UPI, Card, Online)
router.post(
  '/checkout',
  [
    body('order_id').isInt({ min: 1 }).withMessage('Valid order ID is required.'),
    body('payment_method').isIn(['cash', 'upi', 'card', 'online']).withMessage('Unsupported payment method.')
  ],
  handleValidation,
  async (req, res, next) => {
    try {
      const { order_id, payment_method, simulate_failure = false } = req.body;
      const orderRes = await db.query('SELECT * FROM orders WHERE id = ?', [Number(order_id)]);
      if (!orderRes.rows.length) {
        return res.status(404).json({ success: false, message: 'Order not found.' });
      }
      const order = orderRes.rows[0];

      if (simulate_failure) {
        return res.status(402).json({
          success: false,
          message: 'Test payment declined by simulated gateway. Please retry or choose another method.'
        });
      }

      const isDigitalPaid = ['upi', 'card', 'online'].includes(payment_method);
      const nextStatus = isDigitalPaid ? 'paid' : 'pending';
      const txnId = `TXN-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;
      const rcpNo = `RCP-${order.order_number}`;
      const nowStr = new Date().toISOString().slice(0, 19).replace('T', ' ');

      await db.transaction(async (tx) => {
        const existingPay = await tx.query('SELECT id FROM payments WHERE order_id = ? LIMIT 1', [order.id]);
        if (existingPay.rows.length) {
          await tx.query(
            `UPDATE payments
             SET payment_method = ?, payment_gateway = ?, transaction_id = ?, status = ?, paid_at = ?
             WHERE id = ?`,
            [
              payment_method,
              payment_method === 'cash' ? 'Table Cash Register' : 'SmartPay Test Gateway',
              txnId,
              nextStatus,
              isDigitalPaid ? nowStr : null,
              existingPay.rows[0].id
            ]
          );
        } else {
          await tx.query(
            `INSERT INTO payments (order_id, restaurant_id, payment_method, payment_gateway, transaction_id, receipt_number, amount, status, paid_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
              order.id,
              order.restaurant_id,
              payment_method,
              payment_method === 'cash' ? 'Table Cash Register' : 'SmartPay Test Gateway',
              txnId,
              rcpNo,
              order.total_amount,
              nextStatus,
              isDigitalPaid ? nowStr : null
            ]
          );
        }

        await tx.query(`UPDATE orders SET payment_status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?`, [
          nextStatus,
          order.id
        ]);
      });

      const receipt = await buildReceipt(order.id);
      broadcast('payment_updated', { order_id: order.id, payment_status: nextStatus, payment: receipt.payment });

      res.json({
        success: true,
        message: isDigitalPaid
          ? 'Payment successful via SmartPay Test Gateway.'
          : 'Cash payment registered. Please settle with your table waiter.',
        receipt
      });
    } catch (err) {
      next(err);
    }
  }
);

// GET /api/payments/receipt/:orderId
router.get('/receipt/:orderId', async (req, res, next) => {
  try {
    const receipt = await buildReceipt(Number(req.params.orderId));
    if (!receipt) {
      return res.status(404).json({ success: false, message: 'Receipt not found for this order.' });
    }
    res.json({ success: true, receipt });
  } catch (err) {
    next(err);
  }
});

// PATCH /api/payments/:orderId/status (Waiter or Admin confirms Cash payment or refunds)
router.patch(
  '/:orderId/status',
  authenticate,
  requireRole('admin', 'waiter'),
  [body('status').isIn(['pending', 'paid', 'failed', 'refunded']).withMessage('Invalid payment status.')],
  handleValidation,
  async (req, res, next) => {
    try {
      const orderId = Number(req.params.orderId);
      const { status } = req.body;
      const nowStr = status === 'paid' ? new Date().toISOString().slice(0, 19).replace('T', ' ') : null;

      await db.query('UPDATE orders SET payment_status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?', [
        status,
        orderId
      ]);
      await db.query('UPDATE payments SET status = ?, paid_at = COALESCE(?, paid_at) WHERE order_id = ?', [
        status,
        nowStr,
        orderId
      ]);

      const receipt = await buildReceipt(orderId);
      if (!receipt) {
        return res.status(404).json({ success: false, message: 'Order not found.' });
      }
      broadcast('payment_updated', { order_id: orderId, payment_status: status, payment: receipt.payment });
      res.json({ success: true, receipt });
    } catch (err) {
      next(err);
    }
  }
);

module.exports = router;
