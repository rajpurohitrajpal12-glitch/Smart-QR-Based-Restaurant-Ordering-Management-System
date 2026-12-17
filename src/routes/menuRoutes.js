const express = require('express');
const { body } = require('express-validator');
const db = require('../config/db');
const { authenticate, requireRole } = require('../middleware/auth');
const { handleValidation } = require('../middleware/errorHandler');

const router = express.Router();

// GET /api/menu (Full menu overview with optional search/filter)
router.get('/', async (req, res, next) => {
  try {
    const { search, categoryId, veg, spicy, includeUnavailable } = req.query;

    const restRes = await db.query('SELECT * FROM restaurants LIMIT 1');
    const restaurant = restRes.rows[0] || null;

    const catRes = await db.query(
      'SELECT * FROM food_categories WHERE is_active = 1 ORDER BY display_order ASC, id ASC'
    );

    const conditions = [];
    const params = [];

    if (includeUnavailable !== 'true') {
      conditions.push('fi.is_available = 1');
    }
    if (categoryId && categoryId !== 'all') {
      conditions.push('fi.category_id = ?');
      params.push(Number(categoryId));
    }
    if (veg === 'true') {
      conditions.push('fi.is_veg = 1');
    }
    if (spicy === 'true') {
      conditions.push('fi.is_spicy = 1');
    }
    if (search && search.trim()) {
      conditions.push('(LOWER(fi.name) LIKE ? OR LOWER(fi.description) LIKE ?)');
      const term = `%${search.trim().toLowerCase()}%`;
      params.push(term, term);
    }

    const whereSql = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const itemRes = await db.query(
      `SELECT fi.*, fc.name AS category_name
       FROM food_items fi
       JOIN food_categories fc ON fi.category_id = fc.id
       ${whereSql}
       ORDER BY fi.is_featured DESC, fc.display_order ASC, fi.id ASC`,
      params
    );

    res.json({
      success: true,
      restaurant,
      categories: catRes.rows,
      items: itemRes.rows
    });
  } catch (err) {
    next(err);
  }
});

// Categories CRUD
router.get('/categories', async (req, res, next) => {
  try {
    const { rows } = await db.query(
      `SELECT fc.*, COUNT(fi.id) AS item_count
       FROM food_categories fc
       LEFT JOIN food_items fi ON fc.id = fi.category_id
       GROUP BY fc.id
       ORDER BY fc.display_order ASC, fc.id ASC`
    );
    res.json({ success: true, categories: rows });
  } catch (err) {
    next(err);
  }
});

router.post(
  '/categories',
  authenticate,
  requireRole('admin'),
  [
    body('name').trim().isLength({ min: 2, max: 100 }).withMessage('Category name is required.'),
    body('description').optional().trim().isLength({ max: 255 }),
    body('icon').optional().trim().isLength({ max: 50 }),
    body('display_order').optional().isInt({ min: 0 })
  ],
  handleValidation,
  async (req, res, next) => {
    try {
      const { name, description, icon, display_order } = req.body;
      const result = await db.query(
        `INSERT INTO food_categories (restaurant_id, name, description, icon, display_order, is_active)
         VALUES (1, ?, ?, ?, ?, 1)`,
        [name, description || '', icon || 'Utensils', Number(display_order || 0)]
      );
      const { rows } = await db.query('SELECT * FROM food_categories WHERE id = ?', [result.insertId]);
      res.status(201).json({ success: true, category: rows[0] });
    } catch (err) {
      next(err);
    }
  }
);

router.put(
  '/categories/:id',
  authenticate,
  requireRole('admin'),
  [body('name').optional().trim().isLength({ min: 2, max: 100 })],
  handleValidation,
  async (req, res, next) => {
    try {
      const id = Number(req.params.id);
      const existing = await db.query('SELECT * FROM food_categories WHERE id = ?', [id]);
      if (!existing.rows.length) {
        return res.status(404).json({ success: false, message: 'Category not found.' });
      }
      const cur = existing.rows[0];
      const {
        name = cur.name,
        description = cur.description,
        icon = cur.icon,
        display_order = cur.display_order,
        is_active = cur.is_active
      } = req.body;

      await db.query(
        `UPDATE food_categories
         SET name = ?, description = ?, icon = ?, display_order = ?, is_active = ?
         WHERE id = ?`,
        [name, description, icon, Number(display_order), is_active ? 1 : 0, id]
      );
      const { rows } = await db.query('SELECT * FROM food_categories WHERE id = ?', [id]);
      res.json({ success: true, category: rows[0] });
    } catch (err) {
      next(err);
    }
  }
);

router.delete('/categories/:id', authenticate, requireRole('admin'), async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const result = await db.query('DELETE FROM food_categories WHERE id = ?', [id]);
    if (!result.affectedRows) {
      return res.status(404).json({ success: false, message: 'Category not found.' });
    }
    res.json({ success: true, message: 'Category deleted.' });
  } catch (err) {
    next(err);
  }
});

// Food Items CRUD
router.get('/items', async (req, res, next) => {
  try {
    const { rows } = await db.query(
      `SELECT fi.*, fc.name AS category_name
       FROM food_items fi
       JOIN food_categories fc ON fi.category_id = fc.id
       ORDER BY fi.id DESC`
    );
    res.json({ success: true, items: rows });
  } catch (err) {
    next(err);
  }
});

router.post(
  '/items',
  authenticate,
  requireRole('admin'),
  [
    body('name').trim().isLength({ min: 2, max: 150 }).withMessage('Item name is required.'),
    body('category_id').isInt({ min: 1 }).withMessage('Valid category is required.'),
    body('price').isFloat({ min: 1 }).withMessage('Price must be greater than 0.'),
    body('prep_time_mins').optional().isInt({ min: 1, max: 180 })
  ],
  handleValidation,
  async (req, res, next) => {
    try {
      const {
        category_id,
        name,
        description,
        price,
        image_url,
        prep_time_mins,
        is_veg,
        is_spicy,
        is_featured,
        is_available
      } = req.body;

      const result = await db.query(
        `INSERT INTO food_items
         (restaurant_id, category_id, name, description, price, image_url, prep_time_mins, is_veg, is_spicy, is_featured, is_available)
         VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          Number(category_id),
          name,
          description || '',
          Number(price),
          image_url || '/images/dishes/paneer-tikka.svg',
          Number(prep_time_mins || 15),
          is_veg ? 1 : 0,
          is_spicy ? 1 : 0,
          is_featured ? 1 : 0,
          is_available === undefined ? 1 : is_available ? 1 : 0
        ]
      );
      const { rows } = await db.query(
        `SELECT fi.*, fc.name AS category_name
         FROM food_items fi
         JOIN food_categories fc ON fi.category_id = fc.id
         WHERE fi.id = ?`,
        [result.insertId]
      );
      res.status(201).json({ success: true, item: rows[0] });
    } catch (err) {
      next(err);
    }
  }
);

router.put(
  '/items/:id',
  authenticate,
  requireRole('admin'),
  [
    body('name').optional().trim().isLength({ min: 2, max: 150 }),
    body('price').optional().isFloat({ min: 1 })
  ],
  handleValidation,
  async (req, res, next) => {
    try {
      const id = Number(req.params.id);
      const existing = await db.query('SELECT * FROM food_items WHERE id = ?', [id]);
      if (!existing.rows.length) {
        return res.status(404).json({ success: false, message: 'Food item not found.' });
      }
      const cur = existing.rows[0];
      const {
        category_id = cur.category_id,
        name = cur.name,
        description = cur.description,
        price = cur.price,
        image_url = cur.image_url,
        prep_time_mins = cur.prep_time_mins,
        is_veg = cur.is_veg,
        is_spicy = cur.is_spicy,
        is_featured = cur.is_featured,
        is_available = cur.is_available
      } = req.body;

      await db.query(
        `UPDATE food_items
         SET category_id = ?, name = ?, description = ?, price = ?, image_url = ?,
             prep_time_mins = ?, is_veg = ?, is_spicy = ?, is_featured = ?, is_available = ?
         WHERE id = ?`,
        [
          Number(category_id),
          name,
          description,
          Number(price),
          image_url,
          Number(prep_time_mins),
          is_veg ? 1 : 0,
          is_spicy ? 1 : 0,
          is_featured ? 1 : 0,
          is_available ? 1 : 0,
          id
        ]
      );
      const { rows } = await db.query(
        `SELECT fi.*, fc.name AS category_name
         FROM food_items fi
         JOIN food_categories fc ON fi.category_id = fc.id
         WHERE fi.id = ?`,
        [id]
      );
      res.json({ success: true, item: rows[0] });
    } catch (err) {
      next(err);
    }
  }
);

router.delete('/items/:id', authenticate, requireRole('admin'), async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const refCheck = await db.query('SELECT COUNT(*) AS cnt FROM order_items WHERE food_item_id = ?', [id]);
    if (Number(refCheck.rows[0]?.cnt || 0) > 0) {
      await db.query('UPDATE food_items SET is_available = 0 WHERE id = ?', [id]);
      return res.json({
        success: true,
        softDeleted: true,
        message: 'Item has existing order history so it was marked unavailable instead of deleted.'
      });
    }
    const result = await db.query('DELETE FROM food_items WHERE id = ?', [id]);
    if (!result.affectedRows) {
      return res.status(404).json({ success: false, message: 'Food item not found.' });
    }
    res.json({ success: true, message: 'Food item deleted.' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
