'use strict';

const fs = require('node:fs');
const path = require('node:path');
const Database = require('better-sqlite3');
const { Pool } = require('pg');
const config = require('./config');

const schemaDir = path.resolve(__dirname, '..', '..', 'database');
let sqlite = null;
let pool = null;

function toPgParams(sql, params) {
  let index = 0;
  return sql.replace(/\?/g, () => `$${++index}`);
}

async function initDb() {
  if (config.dbDriver === 'postgres') {
    if (!config.databaseUrl) throw new Error('DATABASE_URL is required when DB_DRIVER=postgres.');
    pool = new Pool({ connectionString: config.databaseUrl, ssl: { rejectUnauthorized: false } });
    const schema = fs.readFileSync(path.join(schemaDir, 'schema.postgresql.sql'), 'utf8');
    await pool.query(schema);
    return;
  }

  if (config.dbDriver !== 'sqlite') throw new Error(`Unknown DB_DRIVER: ${config.dbDriver}`);
  fs.mkdirSync(path.dirname(config.sqlitePath), { recursive: true });
  sqlite = new Database(config.sqlitePath);
  sqlite.pragma('foreign_keys = ON');
  const schema = fs.readFileSync(path.join(schemaDir, 'schema.sqlite.sql'), 'utf8');
  sqlite.exec(schema);
}

async function query(sql, params = []) {
  if (pool) {
    const result = await pool.query(toPgParams(sql, params), params);
    return { rows: result.rows };
  }
  if (!sqlite) throw new Error('Database is not initialised.');
  const statement = sqlite.prepare(sql);
  if (/^\s*(select|with|pragma)\b/i.test(sql) || /\breturning\b/i.test(sql)) {
    return { rows: statement.all(...params) };
  }
  const info = statement.run(...params);
  return { rows: [], insertId: Number(info.lastInsertRowid) };
}

async function queryOne(sql, params = []) {
  const { rows } = await query(sql, params);
  return rows[0] || null;
}

module.exports = { initDb, query, queryOne };
