const jwt = require('jsonwebtoken');
const db = require('../config/db');

function getJwtSecret() {
  return process.env.JWT_SECRET || 'smart_qr_restaurant_dev_secret_key';
}

function signToken(user) {
  return jwt.sign(
    {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      restaurantId: user.restaurant_id || 1
    },
    getJwtSecret(),
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
}

async function authenticate(req, res, next) {
  try {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : null;
    if (!token) {
      return res.status(401).json({ success: false, message: 'Authentication token required.' });
    }
    const decoded = jwt.verify(token, getJwtSecret());
    const { rows } = await db.query(
      'SELECT id, restaurant_id, name, email, role, phone, is_active FROM users WHERE id = ?',
      [decoded.id]
    );
    if (!rows.length || !rows[0].is_active) {
      return res.status(401).json({ success: false, message: 'Account not found or inactive.' });
    }
    req.user = rows[0];
    next();
  } catch (err) {
    return res.status(401).json({ success: false, message: 'Invalid or expired authentication token.' });
  }
}

async function optionalAuthenticate(req, res, next) {
  try {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : null;
    if (!token) return next();
    const decoded = jwt.verify(token, getJwtSecret());
    const { rows } = await db.query(
      'SELECT id, restaurant_id, name, email, role, phone, is_active FROM users WHERE id = ?',
      [decoded.id]
    );
    if (rows.length && rows[0].is_active) {
      req.user = rows[0];
    }
  } catch (_) {
    // Guest access allowed when optionalAuthenticate is used
  }
  next();
}

function requireRole(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ success: false, message: 'Authentication required.' });
    }
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Access denied. Required role: ${allowedRoles.join(' or ')}.`
      });
    }
    next();
  };
}

module.exports = {
  signToken,
  authenticate,
  optionalAuthenticate,
  requireRole
};
