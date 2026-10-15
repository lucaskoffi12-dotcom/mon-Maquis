import { AlertCircle, ArrowDown, ArrowUp } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export default function Inventory() {
  const { inventory } = useAppContext();

  const getStatusBadge = (current, min) => {
    if (current === 0) return <span style={{ color: 'var(--danger)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}><AlertCircle size={14}/> Rupture</span>;
    if (current <= min) return <span style={{ color: 'var(--warning)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}><ArrowDown size={14}/> Stock bas</span>;
    return <span style={{ color: 'var(--secondary)' }}>En stock</span>;
  };

  const criticalCount = inventory.filter(i => i.current === 0).length;
  const lowCount = inventory.filter(i => i.current > 0 && i.current <= i.min).length;

  return (
    <div className="glass-panel" style={{ padding: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h3>Gestion des Stocks</h3>
        <button className="btn btn-primary">Nouvel Article</button>
      </div>

      {/* Summary Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
        <div className="glass-panel" style={{ padding: '1rem', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid var(--danger)' }}>
          <div style={{ color: 'var(--danger)', fontWeight: 'bold' }}>Ruptures</div>
          <div style={{ fontSize: '1.5rem' }}>{criticalCount}</div>
        </div>
        <div className="glass-panel" style={{ padding: '1rem', background: 'rgba(245, 158, 11, 0.1)', border: '1px solid var(--warning)' }}>
          <div style={{ color: 'var(--warning)', fontWeight: 'bold' }}>Stock bas (À commander)</div>
          <div style={{ fontSize: '1.5rem' }}>{lowCount}</div>
        </div>
        <div className="glass-panel" style={{ padding: '1rem' }}>
          <div style={{ color: 'var(--text-muted)', fontWeight: 'bold' }}>Total Articles</div>
          <div style={{ fontSize: '1.5rem' }}>{inventory.length}</div>
        </div>
      </div>

      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
        <thead>
          <tr style={{ borderBottom: '1px solid var(--border-light)', color: 'var(--text-muted)' }}>
            <th style={{ padding: '1rem 0' }}>Article</th>
            <th style={{ padding: '1rem 0' }}>Catégorie</th>
            <th style={{ padding: '1rem 0' }}>En stock</th>
            <th style={{ padding: '1rem 0' }}>Seuil d'alerte</th>
            <th style={{ padding: '1rem 0' }}>Statut</th>
            <th style={{ padding: '1rem 0' }}>Mise à jour</th>
          </tr>
        </thead>
        <tbody>
          {inventory.map((item) => (
            <tr key={item.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
              <td style={{ padding: '1rem 0', fontWeight: 500 }}>{item.name}</td>
              <td style={{ padding: '1rem 0' }}>{item.category}</td>
              <td style={{ padding: '1rem 0' }}>
                <span style={{ fontWeight: 'bold', fontSize: '1.1rem', color: item.current <= item.min ? 'var(--warning)' : 'inherit' }}>{item.current}</span> {item.unit}
              </td>
              <td style={{ padding: '1rem 0', color: 'var(--text-muted)' }}>{item.min} {item.unit}</td>
              <td style={{ padding: '1rem 0' }}>{getStatusBadge(item.current, item.min)}</td>
              <td style={{ padding: '1rem 0' }}>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button className="btn" style={{ padding: '0.25rem', background: 'var(--bg-surface-hover)' }}><ArrowDown size={16}/></button>
                  <button className="btn" style={{ padding: '0.25rem', background: 'var(--bg-surface-hover)' }}><ArrowUp size={16}/></button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
