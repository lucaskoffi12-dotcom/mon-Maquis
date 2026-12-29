import React, { createContext, useContext, useState, useRef, useEffect } from 'react';
import { useAuth } from './AuthContext';

const AppContext = createContext();

export const useAppContext = () => useContext(AppContext);

export const AppProvider = ({ children }) => {
  const { user } = useAuth();
  const nextId = useRef(100);
  // --- 1. MENU ITEMS ---
  // --- 1. CARTE DES BOISSONS & BAR ---
  const [menuItems, setMenuItems] = useState(() => {
    const saved = localStorage.getItem('menuItems');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return [
      // Bières
      { id: 5, name: 'Bière Bock (65cl)', price: 1000, category: 'Bières', stockId: 3 },
      { id: 13, name: 'Beaufort (65cl)', price: 1200, category: 'Bières', stockId: 6 },
      { id: 14, name: 'Castel (65cl)', price: 1000, category: 'Bières', stockId: 7 },
      { id: 27, name: 'Heineken (50cl)', price: 1500, category: 'Bières', stockId: 10 },
      { id: 28, name: 'Desperados (50cl)', price: 1500, category: 'Bières', stockId: 11 },
      { id: 29, name: 'Guinness (33cl)', price: 1200, category: 'Bières', stockId: 12 },
      { id: 33, name: 'Corona (33cl)', price: 2000, category: 'Bières', stockId: 13 },
      { id: 34, name: 'Budweiser (33cl)', price: 1500, category: 'Bières', stockId: 14 },

      // Sucreries & Softs
      { id: 6, name: 'Coca-Cola (33cl)', price: 600, category: 'Sucreries & Softs', stockId: 8 },
      { id: 35, name: 'Fanta Orange (33cl)', price: 600, category: 'Sucreries & Softs', stockId: 15 },
      { id: 36, name: 'Sprite (33cl)', price: 600, category: 'Sucreries & Softs', stockId: 16 },
      { id: 37, name: 'Energy Drink (XXL / Red Bull)', price: 1000, category: 'Sucreries & Softs', stockId: 17 },

      // Eaux & Jus
      { id: 17, name: 'Eau Minérale (1.5L)', price: 500, category: 'Eaux & Jus', stockId: 9 },
      { id: 38, name: 'Eau Minérale (0.5L)', price: 300, category: 'Eaux & Jus', stockId: 18 },
      { id: 15, name: 'Jus de Bissap (Bouteille)', price: 500, category: 'Eaux & Jus', stockId: 19 },
      { id: 16, name: 'Jus de Gingembre (Bouteille)', price: 500, category: 'Eaux & Jus', stockId: 20 },
      { id: 30, name: 'Jus de Baobab (Bouye)', price: 800, category: 'Eaux & Jus', stockId: null },

      // Vins & Liqueurs
      { id: 31, name: 'Baileys (Verre)', price: 2000, category: 'Vins & Liqueurs', stockId: 21 },
      { id: 32, name: 'Vin Rouge (Verre)', price: 1500, category: 'Vins & Liqueurs', stockId: 22 },
      { id: 39, name: 'Bouteille Vin Rouge (Bordeaux)', price: 8000, category: 'Vins & Liqueurs', stockId: 23 },
      { id: 40, name: 'Whisky J&B (Verre)', price: 2500, category: 'Vins & Liqueurs', stockId: 24 },
      { id: 41, name: 'Champagne Brut (Bouteille)', price: 25000, category: 'Vins & Liqueurs', stockId: 25 },
    ];
  });

  // --- 2. INVENTORY (BOISSONS & CAVE) ---
  const [inventory, setInventory] = useState(() => {
    const saved = localStorage.getItem('inventory');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return [
      { id: 3, name: 'Bière Bock (65cl)', category: 'Bières', current: 120, min: 48, unit: 'btl' },
      { id: 6, name: 'Beaufort (65cl)', category: 'Bières', current: 60, min: 24, unit: 'btl' },
      { id: 7, name: 'Castel (65cl)', category: 'Bières', current: 80, min: 24, unit: 'btl' },
      { id: 10, name: 'Heineken (50cl)', category: 'Bières', current: 40, min: 24, unit: 'btl' },
      { id: 11, name: 'Desperados (50cl)', category: 'Bières', current: 30, min: 12, unit: 'btl' },
      { id: 12, name: 'Guinness (33cl)', category: 'Bières', current: 50, min: 24, unit: 'btl' },
      { id: 13, name: 'Corona (33cl)', category: 'Bières', current: 24, min: 12, unit: 'btl' },
      { id: 14, name: 'Budweiser (33cl)', category: 'Bières', current: 30, min: 12, unit: 'btl' },
      { id: 8, name: 'Coca-Cola (33cl)', category: 'Softs', current: 90, min: 30, unit: 'btl' },
      { id: 15, name: 'Fanta Orange (33cl)', category: 'Softs', current: 60, min: 24, unit: 'btl' },
      { id: 16, name: 'Sprite (33cl)', category: 'Softs', current: 48, min: 20, unit: 'btl' },
      { id: 17, name: 'Energy Drink (XXL/Red Bull)', category: 'Softs', current: 35, min: 15, unit: 'can' },
      { id: 9, name: 'Eau Minérale (1.5L)', category: 'Eaux', current: 100, min: 30, unit: 'btl' },
      { id: 18, name: 'Eau Minérale (0.5L)', category: 'Eaux', current: 80, min: 24, unit: 'btl' },
      { id: 19, name: 'Jus de Bissap', category: 'Jus', current: 25, min: 10, unit: 'btl' },
      { id: 20, name: 'Jus de Gingembre', category: 'Jus', current: 20, min: 10, unit: 'btl' },
      { id: 21, name: 'Baileys (Bouteille 75cl)', category: 'Liqueurs', current: 5, min: 2, unit: 'btl' },
      { id: 22, name: 'Vin Rouge (Bouteille 75cl)', category: 'Vins', current: 12, min: 4, unit: 'btl' },
      { id: 23, name: 'Bordeaux Supérieur', category: 'Vins', current: 8, min: 3, unit: 'btl' },
      { id: 24, name: 'Whisky J&B (75cl)', category: 'Liqueurs', current: 6, min: 2, unit: 'btl' },
      { id: 25, name: 'Champagne Brut', category: 'Champagnes', current: 4, min: 2, unit: 'btl' },
    ];
  });

  // --- 3. ORDERS (SERVICE ACTIF) & HISTORIQUE COMPLET ---
  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('orders');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return [];
  });

  const [salesHistory, setSalesHistory] = useState(() => {
    const saved = localStorage.getItem('salesHistory');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    const fallbackOrders = localStorage.getItem('orders');
    if (fallbackOrders) {
      try { return JSON.parse(fallbackOrders); } catch (e) { console.error(e); }
    }
    return [];
  });

  // Logs for price edits and counter resets
  const [priceEditLog, setPriceEditLog] = useState(() => JSON.parse(localStorage.getItem('priceEditLog')) || []);
  const [counterResetLog, setCounterResetLog] = useState(() => JSON.parse(localStorage.getItem('counterResetLog')) || []);

  // --- 4. MAQUIS SETTINGS (NOM & LOGO) ---
  const [maquisSettings, setMaquisSettings] = useState(() => {
    const saved = localStorage.getItem('maquisSettings');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return { name: parsed.name || 'Maquis', logo: parsed.logo || '' };
      } catch (e) { console.error(e); }
    }
    return { name: 'Maquis', logo: '' };
  });

  // Sync menu, inventory, orders, history, and settings from backend database on startup
  useEffect(() => {
    let cancelled = false;
    Promise.all([
      fetch('/api/menu').then(r => (r.ok ? r.json() : null)).catch(() => null),
      fetch('/api/inventory').then(r => (r.ok ? r.json() : null)).catch(() => null),
      fetch('/api/orders').then(r => (r.ok ? r.json() : null)).catch(() => null),
      fetch('/api/orders/history').then(r => (r.ok ? r.json() : null)).catch(() => null),
      fetch('/api/settings').then(r => (r.ok ? r.json() : null)).catch(() => null),
    ]).then(([menuData, invData, ordersData, historyData, settingsData]) => {
      if (cancelled) return;
      if (Array.isArray(menuData) && menuData.length > 0) setMenuItems(menuData);
      if (Array.isArray(invData) && invData.length > 0) setInventory(invData);
      if (Array.isArray(ordersData)) setOrders(ordersData);
      if (Array.isArray(historyData)) setSalesHistory(historyData);
      if (settingsData && settingsData.name) {
        setMaquisSettings({ name: settingsData.name, logo: settingsData.logo || '' });
      }
    });
    return () => { cancelled = true; };
  }, []);

  // Sauvegarde automatique et persistante
  useEffect(() => {
    localStorage.setItem('menuItems', JSON.stringify(menuItems));
  }, [menuItems]);

  useEffect(() => {
    localStorage.setItem('inventory', JSON.stringify(inventory));
  }, [inventory]);

  useEffect(() => {
    localStorage.setItem('orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('salesHistory', JSON.stringify(salesHistory));
  }, [salesHistory]);

  useEffect(() => {
    localStorage.setItem('priceEditLog', JSON.stringify(priceEditLog));
  }, [priceEditLog]);

  useEffect(() => {
    localStorage.setItem('counterResetLog', JSON.stringify(counterResetLog));
  }, [counterResetLog]);

  useEffect(() => {
    localStorage.setItem('maquisSettings', JSON.stringify(maquisSettings));
    document.title = `${maquisSettings.name || 'Maquis'} — Gestion`;
  }, [maquisSettings]);

  const updateMaquisSettings = async ({ name, logo }) => {
    const next = {
      name: (name || '').trim() || 'Maquis',
      logo: logo || '',
    };
    setMaquisSettings(next);
    try {
      const res = await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(next),
      });
      if (res.ok) {
        const saved = await res.json();
        setMaquisSettings({ name: saved.name || 'Maquis', logo: saved.logo || '' });
      }
      return true;
    } catch (err) {
      console.warn('Erreur sauvegarde paramètres maquis:', err);
      return false;
    }
  };

  // --- ACTIONS ---
  
  // Create a new order from the POS (optimistic return + backend persistence)
  const createOrder = (ticket, total, table = 'Comptoir', payment = {}) => {
    const orderTime = new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
    const orderDate = new Date().toLocaleDateString('fr-FR');
    const tempOrderNumber = `#${String(Math.max(salesHistory.length, orders.length) + 1).padStart(3, '0')}`;
    const soldBy = user?.username || user?.name || 'Inconnu';
    const amountGiven = payment.amountGiven || null;
    const changeDue = payment.changeDue ?? null;
    const newOrder = {
      id: tempOrderNumber,
      time: orderTime,
      date: orderDate,
      table,
      items: ticket.map(t => `${t.qty}x ${t.name}`).join(', '),
      ticketDetails: ticket.map(t => ({ name: t.name, qty: t.qty, price: t.price })),
      total,
      amountGiven,
      changeDue,
      soldBy,
      isClosed: false,
      closedAt: '',
      status: 'En attente'
    };

    setOrders(prev => [newOrder, ...prev]);
    setSalesHistory(prev => [newOrder, ...prev]);

    // Deduct from inventory optimistically
    setInventory(prev =>
      prev.map(inv => {
        const match = ticket.find(t => t.stockId === inv.id);
        return match ? { ...inv, current: Math.max(0, inv.current - match.qty) } : inv;
      })
    );

    fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ticket,
        total,
        table,
        time: orderTime,
        date: orderDate,
        soldBy,
        amountGiven,
        changeDue,
      }),
    })
      .then(res => (res.ok ? res.json() : null))
      .then(savedOrder => {
        if (savedOrder) {
          setOrders(prev => prev.map(o => (o === newOrder ? savedOrder : o)));
          setSalesHistory(prev => prev.map(o => (o === newOrder ? savedOrder : o)));
        }
      })
      .catch(err => console.warn('Erreur lors de l\'enregistrement de la commande:', err));

    return newOrder;
  };

  // Change order status
  const updateOrderStatus = async (orderId, newStatus, dbId = null) => {
    const matchesOrder = (o) => (dbId ? o.dbId === dbId : o.id === orderId);
    setOrders(prev => prev.map(o => (matchesOrder(o) ? { ...o, status: newStatus } : o)));
    setSalesHistory(prev => prev.map(o => (matchesOrder(o) ? { ...o, status: newStatus } : o)));
    try {
      const targetId = dbId ? String(dbId) : encodeURIComponent(orderId);
      await fetch(`/api/orders/${targetId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
    } catch (err) {
      console.warn('Erreur mise à jour statut commande:', err);
    }
  };

  // Add a new menu item (persisted to SQLite)
  const addMenuItem = async ({ name, price, category, stockId = null }) => {
    const tempId = Date.now();
    const numericPrice = Number(price);
    const optimisticItem = { id: tempId, name, price: numericPrice, category, stockId };
    setMenuItems(prev => [...prev, optimisticItem]);

    try {
      const res = await fetch('/api/menu', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, price: numericPrice, category, stockId }),
      });
      if (res.ok) {
        const saved = await res.json();
        setMenuItems(prev => prev.map(item => (item.id === tempId ? saved : item)));
      }
    } catch (err) {
      console.warn('Erreur lors de l\'ajout sur le serveur:', err);
    }
  };

  // Delete a menu item (persisted to SQLite)
  const deleteMenuItem = async (id) => {
    setMenuItems(prev => prev.filter(m => m.id !== id));
    try {
      await fetch(`/api/menu/${id}`, { method: 'DELETE' });
    } catch (err) {
      console.warn('Erreur lors de la suppression sur le serveur:', err);
    }
  };

  // Update a menu item (e.g., price change) and persist permanently to SQLite
  const updateMenuItem = async (id, updates) => {
    const targetItem = menuItems.find(item => item.id === id);
    if (targetItem && updates.price !== undefined && updates.price !== targetItem.price) {
      setPriceEditLog(log => [
        ...log,
        { id, oldPrice: targetItem.price, newPrice: updates.price, timestamp: Date.now() },
      ]);
    }

    setMenuItems(prev => prev.map(item => (item.id === id ? { ...item, ...updates } : item)));

    try {
      const res = await fetch(`/api/menu/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates),
      });
      if (res.ok) {
        const saved = await res.json();
        setMenuItems(prev => prev.map(item => (item.id === id ? saved : item)));
      }
    } catch (err) {
      console.warn('Erreur lors de la mise à jour sur le serveur:', err);
    }
  };

  // Close current shift (reset active counters to 0 while keeping every sale in salesHistory)
  const resetOrders = async () => {
    const closedAt = new Date().toLocaleString('fr-FR');
    setCounterResetLog(prev => [...prev, { timestamp: Date.now(), count: orders.length }]);
    setOrders([]);
    setSalesHistory(prev => prev.map(o => (o.isClosed ? o : { ...o, isClosed: true, closedAt })));
    try {
      await fetch('/api/orders/close', { method: 'POST' });
    } catch (err) {
      console.warn('Erreur lors de la clôture des commandes:', err);
    }
  };

  // Adjust stock quantity (+ or -)
  const updateStockQty = async (id, delta) => {
    setInventory(prev => prev.map(item => (
      item.id === id ? { ...item, current: Math.max(0, item.current + delta) } : item
    )));
    try {
      const res = await fetch(`/api/inventory/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ delta }),
      });
      if (res.ok) {
        const saved = await res.json();
        setInventory(prev => prev.map(item => (item.id === id ? saved : item)));
      }
    } catch (err) {
      console.warn('Erreur mise à jour stock:', err);
    }
  };

  // Add stock arrival (Arrivage / Ravitaillement)
  const restockItem = async (id, quantityToAdd) => {
    const qty = Number(quantityToAdd) || 0;
    setInventory(prev => prev.map(item => (
      item.id === id ? { ...item, current: Math.max(0, item.current + qty) } : item
    )));
    try {
      const res = await fetch(`/api/inventory/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ delta: qty }),
      });
      if (res.ok) {
        const saved = await res.json();
        setInventory(prev => prev.map(item => (item.id === id ? saved : item)));
      }
    } catch (err) {
      console.warn('Erreur ravitaillement stock:', err);
    }
  };

  // Add a new product into stock
  const addStockItem = async ({ name, category, current, min, unit = 'btl' }) => {
    const tempId = Date.now();
    const optimisticItem = {
      id: tempId,
      name,
      category,
      current: Number(current) || 0,
      min: Number(min) || 0,
      unit: unit || 'btl'
    };
    setInventory(prev => [...prev, optimisticItem]);
    try {
      const res = await fetch('/api/inventory', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(optimisticItem),
      });
      if (res.ok) {
        const saved = await res.json();
        setInventory(prev => prev.map(item => (item.id === tempId ? saved : item)));
      }
    } catch (err) {
      console.warn('Erreur ajout stock:', err);
    }
  };

  // Delete a stock item
  const deleteStockItem = async (id) => {
    setInventory(prev => prev.filter(item => item.id !== id));
    try {
      await fetch(`/api/inventory/${id}`, { method: 'DELETE' });
    } catch (err) {
      console.warn('Erreur suppression stock:', err);
    }
  };

  const value = {
    menuItems,
    inventory,
    orders,
    salesHistory,
    priceEditLog,
    counterResetLog,
    maquisSettings,
    updateMaquisSettings,
    createOrder,
    updateOrderStatus,
    addMenuItem,
    deleteMenuItem,
    resetOrders,
    updateStockQty,
    restockItem,
    updateMenuItem,
    addStockItem,
    deleteStockItem,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
