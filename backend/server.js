const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const bcrypt = require('bcryptjs');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: '2mb' }));

// ==========================================
// HEALTH CHECK (Render + UptimeRobot 24/7)
// ==========================================
app.get('/api/health', async (req, res) => {
  try {
    await db.get('SELECT 1 AS ok');
    res.json({
      status: 'ok',
      database: db.isPostgres ? 'postgres' : 'sqlite',
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    res.status(500).json({ status: 'error', error: err.message });
  }
});

// ==========================================
// MAQUIS SETTINGS ROUTES (Nom & Logo)
// ==========================================
app.get('/api/settings', async (req, res) => {
  try {
    const row = await db.get('SELECT name, logo FROM maquis_settings WHERE id = 1');
    res.json(row || { name: 'Maquis', logo: '' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/settings', async (req, res) => {
  try {
    const cleanName = req.body.name !== undefined ? String(req.body.name).trim() || 'Maquis' : 'Maquis';
    const cleanLogo = req.body.logo !== undefined ? String(req.body.logo) : '';
    const existing = await db.get('SELECT id FROM maquis_settings WHERE id = 1');
    if (existing) {
      await db.run('UPDATE maquis_settings SET name = ?, logo = ? WHERE id = 1', [cleanName, cleanLogo]);
    } else {
      await db.run('INSERT INTO maquis_settings (id, name, logo) VALUES (?, ?, ?)', [1, cleanName, cleanLogo]);
    }
    res.json({ name: cleanName, logo: cleanLogo });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ==========================================
// AUTH & USERS ROUTES
// ==========================================
app.post('/api/auth/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ error: 'Identifiants requis' });
    }
    const user = await db.get('SELECT * FROM users WHERE username = ?', [username.trim()]);
    if (!user || !bcrypt.compareSync(password, user.password_hash)) {
      return res.status(401).json({ error: 'Identifiants incorrects' });
    }
    res.json({ id: user.id, username: user.username, role: user.role });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/users', async (req, res) => {
  try {
    const rows = await db.all('SELECT id, username, role FROM users ORDER BY id ASC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/users', async (req, res) => {
  try {
    const { username, password, role = 'waiter' } = req.body;
    if (!username || !password || String(password).length < 4) {
      return res.status(400).json({ error: 'Nom d\'utilisateur et mot de passe (min 4 car.) requis' });
    }
    const cleanUsername = String(username).trim();
    const existing = await db.get('SELECT id FROM users WHERE username = ?', [cleanUsername]);
    if (existing) {
      return res.status(409).json({ error: 'Ce nom d\'utilisateur existe déjà' });
    }
    const allowedRoles = ['admin', 'cashier', 'waiter'];
    const safeRole = allowedRoles.includes(role) ? role : 'waiter';
    const hash = bcrypt.hashSync(password, bcrypt.genSaltSync(10));
    const id = await db.insertAndGetId(
      'INSERT INTO users (username, password_hash, role) VALUES (?, ?, ?)',
      [cleanUsername, hash, safeRole]
    );
    res.status(201).json({ id, username: cleanUsername, role: safeRole });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/users/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    const user = await db.get('SELECT username FROM users WHERE id = ?', [id]);
    if (!user) return res.status(404).json({ error: 'Utilisateur introuvable' });
    if (user.username === 'admin') {
      return res.status(400).json({ error: 'Impossible de supprimer le compte admin principal' });
    }
    await db.run('DELETE FROM users WHERE id = ?', [id]);
    res.json({ message: 'Utilisateur supprimé' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ==========================================
// MENU ROUTES
// ==========================================
app.get('/api/menu', async (req, res) => {
  try {
    const rows = await db.all('SELECT * FROM menu_items ORDER BY id ASC');
    res.json(rows.map((r) => ({
      id: r.id,
      name: r.name,
      price: r.price,
      category: r.category,
      stockId: r.stock_id,
    })));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/menu', async (req, res) => {
  try {
    const { name, price, category, stockId = null } = req.body;
    const numericPrice = Number(price);
    if (!name || !category || isNaN(numericPrice) || numericPrice <= 0) {
      return res.status(400).json({ error: 'Invalid menu item payload' });
    }
    const id = await db.insertAndGetId(
      'INSERT INTO menu_items (name, price, category, stock_id) VALUES (?, ?, ?, ?)',
      [String(name).trim(), numericPrice, category, stockId]
    );
    res.status(201).json({
      id,
      name: String(name).trim(),
      price: numericPrice,
      category,
      stockId,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/menu/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { name, price, category, stockId } = req.body;
    const fields = [];
    const values = [];

    if (name !== undefined) {
      fields.push('name = ?');
      values.push(String(name).trim());
    }
    if (price !== undefined) {
      const numericPrice = Number(price);
      if (isNaN(numericPrice) || numericPrice <= 0) {
        return res.status(400).json({ error: 'Invalid price' });
      }
      fields.push('price = ?');
      values.push(numericPrice);
    }
    if (category !== undefined) {
      fields.push('category = ?');
      values.push(category);
    }
    if (stockId !== undefined) {
      fields.push('stock_id = ?');
      values.push(stockId);
    }

    if (fields.length === 0) {
      return res.status(400).json({ error: 'No fields to update' });
    }

    values.push(id);
    const result = await db.run(`UPDATE menu_items SET ${fields.join(', ')} WHERE id = ?`, values);
    if (result.changes === 0) return res.status(404).json({ error: 'Menu item not found' });

    const row = await db.get('SELECT * FROM menu_items WHERE id = ?', [id]);
    res.json({
      id: row.id,
      name: row.name,
      price: row.price,
      category: row.category,
      stockId: row.stock_id,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/menu/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    const result = await db.run('DELETE FROM menu_items WHERE id = ?', [id]);
    res.json({ message: 'Menu item deleted', changes: result.changes });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ==========================================
// INVENTORY ROUTES
// ==========================================
app.get('/api/inventory', async (req, res) => {
  try {
    const rows = await db.all('SELECT * FROM inventory ORDER BY id ASC');
    res.json(rows.map((r) => ({
      id: r.id,
      name: r.name,
      category: r.category,
      current: r.current_qty,
      min: r.min_qty,
      unit: r.unit,
    })));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/inventory', async (req, res) => {
  try {
    const { name, category = 'Bières', current = 0, min = 0, unit = 'btl' } = req.body;
    if (!name) return res.status(400).json({ error: 'Name required' });
    const currentQty = Math.max(0, Number(current) || 0);
    const minQty = Math.max(0, Number(min) || 0);
    const id = await db.insertAndGetId(
      'INSERT INTO inventory (name, category, current_qty, min_qty, unit) VALUES (?, ?, ?, ?, ?)',
      [String(name).trim(), category, currentQty, minQty, unit || 'btl']
    );
    res.status(201).json({
      id,
      name: String(name).trim(),
      category,
      current: currentQty,
      min: minQty,
      unit: unit || 'btl',
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/inventory/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { delta, current, min, name, category, unit } = req.body;

    if (delta !== undefined) {
      const numDelta = Number(delta) || 0;
      const existing = await db.get('SELECT * FROM inventory WHERE id = ?', [id]);
      if (!existing) return res.status(404).json({ error: 'Inventory item not found' });
      const nextQty = Math.max(0, existing.current_qty + numDelta);
      await db.run('UPDATE inventory SET current_qty = ? WHERE id = ?', [nextQty, id]);
    } else {
      const fields = [];
      const values = [];
      if (current !== undefined) {
        fields.push('current_qty = ?');
        values.push(Math.max(0, Number(current) || 0));
      }
      if (min !== undefined) {
        fields.push('min_qty = ?');
        values.push(Math.max(0, Number(min) || 0));
      }
      if (name !== undefined) {
        fields.push('name = ?');
        values.push(String(name).trim());
      }
      if (category !== undefined) {
        fields.push('category = ?');
        values.push(category);
      }
      if (unit !== undefined) {
        fields.push('unit = ?');
        values.push(unit);
      }
      if (fields.length > 0) {
        values.push(id);
        await db.run(`UPDATE inventory SET ${fields.join(', ')} WHERE id = ?`, values);
      }
    }

    const row = await db.get('SELECT * FROM inventory WHERE id = ?', [id]);
    if (!row) return res.status(404).json({ error: 'Inventory item not found' });
    res.json({
      id: row.id,
      name: row.name,
      category: row.category,
      current: row.current_qty,
      min: row.min_qty,
      unit: row.unit,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/inventory/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    const result = await db.run('DELETE FROM inventory WHERE id = ?', [id]);
    res.json({ message: 'Inventory item deleted', changes: result.changes });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ==========================================
// ORDERS ROUTES
// ==========================================
function formatOrderRow(r) {
  let ticketDetails = [];
  if (r.ticket_details) {
    try {
      ticketDetails = JSON.parse(r.ticket_details);
    } catch {
      ticketDetails = [];
    }
  }
  return {
    id: r.order_number,
    dbId: r.id,
    time: r.time,
    date: r.order_date || '',
    table: r.table_name,
    items: r.items,
    ticketDetails,
    total: r.total,
    amountGiven: r.amount_given ?? null,
    changeDue: r.change_due ?? null,
    soldBy: r.sold_by || 'Inconnu',
    isClosed: Boolean(r.is_closed),
    closedAt: r.closed_at || '',
    status: r.status,
  };
}

app.get('/api/orders', async (req, res) => {
  try {
    const rows = await db.all('SELECT * FROM orders WHERE is_closed = 0 OR is_closed IS NULL ORDER BY id DESC');
    res.json(rows.map(formatOrderRow));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/orders/history', async (req, res) => {
  try {
    const rows = await db.all('SELECT * FROM orders ORDER BY id DESC');
    res.json(rows.map(formatOrderRow));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/orders', async (req, res) => {
  try {
    const {
      ticket = [],
      total = 0,
      table = 'Comptoir',
      time,
      date,
      soldBy = 'Inconnu',
      amountGiven = null,
      changeDue = null,
    } = req.body;
    const countRow = await db.get('SELECT COUNT(*) AS count FROM orders');
    const orderNumber = `#${String(Number(countRow?.count || 0) + 1).padStart(3, '0')}`;
    const orderTime = time || new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
    const orderDate = date || new Date().toLocaleDateString('fr-FR');
    const itemsString = ticket.map((t) => `${t.qty}x ${t.name}`).join(', ');
    const ticketDetails = ticket.map((t) => ({ name: t.name, qty: t.qty, price: t.price }));
    const cleanSeller = String(soldBy || 'Inconnu').trim() || 'Inconnu';

    const dbId = await db.insertAndGetId(
      'INSERT INTO orders (order_number, time, order_date, table_name, items, ticket_details, total, amount_given, change_due, sold_by, is_closed, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [
        orderNumber,
        orderTime,
        orderDate,
        table,
        itemsString,
        JSON.stringify(ticketDetails),
        Number(total) || 0,
        amountGiven !== null && amountGiven !== undefined ? Number(amountGiven) : null,
        changeDue !== null && changeDue !== undefined ? Number(changeDue) : null,
        cleanSeller,
        0,
        'En attente',
      ]
    );

    for (const item of ticket) {
      if (item.stockId && item.qty) {
        const inv = await db.get('SELECT current_qty FROM inventory WHERE id = ?', [item.stockId]);
        if (inv) {
          const nextQty = Math.max(0, inv.current_qty - Number(item.qty));
          await db.run('UPDATE inventory SET current_qty = ? WHERE id = ?', [nextQty, item.stockId]);
        }
      }
    }

    const created = await db.get('SELECT * FROM orders WHERE id = ?', [dbId]);
    res.status(201).json(formatOrderRow(created));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/orders/:id', async (req, res) => {
  try {
    const orderParam = decodeURIComponent(req.params.id);
    const { status } = req.body;
    const isNumericId = /^\d+$/.test(orderParam);
    const result = isNumericId
      ? await db.run('UPDATE orders SET status = ? WHERE id = ?', [status, Number(orderParam)])
      : await db.run('UPDATE orders SET status = ? WHERE order_number = ?', [status, orderParam]);
    res.json({ message: 'Order updated', changes: result.changes });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

async function archiveActiveOrders(req, res) {
  try {
    const closedAt = new Date().toLocaleString('fr-FR');
    const result = await db.run(
      'UPDATE orders SET is_closed = 1, closed_at = ? WHERE is_closed = 0 OR is_closed IS NULL',
      [closedAt]
    );
    res.json({ message: 'Service closed and sales archived in history', archived: result.changes, closedAt });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

app.post('/api/orders/close', archiveActiveOrders);
app.delete('/api/orders', archiveActiveOrders);

// ==========================================
// PRODUCTION FRONTEND SERVING (maquis-app/dist)
// ==========================================
const distPath = path.resolve(__dirname, '../maquis-app/dist');
if (!process.env.NETLIFY && fs.existsSync(distPath)) {
  app.use(express.static(distPath));
  app.get('/{*path}', (req, res) => {
    if (req.path.startsWith('/api')) {
      return res.status(404).json({ error: 'API route not found' });
    }
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

let initPromise = null;
function ensureDbInitialized() {
  if (!initPromise) {
    initPromise = db.initDb().catch((err) => {
      initPromise = null;
      throw err;
    });
  }
  return initPromise;
}

if (require.main === module) {
  ensureDbInitialized()
    .then(() => {
      app.listen(PORT, '0.0.0.0', () => {
        console.log(`Backend server running on port ${PORT} (${db.isPostgres ? 'PostgreSQL' : 'SQLite'})`);
      });
    })
    .catch((err) => {
      console.error('Failed to initialize database:', err);
      process.exit(1);
    });
}

module.exports = { app, ensureDbInitialized };
