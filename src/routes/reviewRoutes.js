const express = require('express');
const { body } = require('express-validator');
const db = require('../config/db');
const { optionalAuthenticate } = require('../middleware/auth');
const { handleValidation } = require('../middleware/errorHandler');

const router = express.Router();

// GET /api/reviews
router.get('/', async (req, res, next) => {
  try {
    const { rows } = await db.query(
      `SELECT r.*, o.order_number
       FROM reviews r
       LEFT JOIN orders o ON r.order_id = o.id
       ORDER BY r.created_at DESC, r.id DESC`
    );

    const statsRes = await db.query(
      `SELECT COUNT(*) AS total_reviews,
              COALESCE(AVG(rating), 0) AS avg_rating,
              COALESCE(AVG(food_rating), 0) AS avg_food_rating,
              COALESCE(AVG(service_rating), 0) AS avg_service_rating
       FROM reviews`
    );

    const stats = statsRes.rows[0] || {
      total_reviews: 0,
      avg_rating: 0,
      avg_food_rating: 0,
      avg_service_rating: 0
    };

    res.json({
      success: true,
      reviews: rows,
      stats: {
        total_reviews: Number(stats.total_reviews),
        avg_rating: Number(Number(stats.avg_rating).toFixed(1)),
        avg_food_rating: Number(Number(stats.avg_food_rating).toFixed(1)),
        avg_service_rating: Number(Number(stats.avg_service_rating).toFixed(1))
      }
    });
  } catch (err) {
    next(err);
  }
});

// POST /api/reviews
router.post(
  '/',
  optionalAuthenticate,
  [
    body('customer_name').trim().isLength({ min: 2, max: 120 }).withMessage('Your name is required.'),
    body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5.'),
    body('food_rating').optional().isInt({ min: 1, max: 5 }),
    body('service_rating').optional().isInt({ min: 1, max: 5 }),
    body('comment').trim().isLength({ min: 5, max: 1000 }).withMessage('Please write at least 5 characters.')
  ],
  handleValidation,
  async (req, res, next) => {
    try {
      const {
        order_id = null,
        customer_name,
        rating,
        food_rating = rating,
        service_rating = rating,
        comment
      } = req.body;

      const result = await db.query(
        `INSERT INTO reviews (restaurant_id, order_id, customer_id, customer_name, rating, food_rating, service_rating, comment)
         VALUES (1, ?, ?, ?, ?, ?, ?, ?)`,
        [
          order_id ? Number(order_id) : null,
          req.user?.id || null,
          customer_name.trim(),
          Number(rating),
          Number(food_rating),
          Number(service_rating),
          comment.trim()
        ]
      );

      const { rows } = await db.query('SELECT * FROM reviews WHERE id = ?', [result.insertId]);
      res.status(201).json({ success: true, review: rows[0] });
    } catch (err) {
      next(err);
    }
  }
);

module.exports = router;
