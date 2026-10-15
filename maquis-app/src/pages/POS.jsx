import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';

export default function POS() {
  const { menuItems, createOrder } = useAppContext();
  const [ticket, setTicket] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('Tous');
  const navigate = useNavigate();

  const addToTicket = (item) => {
    const existing = ticket.find(t => t.id === item.id);
    if (existing) {
      setTicket(ticket.map(t => t.id === item.id ? { ...t, qty: t.qty + 1 } : t));
    } else {
      setTicket([...ticket, { ...item, qty: 1 }]);
    }
  };

  const updateQty = (id, delta) => {
    setTicket(ticket.map(t => {
      if (t.id === id) {
        const newQty = Math.max(0, t.qty + delta);
        return { ...t, qty: newQty };
      }
      return t;
    }).filter(t => t.qty > 0));
  };

  const total = ticket.reduce((sum, item) => sum + (item.price * item.qty), 0);

  const handleValidate = () => {
    if (ticket.length > 0) {
      createOrder(ticket, total);
      setTicket([]); // Clear ticket
      navigate('/orders'); // Redirect to orders to see it
    }
  };

  const filteredItems = selectedCategory === 'Tous' 
    ? menuItems 
    : menuItems.filter(item => item.category === selectedCategory);

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem', height: 'calc(100vh - 120px)' }}>
      {/* Menu Area */}
      <div className="glass-panel" style={{ padding: '1.5rem', overflowY: 'auto' }}>
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
          {['Tous', 'Plats', 'Accompagnements', 'Boissons'].map(cat => (
            <button 
              key={cat} 
              onClick={() => setSelectedCategory(cat)}
              className="btn" 
              style={{ background: cat === selectedCategory ? 'var(--primary)' : 'var(--bg-surface-hover)', color: '#fff' }}
            >
              {cat}
            </button>
          ))}
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '1rem' }}>
          {filteredItems.map(item => (
            <div 
              key={item.id} 
              className="glass-panel" 
              style={{ padding: '1rem', cursor: 'pointer', textAlign: 'center', transition: 'transform 0.1s' }}
              onClick={() => addToTicket(item)}
            >
              <h4 style={{ marginBottom: '0.5rem', fontSize: '1rem' }}>{item.name}</h4>
              <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>{item.price} FCFA</span>
            </div>
          ))}
        </div>
      </div>

      {/* Ticket Area */}
      <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
        <h3 style={{ marginBottom: '1rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.5rem' }}>Ticket en cours</h3>
        
        <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {ticket.length === 0 ? (
            <div style={{ color: 'var(--text-muted)', textAlign: 'center', marginTop: '2rem' }}>Aucun article</div>
          ) : (
            ticket.map(item => (
              <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 500 }}>{item.name}</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>{item.price} FCFA</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <button onClick={() => updateQty(item.id, -1)} className="btn" style={{ padding: '0.25rem', background: 'var(--bg-surface-hover)' }}><Minus size={16}/></button>
                  <span style={{ width: '20px', textAlign: 'center' }}>{item.qty}</span>
                  <button onClick={() => updateQty(item.id, 1)} className="btn" style={{ padding: '0.25rem', background: 'var(--bg-surface-hover)' }}><Plus size={16}/></button>
                </div>
              </div>
            ))
          )}
        </div>

        <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--border-light)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1rem' }}>
            <span>Total:</span>
            <span>{total} FCFA</span>
          </div>
          <button 
            className="btn btn-primary" 
            style={{ width: '100%', padding: '1rem', fontSize: '1.1rem' }} 
            disabled={ticket.length === 0}
            onClick={handleValidate}
          >
            Valider la commande
          </button>
        </div>
      </div>
    </div>
  );
}
