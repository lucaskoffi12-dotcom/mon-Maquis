import React, { createContext, useContext, useState, useRef } from 'react';

const AppContext = createContext();

export const useAppContext = () => useContext(AppContext);

export const AppProvider = ({ children }) => {
  const nextId = useRef(100);
  // --- 1. MENU ITEMS ---
  const [menuItems, setMenuItems] = useState([
    // Plats Africains & Ivoiriens
    { id: 1, name: 'Poulet Braisé (Entier)', price: 7000, category: 'Plats', stockId: 1 },
    { id: 2, name: 'Poisson Choukouya', price: 5000, category: 'Plats', stockId: 2 },
    { id: 7, name: 'Garba (Thon frit)', price: 1500, category: 'Plats', stockId: null },
    { id: 8, name: 'Kedjenou de Poulet', price: 6000, category: 'Plats', stockId: null },
    { id: 9, name: 'Soupe de Mouton', price: 3500, category: 'Plats', stockId: null },
    { id: 18, name: 'Placali Sauce Graine', price: 2500, category: 'Plats', stockId: null },
    { id: 19, name: 'Foutou Banane Sauce Claire', price: 3000, category: 'Plats', stockId: null },
    { id: 20, name: 'Tchep (Thiéboudienne)', price: 3500, category: 'Plats', stockId: null },
    { id: 21, name: 'Ndolé Viande', price: 4000, category: 'Plats', stockId: null },
    { id: 22, name: 'Yassa Poulet', price: 3500, category: 'Plats', stockId: null },
    { id: 23, name: 'Machoiron Braisé', price: 6000, category: 'Plats', stockId: null },
    { id: 24, name: 'Escargots Sautés', price: 5000, category: 'Plats', stockId: null },
    
    // Accompagnements
    { id: 3, name: 'Alloco (Portion)', price: 1000, category: 'Accompagnements' },
    { id: 4, name: 'Frites', price: 1000, category: 'Accompagnements' },
    { id: 10, name: 'Attiéké', price: 500, category: 'Accompagnements' },
    { id: 11, name: 'Ignames frites', price: 1000, category: 'Accompagnements' },
    { id: 12, name: 'Riz blanc', price: 500, category: 'Accompagnements' },
    { id: 25, name: 'Bobolo', price: 800, category: 'Accompagnements' },
    { id: 26, name: 'Chikwangue', price: 800, category: 'Accompagnements' },
    
    // Boissons & Liqueurs
    { id: 5, name: 'Bière Bock (65cl)', price: 1000, category: 'Boissons', stockId: 3 },
    { id: 13, name: 'Beaufort (65cl)', price: 1200, category: 'Boissons', stockId: 6 },
    { id: 14, name: 'Castel (65cl)', price: 1000, category: 'Boissons', stockId: 7 },
    { id: 27, name: 'Heineken (50cl)', price: 1500, category: 'Boissons', stockId: 10 },
    { id: 28, name: 'Desperados (50cl)', price: 1500, category: 'Boissons', stockId: 11 },
    { id: 29, name: 'Guinness (33cl)', price: 1200, category: 'Boissons', stockId: 12 },
    { id: 6, name: 'Sucrerie (Coca/Fanta)', price: 600, category: 'Boissons', stockId: 8 },
    { id: 15, name: 'Jus de Bissap', price: 500, category: 'Boissons', stockId: null },
    { id: 16, name: 'Jus de Gingembre', price: 500, category: 'Boissons', stockId: null },
    { id: 30, name: 'Jus de Baobab (Bouye)', price: 800, category: 'Boissons', stockId: null },
    { id: 17, name: 'Eau Minérale (1.5L)', price: 500, category: 'Boissons', stockId: 9 },
    { id: 31, name: 'Baileys (Verre)', price: 2000, category: 'Boissons', stockId: null },
    { id: 32, name: 'Vin Rouge (Verre)', price: 1500, category: 'Boissons', stockId: null },
  ]);

  // --- 2. INVENTORY ---
  const [inventory, setInventory] = useState([
    { id: 1, name: 'Poulet Entier', category: 'Viande', current: 15, min: 20, unit: 'pce' },
    { id: 2, name: 'Poisson (Carpe)', category: 'Poisson', current: 42, min: 15, unit: 'pce' },
    { id: 3, name: 'Bière Bock', category: 'Boisson', current: 120, min: 50, unit: 'btl' },
    { id: 6, name: 'Beaufort', category: 'Boisson', current: 60, min: 24, unit: 'btl' },
    { id: 7, name: 'Castel', category: 'Boisson', current: 80, min: 24, unit: 'btl' },
    { id: 10, name: 'Heineken', category: 'Boisson', current: 40, min: 24, unit: 'btl' },
    { id: 11, name: 'Desperados', category: 'Boisson', current: 30, min: 12, unit: 'btl' },
    { id: 12, name: 'Guinness', category: 'Boisson', current: 50, min: 24, unit: 'btl' },
    { id: 8, name: 'Sucrerie (Mixte)', category: 'Boisson', current: 150, min: 50, unit: 'btl' },
    { id: 9, name: 'Eau Minérale', category: 'Boisson', current: 100, min: 30, unit: 'btl' },
    { id: 4, name: 'Riz (Sac 25kg)', category: 'Sec', current: 2, min: 5, unit: 'sac' },
    { id: 5, name: 'Huile', category: 'Epicerie', current: 8, min: 10, unit: 'L' },
  ]);

  // --- 3. ORDERS ---
  const [orders, setOrders] = useState([
    { id: '#001', time: '12:30', table: 'Table 4', items: '1x Poulet Braisé, 2x Bière', total: 9000, status: 'Prêt' },
    { id: '#002', time: '12:45', table: 'À emporter', items: '2x Poisson, 2x Alloco', total: 12000, status: 'En préparation' }
  ]);

  // --- ACTIONS ---
  
  // Create a new order from the POS
  const createOrder = (ticket, total, table = 'Comptoir') => {
    const newOrder = {
      id: `#${String(orders.length + 1).padStart(3, '0')}`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      table: table,
      items: ticket.map(t => `${t.qty}x ${t.name}`).join(', '),
      total: total,
      status: 'En attente'
    };
    
    setOrders([newOrder, ...orders]);
    
    // Deduct from inventory based on ticket items
    const updatedInventory = [...inventory];
    ticket.forEach(ticketItem => {
      if (ticketItem.stockId) {
        const stockIndex = updatedInventory.findIndex(inv => inv.id === ticketItem.stockId);
        if (stockIndex !== -1) {
          updatedInventory[stockIndex].current = Math.max(0, updatedInventory[stockIndex].current - ticketItem.qty);
        }
      }
    });
    setInventory(updatedInventory);
  };

  // Change order status
  const updateOrderStatus = (orderId, newStatus) => {
    setOrders(orders.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
  };

  // Add a new menu item
  const addMenuItem = ({ name, price, category, stockId = null }) => {
    const newItem = { id: nextId.current++, name, price, category, stockId };
    setMenuItems(prev => [...prev, newItem]);
  };

  // Delete a menu item
  const deleteMenuItem = (id) => {
    setMenuItems(prev => prev.filter(m => m.id !== id));
  };

  const value = {
    menuItems,
    inventory,
    orders,
    createOrder,
    updateOrderStatus,
    addMenuItem,
    deleteMenuItem,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
