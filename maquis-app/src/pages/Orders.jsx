import { CheckCircle } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export default function Orders() {
  const { orders, updateOrderStatus } = useAppContext();

  const getStatusColor = (status) => {
    if (status === 'Prêt') return 'var(--secondary)';
    if (status === 'En préparation') return 'var(--warning)';
    return 'var(--text-muted)';
  };

  return (
    <div className="glass-panel" style={{ padding: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h3>Commandes actives</h3>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button className="btn" style={{ background: 'var(--bg-surface-hover)' }}>Toutes</button>
          <button className="btn" style={{ background: 'var(--bg-surface-hover)', color: 'var(--warning)' }}>En préparation</button>
          <button className="btn" style={{ background: 'var(--bg-surface-hover)', color: 'var(--secondary)' }}>Prêtes</button>
        </div>
      </div>

      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
        <thead>
          <tr style={{ borderBottom: '1px solid var(--border-light)', color: 'var(--text-muted)' }}>
            <th style={{ padding: '1rem 0' }}>N° Cmd</th>
            <th style={{ padding: '1rem 0' }}>Table / Type</th>
            <th style={{ padding: '1rem 0' }}>Articles</th>
            <th style={{ padding: '1rem 0' }}>Statut</th>
            <th style={{ padding: '1rem 0' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {orders.length === 0 ? (
            <tr>
              <td colSpan="5" style={{ padding: '2rem 0', textAlign: 'center', color: 'var(--text-muted)' }}>
                Aucune commande pour le moment.
              </td>
            </tr>
          ) : (
            orders.map((order) => (
              <tr key={order.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <td style={{ padding: '1rem 0', fontWeight: 500 }}>{order.id} <br/><span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{order.time}</span></td>
                <td style={{ padding: '1rem 0' }}>{order.table}</td>
                <td style={{ padding: '1rem 0' }}>{order.items}</td>
                <td style={{ padding: '1rem 0' }}>
                  <span style={{ 
                    background: `rgba(255,255,255,0.1)`, 
                    color: getStatusColor(order.status),
                    padding: '0.25rem 0.75rem', 
                    borderRadius: 'var(--radius-full)',
                    fontSize: '0.875rem',
                    cursor: 'pointer'
                  }} onClick={() => updateOrderStatus(order.id, order.status === 'En attente' ? 'En préparation' : (order.status === 'En préparation' ? 'Prêt' : 'En attente'))}>
                    {order.status}
                  </span>
                </td>
                <td style={{ padding: '1rem 0' }}>
                  {order.status !== 'Prêt' && (
                    <button 
                      className="btn" 
                      style={{ padding: '0.5rem', background: 'var(--primary)', color: '#fff' }}
                      onClick={() => updateOrderStatus(order.id, 'Prêt')}
                    >
                      <CheckCircle size={18} />
                    </button>
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
