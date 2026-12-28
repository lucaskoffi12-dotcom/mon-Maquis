import { useState } from 'react';
import { Plus, Minus, Printer } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import ReceiptModal from '../components/ReceiptModal';

export default function POS() {
  const { menuItems, createOrder } = useAppContext();
  const [ticket, setTicket] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('Tous');
  const [selectedTable, setSelectedTable] = useState('Comptoir');
  const [amountGiven, setAmountGiven] = useState('');
  const [receiptOrder, setReceiptOrder] = useState(null);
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
  const numericGiven = Number(amountGiven) || 0;
  const hasGiven = amountGiven !== '';
  const changeDue = numericGiven - total;

  const handleValidate = (showReceiptModal = false, autoPrint = false) => {
    if (ticket.length > 0) {
      const payment = hasGiven
        ? { amountGiven: numericGiven, changeDue: Math.max(0, changeDue) }
        : {};
      const newOrder = createOrder(ticket, total, selectedTable, payment);
      setTicket([]); // Clear ticket
      setAmountGiven('');
      if (showReceiptModal) {
        setReceiptOrder(newOrder);
        if (autoPrint) {
          setTimeout(() => window.print(), 300);
        }
      }
    }
  };

  const filteredItems = selectedCategory === 'Tous' 
    ? menuItems 
    : menuItems.filter(item => item.category === selectedCategory);

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem', height: 'calc(100vh - 120px)' }}>
      {/* Menu Area */}
      <div className="glass-panel" style={{ padding: '1.5rem', overflowY: 'auto' }}>
        <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
          {['Tous', ...Array.from(new Set(menuItems.map(m => m.category)))].map(cat => (
            <button 
              key={cat} 
              onClick={() => setSelectedCategory(cat)}
              className="btn" 
              style={{
                background: cat === selectedCategory ? 'var(--primary)' : 'var(--bg-surface-hover)',
                color: cat === selectedCategory ? '#fff' : 'var(--text-main)',
                border: '1px solid var(--border-light)',
              }}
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
      <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', minHeight: 0 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.75rem' }}>
          <h3 style={{ margin: 0 }}>Ticket en cours</h3>
          <select
            value={selectedTable}
            onChange={(e) => setSelectedTable(e.target.value)}
            style={{ padding: '0.35rem 0.6rem', borderRadius: '0.4rem', background: 'var(--bg-input)', color: 'var(--text-main)', border: '1px solid var(--border-light)', fontSize: '0.85rem' }}
          >
            <option value="Comptoir">Comptoir</option>
            <option value="Table 1">Table 1</option>
            <option value="Table 2">Table 2</option>
            <option value="Table 3">Table 3</option>
            <option value="Table 4">Table 4</option>
            <option value="Table 5">Table 5</option>
            <option value="Salon VIP">Salon VIP</option>
            <option value="À emporter">À emporter</option>
          </select>
        </div>
        
        <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {ticket.length === 0 ? (
            <div style={{ color: 'var(--text-muted)', textAlign: 'center', marginTop: '2rem' }}>Aucun article sélectionné</div>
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
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '0.75rem' }}>
            <span>Total achats :</span>
            <span style={{ color: 'var(--primary)' }}>{total.toLocaleString()} FCFA</span>
          </div>

          {/* Calculateur de monnaie intégré */}
          <div style={{ marginBottom: '0.9rem', padding: '0.75rem', borderRadius: '0.6rem', background: 'var(--bg-input)', border: '1px solid var(--border-light)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
              <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Montant donné :</label>
              <input
                type="text"
                inputMode="numeric"
                value={amountGiven}
                onChange={(e) => setAmountGiven(e.target.value.replace(/[^\d]/g, ''))}
                placeholder="Ex: 5000"
                style={{ width: '130px', padding: '0.35rem 0.6rem', borderRadius: '0.4rem', border: '1px solid rgba(16, 185, 129, 0.45)', background: '#ffffff', color: 'var(--text-main)', textAlign: 'right', fontWeight: 700, fontSize: '0.95rem' }}
              />
            </div>

            <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
              {[1000, 2000, 5000, 10000].map(bill => (
                <button
                  key={bill}
                  type="button"
                  onClick={() => setAmountGiven(String(bill))}
                  style={{ flex: 1, padding: '0.25rem 0.4rem', borderRadius: '0.35rem', background: '#ffffff', color: 'var(--text-main)', fontSize: '0.72rem', border: '1px solid var(--border-light)' }}
                >
                  {bill.toLocaleString('fr-FR')}
                </button>
              ))}
              {total > 0 && (
                <button
                  type="button"
                  onClick={() => setAmountGiven(String(total))}
                  style={{ padding: '0.25rem 0.5rem', borderRadius: '0.35rem', background: 'rgba(14, 165, 233, 0.12)', color: '#0369a1', fontSize: '0.72rem', border: '1px solid rgba(14, 165, 233, 0.35)' }}
                >
                  Exact
                </button>
              )}
            </div>

            {hasGiven && (
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '0.35rem', borderTop: '1px dashed var(--border-light)', fontWeight: 700, fontSize: '0.95rem', color: changeDue >= 0 ? '#059669' : '#dc2626' }}>
                <span>{changeDue >= 0 ? 'Monnaie à rendre :' : 'Il manque :'}</span>
                <span>{Math.abs(changeDue).toLocaleString('fr-FR')} FCFA</span>
              </div>
            )}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <button 
              className="btn" 
              style={{ 
                padding: '0.85rem 0.5rem', 
                fontSize: '0.95rem', 
                background: 'rgba(239, 68, 68, 0.1)', 
                color: '#dc2626',
                border: '1px solid rgba(239, 68, 68, 0.3)',
                display: 'flex', 
                flexDirection: 'column',
                alignItems: 'center', 
                justifyContent: 'center', 
                gap: '0.35rem', 
                fontWeight: 600,
                borderRadius: 'var(--radius-md)',
                cursor: ticket.length === 0 ? 'not-allowed' : 'pointer'
              }} 
              disabled={ticket.length === 0}
              onClick={() => handleValidate(false, false)}
            >
              <span style={{ fontSize: '1.25rem' }}>⚡</span>
              <span>Sans reçu</span>
            </button>
            <button 
              className="btn btn-primary" 
              style={{ 
                padding: '0.85rem 0.5rem', 
                fontSize: '0.95rem', 
                background: '#10b981', 
                color: '#fff',
                border: 'none',
                display: 'flex', 
                flexDirection: 'column',
                alignItems: 'center', 
                justifyContent: 'center', 
                gap: '0.35rem', 
                fontWeight: 600,
                borderRadius: 'var(--radius-md)',
                cursor: ticket.length === 0 ? 'not-allowed' : 'pointer'
              }} 
              disabled={ticket.length === 0}
              onClick={() => handleValidate(true, true)}
            >
              <Printer size={20} />
              <span>Avec reçu</span>
            </button>
          </div>
        </div>
      </div>

      {/* Reçu Imprimable Modal */}
      {receiptOrder && (
        <ReceiptModal order={receiptOrder} onClose={() => setReceiptOrder(null)} />
      )}
    </div>
  );
}
