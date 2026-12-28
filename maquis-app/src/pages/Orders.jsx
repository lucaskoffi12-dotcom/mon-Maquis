import { useState } from 'react';
import { CheckCircle, Printer, User } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import ReceiptModal from '../components/ReceiptModal';

export default function Orders() {
  const { orders, updateOrderStatus } = useAppContext();
  const [selectedReceipt, setSelectedReceipt] = useState(null);
  const [filterStatus, setFilterStatus] = useState('Toutes');
  const [filterSeller, setFilterSeller] = useState('Tous');

  const sellers = ['Tous', ...Array.from(new Set(orders.map(o => o.soldBy || 'Inconnu')))];

  const filteredOrders = orders.filter(order => {
    const matchStatus = filterStatus === 'Toutes' || order.status === filterStatus;
    const matchSeller = filterSeller === 'Tous' || (order.soldBy || 'Inconnu') === filterSeller;
    return matchStatus && matchSeller;
  });

  const filteredTotal = filteredOrders.reduce((sum, o) => sum + (o.total || 0), 0);

  const getStatusColor = (status) => {
    if (status === 'Prêt') return 'var(--secondary)';
    if (status === 'En préparation') return 'var(--warning)';
    return 'var(--text-muted)';
  };

  return (
    <div className="glass-panel" style={{ padding: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h3 style={{ fontSize: '1.4rem', fontWeight: 600 }}>Historique des Commandes & Sorties</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            {filteredOrders.length} vente(s) affichée(s) — Total : <strong style={{ color: 'var(--primary)' }}>{filteredTotal.toLocaleString('fr-FR')} FCFA</strong>
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <select
            value={filterSeller}
            onChange={(e) => setFilterSeller(e.target.value)}
            style={{
              padding: '0.4rem 0.75rem',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-light)',
              background: 'var(--bg-input)',
              color: 'var(--text-main)',
              fontSize: '0.85rem',
              fontWeight: 600,
            }}
            title="Filtrer par compte vendeur"
          >
            {sellers.map((s) => (
              <option key={s} value={s}>
                {s === 'Tous' ? 'Tous les comptes' : `Compte : ${s}`}
              </option>
            ))}
          </select>
          {['Toutes', 'En attente', 'En préparation', 'Prêt'].map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className="btn"
              style={{
                background: filterStatus === status ? 'var(--primary)' : 'var(--bg-surface-hover)',
                color: filterStatus === status ? '#fff' : 'inherit',
                fontSize: '0.85rem',
                padding: '0.4rem 0.8rem',
                border: '1px solid var(--border-light)'
              }}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-light)', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              <th style={{ padding: '1rem 0.5rem' }}>N° Cmd / Date</th>
              <th style={{ padding: '1rem 0.5rem' }}>Compte (Vendeur)</th>
              <th style={{ padding: '1rem 0.5rem' }}>Table</th>
              <th style={{ padding: '1rem 0.5rem' }}>Détail des Sorties (Articles)</th>
              <th style={{ padding: '1rem 0.5rem' }}>Total (FCFA)</th>
              <th style={{ padding: '1rem 0.5rem' }}>Statut</th>
              <th style={{ padding: '1rem 0.5rem', textAlign: 'right' }}>Reçu</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.length === 0 ? (
              <tr>
                <td colSpan="7" style={{ padding: '2.5rem 0', textAlign: 'center', color: 'var(--text-muted)' }}>
                  Aucune commande enregistrée dans cette catégorie.
                </td>
              </tr>
            ) : (
              filteredOrders.map((order) => (
                <tr key={order.id} style={{ borderBottom: '1px solid var(--border-light)' }}>
                  <td style={{ padding: '1rem 0.5rem', fontWeight: 600 }}>
                    {order.id}
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 400 }}>
                      {order.date || 'Aujourd\'hui'} à {order.time}
                    </div>
                  </td>
                  <td style={{ padding: '1rem 0.5rem' }}>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        padding: '0.25rem 0.65rem',
                        borderRadius: '9999px',
                        background: 'rgba(14, 165, 233, 0.12)',
                        border: '1px solid rgba(14, 165, 233, 0.28)',
                        color: '#0369a1',
                        fontSize: '0.8rem',
                        fontWeight: 700,
                      }}
                    >
                      <User size={13} />
                      {order.soldBy || 'Inconnu'}
                    </span>
                  </td>
                  <td style={{ padding: '1rem 0.5rem' }}>{order.table}</td>
                  <td style={{ padding: '1rem 0.5rem' }}>
                    <span style={{ color: 'var(--text-main)', fontWeight: 500 }}>
                      {order.items}
                    </span>
                  </td>
                  <td style={{ padding: '1rem 0.5rem', fontWeight: 'bold', color: 'var(--primary)' }}>
                    {(order.total || 0).toLocaleString()} F
                  </td>
                  <td style={{ padding: '1rem 0.5rem' }}>
                    <span
                      style={{
                        background: 'var(--bg-surface-hover)',
                        color: getStatusColor(order.status),
                        padding: '0.3rem 0.75rem',
                        borderRadius: 'var(--radius-full)',
                        fontSize: '0.8rem',
                        fontWeight: 600,
                        cursor: 'pointer'
                      }}
                      onClick={() => updateOrderStatus(order.id, order.status === 'En attente' ? 'En préparation' : (order.status === 'En préparation' ? 'Prêt' : 'En attente'))}
                      title="Cliquer pour changer le statut"
                    >
                      {order.status}
                    </span>
                  </td>
                  <td style={{ padding: '1rem 0', textAlign: 'right' }}>
                    <div style={{ display: 'inline-flex', gap: '0.5rem', alignItems: 'center' }}>
                      {order.status !== 'Prêt' && (
                        <button
                          className="btn"
                          style={{ padding: '0.4rem 0.6rem', background: 'var(--primary)', color: '#fff' }}
                          onClick={() => updateOrderStatus(order.id, 'Prêt')}
                          title="Marquer comme Prêt"
                        >
                          <CheckCircle size={16} />
                        </button>
                      )}
                      <button
                        className="btn"
                        style={{ padding: '0.4rem 0.6rem', background: 'var(--bg-surface-hover)', border: '1px solid var(--border-light)', color: 'var(--text-main)' }}
                        onClick={() => setSelectedReceipt(order)}
                        title="Réimprimer le reçu"
                      >
                        <Printer size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Modal de Reçu */}
      {selectedReceipt && (
        <ReceiptModal order={selectedReceipt} onClose={() => setSelectedReceipt(null)} />
      )}
    </div>
  );
}
