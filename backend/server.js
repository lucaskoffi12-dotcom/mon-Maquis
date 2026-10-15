const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database connection
const dbPath = path.resolve(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error connecting to database:', err.message);
    } else {
        console.log('Connected to the SQLite database.');
        initializeDatabase();
    }
});

// Initialize Database Schema and Seed Data
function initializeDatabase() {
    db.serialize(() => {
        // Create Inventory Table
        db.run(`CREATE TABLE IF NOT EXISTS inventory (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            category TEXT,
            current_qty INTEGER NOT NULL,
            min_qty INTEGER NOT NULL,
            unit TEXT NOT NULL
        )`);

        // Create Menu Items Table
        db.run(`CREATE TABLE IF NOT EXISTS menu_items (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            price INTEGER NOT NULL,
            category TEXT NOT NULL,
            stock_id INTEGER,
            FOREIGN KEY (stock_id) REFERENCES inventory(id)
        )`);

        // Create Orders Table
        db.run(`CREATE TABLE IF NOT EXISTS orders (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            order_number TEXT NOT NULL,
            time TEXT NOT NULL,
            table_name TEXT NOT NULL,
            items TEXT NOT NULL,
            total INTEGER NOT NULL,
            status TEXT NOT NULL
        )`);

        // Seed data if inventory is empty
        db.get('SELECT COUNT(*) as count FROM inventory', (err, row) => {
            if (row.count === 0) {
                console.log('Seeding initial data...');
                
                // Seed Inventory
                const inventories = [
                    ['Poulet Entier', 'Viande', 15, 20, 'pce'],
                    ['Poisson (Carpe)', 'Poisson', 42, 15, 'pce'],
                    ['Bière Bock', 'Boisson', 120, 50, 'btl'],
                    ['Riz (Sac 25kg)', 'Sec', 2, 5, 'sac'],
                    ['Huile', 'Epicerie', 8, 10, 'L'],
                    ['Beaufort', 'Boisson', 60, 24, 'btl'],
                    ['Castel', 'Boisson', 80, 24, 'btl'],
                    ['Sucrerie (Mixte)', 'Boisson', 150, 50, 'btl'],
                    ['Eau Minérale', 'Boisson', 100, 30, 'btl'],
                    ['Heineken', 'Boisson', 40, 24, 'btl'],
                    ['Desperados', 'Boisson', 30, 12, 'btl'],
                    ['Guinness', 'Boisson', 50, 24, 'btl']
                ];
                
                const stmtInv = db.prepare('INSERT INTO inventory (name, category, current_qty, min_qty, unit) VALUES (?, ?, ?, ?, ?)');
                inventories.forEach(inv => stmtInv.run(inv));
                stmtInv.finalize();

                // Seed Menu Items
                const menuItems = [
                    ['Poulet Braisé (Entier)', 7000, 'Plats', 1],
                    ['Poisson Choukouya', 5000, 'Plats', 2],
                    ['Alloco (Portion)', 1000, 'Accompagnements', null],
                    ['Frites', 1000, 'Accompagnements', null],
                    ['Bière Bock (65cl)', 1000, 'Boissons', 3],
                    ['Sucrerie (Coca/Fanta)', 600, 'Boissons', 8],
                    ['Garba (Thon frit)', 1500, 'Plats', null],
                    ['Kedjenou de Poulet', 6000, 'Plats', null],
                    ['Soupe de Mouton', 3500, 'Plats', null],
                    ['Attiéké', 500, 'Accompagnements', null],
                    ['Ignames frites', 1000, 'Accompagnements', null],
                    ['Riz blanc', 500, 'Accompagnements', null],
                    ['Beaufort (65cl)', 1200, 'Boissons', 6],
                    ['Castel (65cl)', 1000, 'Boissons', 7],
                    ['Jus de Bissap', 500, 'Boissons', null],
                    ['Jus de Gingembre', 500, 'Boissons', null],
                    ['Eau Minérale (1.5L)', 500, 'Boissons', 9],
                    ['Placali Sauce Graine', 2500, 'Plats', null],
                    ['Foutou Banane Sauce Claire', 3000, 'Plats', null],
                    ['Tchep (Thiéboudienne)', 3500, 'Plats', null],
                    ['Ndolé Viande', 4000, 'Plats', null],
                    ['Yassa Poulet', 3500, 'Plats', null],
                    ['Machoiron Braisé', 6000, 'Plats', null],
                    ['Escargots Sautés', 5000, 'Plats', null],
                    ['Bobolo', 800, 'Accompagnements', null],
                    ['Chikwangue', 800, 'Accompagnements', null],
                    ['Heineken (50cl)', 1500, 'Boissons', 10],
                    ['Desperados (50cl)', 1500, 'Boissons', 11],
                    ['Guinness (33cl)', 1200, 'Boissons', 12],
                    ['Jus de Baobab (Bouye)', 800, 'Boissons', null],
                    ['Baileys (Verre)', 2000, 'Boissons', null],
                    ['Vin Rouge (Verre)', 1500, 'Boissons', null]
                ];

                const stmtMenu = db.prepare('INSERT INTO menu_items (name, price, category, stock_id) VALUES (?, ?, ?, ?)');
                menuItems.forEach(menu => stmtMenu.run(menu));
                stmtMenu.finalize();

                console.log('Database seeded successfully.');
            }
        });
    });
}

// ==========================================
// API ROUTES
// ==========================================

// 1. Get all menu items
app.get('/api/menu', (req, res) => {
    db.all('SELECT * FROM menu_items', [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        // Mapping property names to match frontend expectations
        const formattedRows = rows.map(r => ({ ...r, stockId: r.stock_id }));
        res.json(formattedRows);
    });
});

// 2. Get all inventory
app.get('/api/inventory', (req, res) => {
    db.all('SELECT * FROM inventory', [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        const formattedRows = rows.map(r => ({ ...r, current: r.current_qty, min: r.min_qty }));
        res.json(formattedRows);
    });
});

// 3. Get all orders
app.get('/api/orders', (req, res) => {
    db.all('SELECT * FROM orders ORDER BY id DESC', [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        const formattedRows = rows.map(r => ({ ...r, id: r.order_number, dbId: r.id }));
        res.json(formattedRows);
    });
});

// 4. Create an order and deduct inventory
app.post('/api/orders', (req, res) => {
    const { ticket, total, table = 'Comptoir' } = req.body;
    
    // Generate order number based on count
    db.get('SELECT COUNT(*) as count FROM orders', (err, row) => {
        if (err) return res.status(500).json({ error: err.message });
        
        const orderNumber = `#${String(row.count + 1).padStart(3, '0')}`;
        const time = new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
        const itemsString = ticket.map(t => `${t.qty}x ${t.name}`).join(', ');

        db.serialize(() => {
            db.run('BEGIN TRANSACTION');

            // Insert order
            const stmtOrder = db.prepare('INSERT INTO orders (order_number, time, table_name, items, total, status) VALUES (?, ?, ?, ?, ?, ?)');
            stmtOrder.run([orderNumber, time, table, itemsString, total, 'En attente']);
            stmtOrder.finalize();

            // Deduct inventory
            const stmtInv = db.prepare('UPDATE inventory SET current_qty = MAX(0, current_qty - ?) WHERE id = ?');
            ticket.forEach(item => {
                if (item.stockId) {
                    stmtInv.run([item.qty, item.stockId]);
                }
            });
            stmtInv.finalize();

            db.run('COMMIT', (err) => {
                if (err) return res.status(500).json({ error: err.message });
                res.status(201).json({ message: 'Order created successfully', orderNumber });
            });
        });
    });
});

// 5. Update order status
app.put('/api/orders/:id', (req, res) => {
    const orderNumber = req.params.id; // Passing order_number like '#001'
    const { status } = req.body;

    db.run('UPDATE orders SET status = ? WHERE order_number = ?', [status, orderNumber], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Order updated', changes: this.changes });
    });
});

app.listen(PORT, () => {
    console.log(`Backend server running on http://localhost:${PORT}`);
});
