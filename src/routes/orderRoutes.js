const express = require('express');
const { body } = require('express-validator');
const db = require('../config/db');
const { authenticate, optionalAuthenticate, requireRole } = require('../middleware/auth');
const { handleValidation } = require('../middleware/errorHandler');
const { addClient, broadcast } = require('../utils/eventBus');

const router = express.Router();

async function hydrateOrders(orderRows) {
  if (!orderRows.length) return [];
  const orderIds = orderRows.map((o) => o.id);
  const placeholders = orderIds.map(() => '?').join(',');

  const itemsRes = await db.query(
    `SELECT oi.*, fi.image_url, fi.is_veg, fi.is_spicy
     FROM order_items oi
     LEFT JOIN food_items fi ON oi.food_item_id = fi.id
     WHERE oi.order_id IN (${placeholders})`,
    orderIds
  );

  const payRes = await db.query(
    `SELECT * FROM payments WHERE order_id IN (${placeholders}) ORDER BY id DESC`,
    orderIds
  );

  const itemsByOrder = {};
  for (const item of itemsRes.rows) {
    if (!itemsByOrder[item.order_id]) itemsByOrder[item.order_id] = [];
    itemsByOrder[item.order_id].push(item);
  }

  const payByOrder = {};
  for (const p of payRes.rows) {
    if (!payByOrder[p.order_id]) payByOrder[p.order_id] = p;
  }

  return orderRows.map((o) => ({
    ...o,
    items: itemsByOrder[o.id] || [],
    payment: payByOrder[o.id] || null
  }));
}

// GET /api/orders/stream (SSE Real-Time Live Feed)
router.get('/stream', (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders?.();
  addClient(res, req.query.channel || 'all');
});

// GET /api/orders
router.get('/', optionalAuthenticate, async (req, res, next) => {
  try {
    const { status, tableId, orderNumber, orderNumbers } = req.query;
    const isStaff = req.user && ['admin', 'kitchen', 'waiter'].includes(req.user.role);

    const conditions = [];
    const params = [];

    if (status && status !== 'all') {
      const statuses = String(status).split(',').map((s) => s.trim());
      conditions.push(`o.status IN (${statuses.map(() => '?').join(',')})`);
      params.push(...statuses);
    }

    if (tableId) {
      conditions.push('o.table_id = ?');
      params.push(Number(tableId));
    }

    if (orderNumber) {
      conditions.push('o.order_number = ?');
      params.push(orderNumber.trim());
    }

    if (orderNumbers) {
      const nums = String(orderNumbers).split(',').map((s) => s.trim()).filter(Boolean);
      if (nums.length) {
        conditions.push(`o.order_number IN (${nums.map(() => '?').join(',')})`);
        params.push(...nums);
      }
    }

    if (!isStaff && !tableId && !orderNumber && !orderNumbers) {
      if (req.user) {
        conditions.push('o.customer_id = ?');
        params.push(req.user.id);
      } else {
        return res.json({ success: true, orders: [] });
      }
    }

    const whereSql = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const { rows } = await db.query(
      `SELECT o.*, t.table_number, t.zone, u.name AS waiter_name
       FROM orders o
       JOIN tables t ON o.table_id = t.id
       LEFT JOIN users u ON o.waiter_id = u.id
       ${whereSql}
       ORDER BY o.created_at DESC, o.id DESC
       LIMIT 100`,
      params
    );

    const hydrated = await hydrateOrders(rows);
    res.json({ success: true, orders: hydrated });
  } catch (err) {
    next(err);
  }
});

// GET /api/orders/:id
router.get('/:id', optionalAuthenticate, async (req, res, next) => {
  try {
    const idParam = req.params.id;
    const isNumeric = /^\d+$/.test(idParam);
    const { rows } = await db.query(
      `SELECT o.*, t.table_number, t.zone, u.name AS waiter_name
       FROM orders o
       JOIN tables t ON o.table_id = t.id
       LEFT JOIN users u ON o.waiter_id = u.id
       WHERE ${isNumeric ? 'o.id = ?' : 'o.order_number = ?'}`,
      [isNumeric ? Number(idParam) : idParam]
    );
    if (!rows.length) {
      return res.status(404).json({ success: false, message: 'Order not found.' });
    }
    const [order] = await hydrateOrders(rows);
    res.json({ success: true, order });
  } catch (err) {
    next(err);
  }
});

// POST /api/orders (Place Order from Table QR or Waiter Assist)
router.post(
  '/',
  optionalAuthenticate,
  [
    body('table_id').isInt({ min: 1 }).withMessage('Valid table selection is required.'),
    body('items').isArray({ min: 1 }).withMessage('Order must contain at least one item.'),
    body('items.*.food_item_id').isInt({ min: 1 }).withMessage('Invalid food item ID.'),
    body('items.*.quantity').isInt({ min: 1, max: 50 }).withMessage('Quantity must be between 1 and 50.'),
    body('payment_method').optional().isIn(['cash', 'upi', 'card', 'online']).withMessage('Invalid payment method.')
  ],
  handleValidation,
  async (req, res, next) => {
    try {
      const {
        table_id,
        customer_name,
        special_notes,
        items,
        payment_method = 'upi',
        pay_now = false
      } = req.body;

      const tableRes = await db.query('SELECT * FROM tables WHERE id = ?', [Number(table_id)]);
      if (!tableRes.rows.length) {
        return res.status(404).json({ success: false, message: 'Selected table does not exist.' });
      }
      const table = tableRes.rows[0];

      const restRes = await db.query('SELECT tax_rate FROM restaurants WHERE id = ?', [table.restaurant_id]);
      const taxRate = Number(restRes.rows[0]?.tax_rate || 0.05);

      const foodIds = items.map((i) => Number(i.food_item_id));
      const placeholders = foodIds.map(() => '?').join(',');
      const foodRes = await db.query(
        `SELECT * FROM food_items WHERE id IN (${placeholders}) AND is_available = 1`,
        foodIds
      );
      const foodMap = new Map(foodRes.rows.map((f) => [f.id, f]));

      let subtotal = 0;
      const lineItems = [];
      for (const reqItem of items) {
        const food = foodMap.get(Number(reqItem.food_item_id));
        if (!food) {
          return res.status(400).json({
            success: false,
            message: `Food item #${reqItem.food_item_id} is unavailable or not found.`
          });
        }
        const qty = Number(reqItem.quantity);
        const unitPrice = Number(food.price);
        const totalPrice = Number((unitPrice * qty).toFixed(2));
        subtotal += totalPrice;
        lineItems.push({
          food_item_id: food.id,
          item_name: food.name,
          quantity: qty,
          unit_price: unitPrice,
          total_price: totalPrice,
          notes: reqItem.notes || null
        });
      }

      subtotal = Number(subtotal.toFixed(2));
      const taxAmount = Number((subtotal * taxRate).toFixed(2));
      const totalAmount = Number((subtotal + taxAmount).toFixed(2));

      const orderNumber = `ORD-${Date.now().toString().slice(-6)}-${Math.floor(100 + Math.random() * 900)}`;
      const isInstantDigitalPaid = Boolean(pay_now && ['upi', 'card', 'online'].includes(payment_method));
      const initialPaymentStatus = isInstantDigitalPaid ? 'paid' : 'pending';
      const waiterId = req.user?.role === 'waiter' ? req.user.id : table.assigned_waiter_id;
      const customerId = req.user?.role === 'customer' ? req.user.id : null;
      const dinerName = customer_name?.trim() || req.user?.name || `Table ${table.table_number} Guest`;

      const createdOrderId = await db.transaction(async (tx) => {
        const oRes = await tx.query(
          `INSERT INTO orders
           (restaurant_id, table_id, customer_id, waiter_id, customer_name, order_number, status, subtotal, tax_amount, total_amount, special_notes, payment_status)
           VALUES (?, ?, ?, ?, ?, ?, 'pending', ?, ?, ?, ?, ?)`,
          [
            table.restaurant_id,
            table.id,
            customerId,
            waiterId,
            dinerName,
            orderNumber,
            subtotal,
            taxAmount,
            totalAmount,
            special_notes || null,
            initialPaymentStatus
          ]
        );
        const orderId = oRes.insertId;

        for (const li of lineItems) {
          await tx.query(
            `INSERT INTO order_items (order_id, food_item_id, item_name, quantity, unit_price, total_price, notes)
             VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [orderId, li.food_item_id, li.item_name, li.quantity, li.unit_price, li.total_price, li.notes]
          );
        }

        const txnId = `TXN-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;
        const rcpNo = `RCP-${orderNumber}`;
        await tx.query(
          `INSERT INTO payments (order_id, restaurant_id, payment_method, payment_gateway, transaction_id, receipt_number, amount, status, paid_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            orderId,
            table.restaurant_id,
            payment_method,
            payment_method === 'cash' ? 'Table Cash Register' : 'SmartPay Test Gateway',
            txnId,
            rcpNo,
            totalAmount,
            initialPaymentStatus,
            isInstantDigitalPaid ? new Date().toISOString().slice(0, 19).replace('T', ' ') : null
          ]
        );

        await tx.query(`UPDATE tables SET status = 'occupied' WHERE id = ?`, [table.id]);
        return orderId;
      });

      const { rows } = await db.query(
        `SELECT o.*, t.table_number, t.zone, u.name AS waiter_name
         FROM orders o
         JOIN tables t ON o.table_id = t.id
         LEFT JOIN users u ON o.waiter_id = u.id
         WHERE o.id = ?`,
        [createdOrderId]
      );
      const [fullOrder] = await hydrateOrders(rows);

      broadcast('order_created', fullOrder);
      broadcast('table_updated', { id: table.id, table_number: table.table_number, status: 'occupied' });

      res.status(201).json({ success: true, order: fullOrder });
    } catch (err) {
      next(err);
    }
  }
);

// PATCH /api/orders/:id/status (Kitchen / Waiter / Admin status update)
router.patch(
  '/:id/status',
  authenticate,
  requireRole('kitchen', 'admin', 'waiter'),
  [
    body('status')
      .isIn(['pending', 'received', 'preparing', 'ready', 'completed', 'rejected', 'cancelled'])
      .withMessage('Invalid order status.'),
    body('rejection_reason').optional({ nullable: true }).trim().isLength({ max: 255 })
  ],
  handleValidation,
  async (req, res, next) => {
    try {
      const id = Number(req.params.id);
      const { status, rejection_reason } = req.body;

      const existing = await db.query('SELECT * FROM orders WHERE id = ?', [id]);
      if (!existing.rows.length) {
        return res.status(404).json({ success: false, message: 'Order not found.' });
      }

      await db.query(
        `UPDATE orders
         SET status = ?, rejection_reason = ?, updated_at = CURRENT_TIMESTAMP
         WHERE id = ?`,
        [status, status === 'rejected' ? rejection_reason || 'Unavailable ingredients' : null, id]
      );

      const { rows } = await db.query(
        `SELECT o.*, t.table_number, t.zone, u.name AS waiter_name
         FROM orders o
         JOIN tables t ON o.table_id = t.id
         LEFT JOIN users u ON o.waiter_id = u.id
         WHERE o.id = ?`,
        [id]
      );
      const [updated] = await hydrateOrders(rows);
      broadcast('order_updated', updated);

      res.json({ success: true, order: updated });
    } catch (err) {
      next(err);
    }
  }
);

module.exports = router;
