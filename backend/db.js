const path = require('path');
const bcrypt = require('bcryptjs');

const DATABASE_URL = process.env.NETLIFY_DB_URL || process.env.DATABASE_URL || process.env.NETLIFY_DATABASE_URL;
const isPostgres = Boolean(DATABASE_URL);

let pgPool = null;
let sqliteDb = null;

function convertPlaceholders(sql) {
  let index = 0;
  return sql.replace(/\?/g, () => `$${++index}`);
}

function getClient() {
  if (isPostgres) {
    if (!pgPool) {
      const { Pool } = require('pg');
      const useSsl =
        !DATABASE_URL.includes('localhost') &&
        !DATABASE_URL.includes('127.0.0.1') &&
        !DATABASE_URL.includes('sslmode=disable');
      pgPool = new Pool({
        connectionString: DATABASE_URL,
        ssl: useSsl ? { rejectUnauthorized: false } : false,
      });
    }
    return pgPool;
  }

  if (!sqliteDb) {
    const sqlite3 = require('sqlite3').verbose();
    const dbPath = process.env.NETLIFY
      ? '/tmp/database.sqlite'
      : path.resolve(__dirname, 'database.sqlite');
    if (process.env.NETLIFY) {
      console.warn('NETLIFY sans DATABASE_URL: utilisation temporaire de /tmp/database.sqlite (les données seront perdues entre redémarrages). Configurez DATABASE_URL ou Netlify DB.');
    }
    sqliteDb = new sqlite3.Database(dbPath);
  }
  return sqliteDb;
}

async function all(sql, params = []) {
  const client = getClient();
  if (isPostgres) {
    const res = await client.query(convertPlaceholders(sql), params);
    return res.rows;
  }
  return new Promise((resolve, reject) => {
    client.all(sql, params, (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
}

async function get(sql, params = []) {
  const client = getClient();
  if (isPostgres) {
    const res = await client.query(convertPlaceholders(sql), params);
    return res.rows[0] || null;
  }
  return new Promise((resolve, reject) => {
    client.get(sql, params, (err, row) => {
      if (err) reject(err);
      else resolve(row || null);
    });
  });
}

async function run(sql, params = []) {
  const client = getClient();
  if (isPostgres) {
    const res = await client.query(convertPlaceholders(sql), params);
    return { changes: res.rowCount || 0, lastID: res.rows?.[0]?.id ?? null };
  }
  return new Promise((resolve, reject) => {
    client.run(sql, params, function (err) {
      if (err) reject(err);
      else resolve({ changes: this.changes || 0, lastID: this.lastID ?? null });
    });
  });
}

async function insertAndGetId(sql, params = []) {
  if (isPostgres) {
    const res = await get(`${sql} RETURNING id`, params);
    return res ? res.id : null;
  }
  const res = await run(sql, params);
  return res.lastID;
}

async function ensureColumn(table, column, definition) {
  if (isPostgres) {
    await run(`ALTER TABLE ${table} ADD COLUMN IF NOT EXISTS ${column} ${definition}`);
    return;
  }
  try {
    await run(`ALTER TABLE ${table} ADD COLUMN ${column} ${definition}`);
  } catch (err) {
    if (!String(err.message).toLowerCase().includes('duplicate column')) {
      throw err;
    }
  }
}

async function syncPgSequence(table) {
  if (!isPostgres) return;
  await run(
    `SELECT setval(pg_get_serial_sequence('${table}', 'id'), COALESCE((SELECT MAX(id) FROM ${table}), 1), true)`
  );
}

const DEFAULT_INVENTORY = [
  [3, 'Bière Bock (65cl)', 'Bières', 120, 48, 'btl'],
  [6, 'Beaufort (65cl)', 'Bières', 60, 24, 'btl'],
  [7, 'Castel (65cl)', 'Bières', 80, 24, 'btl'],
  [8, 'Coca-Cola (33cl)', 'Softs', 90, 30, 'btl'],
  [9, 'Eau Minérale (1.5L)', 'Eaux', 100, 30, 'btl'],
  [10, 'Heineken (50cl)', 'Bières', 40, 24, 'btl'],
  [11, 'Desperados (50cl)', 'Bières', 30, 12, 'btl'],
  [12, 'Guinness (33cl)', 'Bières', 50, 24, 'btl'],
  [13, 'Corona (33cl)', 'Bières', 24, 12, 'btl'],
  [14, 'Budweiser (33cl)', 'Bières', 30, 12, 'btl'],
  [15, 'Fanta Orange (33cl)', 'Softs', 60, 24, 'btl'],
  [16, 'Sprite (33cl)', 'Softs', 48, 20, 'btl'],
  [17, 'Energy Drink (XXL/Red Bull)', 'Softs', 35, 15, 'can'],
  [18, 'Eau Minérale (0.5L)', 'Eaux', 80, 24, 'btl'],
  [19, 'Jus de Bissap', 'Jus', 25, 10, 'btl'],
  [20, 'Jus de Gingembre', 'Jus', 20, 10, 'btl'],
  [21, 'Baileys (Bouteille 75cl)', 'Liqueurs', 5, 2, 'btl'],
  [22, 'Vin Rouge (Bouteille 75cl)', 'Vins', 12, 4, 'btl'],
  [23, 'Bordeaux Supérieur', 'Vins', 8, 3, 'btl'],
  [24, 'Whisky J&B (75cl)', 'Liqueurs', 6, 2, 'btl'],
  [25, 'Champagne Brut', 'Champagnes', 4, 2, 'btl'],
];

const DEFAULT_BAR_MENU = [
  [5, 'Bière Bock (65cl)', 1000, 'Bières', 3],
  [13, 'Beaufort (65cl)', 1200, 'Bières', 6],
  [14, 'Castel (65cl)', 1000, 'Bières', 7],
  [27, 'Heineken (50cl)', 1500, 'Bières', 10],
  [28, 'Desperados (50cl)', 1500, 'Bières', 11],
  [29, 'Guinness (33cl)', 1200, 'Bières', 12],
  [33, 'Corona (33cl)', 2000, 'Bières', 13],
  [34, 'Budweiser (33cl)', 1500, 'Bières', 14],
  [6, 'Coca-Cola (33cl)', 600, 'Sucreries & Softs', 8],
  [35, 'Fanta Orange (33cl)', 600, 'Sucreries & Softs', 15],
  [36, 'Sprite (33cl)', 600, 'Sucreries & Softs', 16],
  [37, 'Energy Drink (XXL / Red Bull)', 1000, 'Sucreries & Softs', 17],
  [17, 'Eau Minérale (1.5L)', 500, 'Eaux & Jus', 9],
  [38, 'Eau Minérale (0.5L)', 300, 'Eaux & Jus', 18],
  [15, 'Jus de Bissap (Bouteille)', 500, 'Eaux & Jus', 19],
  [16, 'Jus de Gingembre (Bouteille)', 500, 'Eaux & Jus', 20],
  [30, 'Jus de Baobab (Bouye)', 800, 'Eaux & Jus', null],
  [31, 'Baileys (Verre)', 2000, 'Vins & Liqueurs', 21],
  [32, 'Vin Rouge (Verre)', 1500, 'Vins & Liqueurs', 22],
  [39, 'Bouteille Vin Rouge (Bordeaux)', 8000, 'Vins & Liqueurs', 23],
  [40, 'Whisky J&B (Verre)', 2500, 'Vins & Liqueurs', 24],
  [41, 'Champagne Brut (Bouteille)', 25000, 'Vins & Liqueurs', 25],
];

async function initDb() {
  const idType = isPostgres ? 'SERIAL PRIMARY KEY' : 'INTEGER PRIMARY KEY AUTOINCREMENT';

  await run(`CREATE TABLE IF NOT EXISTS inventory (
    id ${idType},
    name TEXT NOT NULL,
    category TEXT,
    current_qty INTEGER NOT NULL,
    min_qty INTEGER NOT NULL,
    unit TEXT NOT NULL
  )`);

  await run(`CREATE TABLE IF NOT EXISTS menu_items (
    id ${idType},
    name TEXT NOT NULL,
    price INTEGER NOT NULL,
    category TEXT NOT NULL,
    stock_id INTEGER
  )`);

  await run(`CREATE TABLE IF NOT EXISTS orders (
    id ${idType},
    order_number TEXT NOT NULL,
    time TEXT NOT NULL,
    order_date TEXT,
    table_name TEXT NOT NULL,
    items TEXT NOT NULL,
    ticket_details TEXT,
    total INTEGER NOT NULL,
    amount_given INTEGER,
    change_due INTEGER,
    sold_by TEXT,
    is_closed INTEGER DEFAULT 0,
    closed_at TEXT,
    status TEXT NOT NULL
  )`);

  await ensureColumn('orders', 'order_date', 'TEXT');
  await ensureColumn('orders', 'ticket_details', 'TEXT');
  await ensureColumn('orders', 'amount_given', 'INTEGER');
  await ensureColumn('orders', 'change_due', 'INTEGER');
  await ensureColumn('orders', 'sold_by', 'TEXT');
  await ensureColumn('orders', 'is_closed', 'INTEGER DEFAULT 0');
  await ensureColumn('orders', 'closed_at', 'TEXT');

  await run(`CREATE TABLE IF NOT EXISTS users (
    id ${idType},
    username TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    role TEXT NOT NULL
  )`);

  await run(`CREATE TABLE IF NOT EXISTS maquis_settings (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    logo TEXT
  )`);

  const settingsRow = await get('SELECT id FROM maquis_settings WHERE id = 1');
  if (!settingsRow) {
    await run('INSERT INTO maquis_settings (id, name, logo) VALUES (?, ?, ?)', [1, 'Maquis', '']);
  }

  // Seed or migrate legacy inventory seed -> bar inventory
  const invCheck = await get(
    `SELECT
      COUNT(*) AS totalcount,
      SUM(CASE WHEN category IN ('Viande', 'Poisson', 'Sec', 'Epicerie') THEN 1 ELSE 0 END) AS legacycount,
      SUM(CASE WHEN category IN ('Bières', 'Softs', 'Eaux', 'Jus', 'Liqueurs', 'Vins', 'Champagnes') THEN 1 ELSE 0 END) AS barcount
     FROM inventory`
  );
  const invTotal = Number(invCheck?.totalcount || 0);
  const invLegacy = Number(invCheck?.legacycount || 0);
  const invBar = Number(invCheck?.barcount || 0);

  if (invTotal === 0 || (invLegacy > 0 && invBar === 0)) {
    await run('DELETE FROM inventory');
    for (const row of DEFAULT_INVENTORY) {
      await run(
        'INSERT INTO inventory (id, name, category, current_qty, min_qty, unit) VALUES (?, ?, ?, ?, ?, ?)',
        row
      );
    }
    await syncPgSequence('inventory');
    console.log('Bar inventory seeded.');
  }

  // Seed or migrate legacy menu_items -> bar menu
  const menuCheck = await get(
    `SELECT
      COUNT(*) AS totalcount,
      SUM(CASE WHEN category IN ('Plats', 'Accompagnements') THEN 1 ELSE 0 END) AS legacycount,
      SUM(CASE WHEN category IN ('Bières', 'Sucreries & Softs', 'Eaux & Jus', 'Vins & Liqueurs') THEN 1 ELSE 0 END) AS barcount
     FROM menu_items`
  );
  const menuTotal = Number(menuCheck?.totalcount || 0);
  const menuLegacy = Number(menuCheck?.legacycount || 0);
  const menuBar = Number(menuCheck?.barcount || 0);

  if (menuTotal === 0 || (menuLegacy > 0 && menuBar === 0)) {
    await run('DELETE FROM menu_items');
    for (const row of DEFAULT_BAR_MENU) {
      await run(
        'INSERT INTO menu_items (id, name, price, category, stock_id) VALUES (?, ?, ?, ?, ?)',
        row
      );
    }
    await syncPgSequence('menu_items');
    console.log('Bar menu seeded.');
  }

  // Seed default users
  const userCheck = await get('SELECT COUNT(*) AS count FROM users');
  if (Number(userCheck?.count || 0) === 0) {
    const salt = bcrypt.genSaltSync(10);
    await run('INSERT INTO users (username, password_hash, role) VALUES (?, ?, ?)', [
      'admin',
      bcrypt.hashSync('admin', salt),
      'admin',
    ]);
    await run('INSERT INTO users (username, password_hash, role) VALUES (?, ?, ?)', [
      'serveur',
      bcrypt.hashSync('serveur', salt),
      'waiter',
    ]);
    await syncPgSequence('users');
    console.log('Default users seeded (admin, serveur).');
  }
}

module.exports = {
  isPostgres,
  all,
  get,
  run,
  insertAndGetId,
  initDb,
};
