const express = require('express');
const bcrypt = require('bcryptjs');
const { body } = require('express-validator');
const db = require('../config/db');
const { signToken, authenticate } = require('../middleware/auth');
const { handleValidation } = require('../middleware/errorHandler');

const router = express.Router();

// POST /api/auth/register (Customer sign up)
router.post(
  '/register',
  [
    body('name').trim().isLength({ min: 2, max: 120 }).withMessage('Name must be at least 2 characters.'),
    body('email').trim().isEmail().normalizeEmail().withMessage('Valid email is required.'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters.'),
    body('phone').optional({ nullable: true }).trim().isLength({ max: 30 })
  ],
  handleValidation,
  async (req, res, next) => {
    try {
      const { name, email, password, phone } = req.body;
      const existing = await db.query('SELECT id FROM users WHERE email = ?', [email]);
      if (existing.rows.length > 0) {
        return res.status(409).json({ success: false, message: 'Email is already registered.' });
      }
      const hash = await bcrypt.hash(password, 10);
      const result = await db.query(
        `INSERT INTO users (restaurant_id, name, email, password_hash, role, phone, is_active)
         VALUES (1, ?, ?, ?, 'customer', ?, 1)`,
        [name, email, hash, phone || null]
      );
      const { rows } = await db.query(
        'SELECT id, restaurant_id, name, email, role, phone, is_active, created_at FROM users WHERE id = ?',
        [result.insertId]
      );
      const user = rows[0];
      const token = signToken(user);
      res.status(201).json({ success: true, token, user });
    } catch (err) {
      next(err);
    }
  }
);

// POST /api/auth/login
router.post(
  '/login',
  [
    body('email').trim().isEmail().normalizeEmail().withMessage('Valid email is required.'),
    body('password').notEmpty().withMessage('Password is required.')
  ],
  handleValidation,
  async (req, res, next) => {
    try {
      const { email, password } = req.body;
      const { rows } = await db.query(
        'SELECT id, restaurant_id, name, email, password_hash, role, phone, is_active FROM users WHERE email = ?',
        [email]
      );
      if (!rows.length) {
        return res.status(401).json({ success: false, message: 'Invalid email or password.' });
      }
      const user = rows[0];
      if (!user.is_active) {
        return res.status(403).json({ success: false, message: 'Account is deactivated. Contact administrator.' });
      }
      const valid = await bcrypt.compare(password, user.password_hash);
      if (!valid) {
        return res.status(401).json({ success: false, message: 'Invalid email or password.' });
      }
      const token = signToken(user);
      delete user.password_hash;
      res.json({ success: true, token, user });
    } catch (err) {
      next(err);
    }
  }
);

// GET /api/auth/me
router.get('/me', authenticate, async (req, res) => {
  res.json({ success: true, user: req.user });
});

module.exports = router;
