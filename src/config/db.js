const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');

let mysqlPool = null;
let sqliteDb = null;

function getClientType() {
  return (process.env.DB_CLIENT || 'mysql').toLowerCase();
}

function getMysqlConfig(includeDb = true) {
  const cfg = {
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    multipleStatements: true
  };
  if (includeDb) {
    cfg.database = process.env.DB_NAME || 'smart_qr_restaurant';
  }
  return cfg;
}

function initSqlite() {
  if (sqliteDb) return sqliteDb;
  const { DatabaseSync } = require('node:sqlite');
  const dbPath = path.resolve(
    __dirname,
    '../../',
    process.env.SQLITE_PATH || './database/dev_restaurant.sqlite'
  );
  fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  sqliteDb = new DatabaseSync(dbPath);
  sqliteDb.exec('PRAGMA foreign_keys = ON;');
  return sqliteDb;
}

function getMysqlPool() {
  if (!mysqlPool) {
    mysqlPool = mysql.createPool(getMysqlConfig(true));
  }
  return mysqlPool;
}

/**
 * Normalizes SQL parameters for sqlite (booleans -> 0/1, undefined -> null).
 */
function normalizeParams(params = []) {
  return params.map((p) => {
    if (typeof p === 'boolean') return p ? 1 : 0;
    if (p === undefined) return null;
    return p;
  });
}

/**
 * Execute a parameterized SQL query and return { rows, insertId, affectedRows }.
 */
async function query(sql, params = []) {
  const client = getClientType();
  const safeParams = normalizeParams(params);

  if (client === 'sqlite') {
    const db = initSqlite();
    const trimmed = sql.trim().toUpperCase();
    const stmt = db.prepare(sql);
    if (trimmed.startsWith('SELECT') || trimmed.startsWith('WITH') || trimmed.startsWith('PRAGMA')) {
      const rows = stmt.all(...safeParams);
      return { rows, insertId: null, affectedRows: 0 };
    }
    const info = stmt.run(...safeParams);
    return {
      rows: [],
      insertId: Number(info.lastInsertRowid || 0),
      affectedRows: Number(info.changes || 0)
    };
  }

  const pool = getMysqlPool();
  const [result] = await pool.execute(sql, safeParams);
  if (Array.isArray(result)) {
    return { rows: result, insertId: null, affectedRows: 0 };
  }
  return {
    rows: [],
    insertId: result.insertId || null,
    affectedRows: result.affectedRows || 0
  };
}

/**
 * Execute multiple operations inside a database transaction.
 */
async function transaction(callback) {
  const client = getClientType();

  if (client === 'sqlite') {
    const db = initSqlite();
    db.exec('BEGIN IMMEDIATE');
    try {
      const tx = {
        query: async (sql, params = []) => query(sql, params)
      };
      const res = await callback(tx);
      db.exec('COMMIT');
      return res;
    } catch (err) {
      try {
        db.exec('ROLLBACK');
      } catch (_) {}
      throw err;
    }
  }

  const pool = getMysqlPool();
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    const tx = {
      query: async (sql, params = []) => {
        const safeParams = normalizeParams(params);
        const [result] = await conn.execute(sql, safeParams);
        if (Array.isArray(result)) {
          return { rows: result, insertId: null, affectedRows: 0 };
        }
        return {
          rows: [],
          insertId: result.insertId || null,
          affectedRows: result.affectedRows || 0
        };
      }
    };
    const res = await callback(tx);
    await conn.commit();
    return res;
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
}

async function execRawScript(sqlText) {
  const client = getClientType();
  if (client === 'sqlite') {
    const db = initSqlite();
    db.exec(sqlText);
    return;
  }
  const conn = await mysql.createConnection(getMysqlConfig(false));
  try {
    await conn.query(sqlText);
  } finally {
    await conn.end();
  }
}

async function closeDb() {
  if (mysqlPool) {
    await mysqlPool.end();
    mysqlPool = null;
  }
  if (sqliteDb) {
    sqliteDb.close();
    sqliteDb = null;
  }
}

module.exports = {
  getClientType,
  query,
  transaction,
  execRawScript,
  closeDb
};
