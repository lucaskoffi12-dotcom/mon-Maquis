import React from 'react';
import { BarChart3, TrendingUp, TrendingDown, Calendar, RotateCcw } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export default function Reports() {
  const { orders, salesHistory, resetOrders } = useAppContext();

  const totalRevenue = salesHistory.filter(o => o.status !== 'Annulé').reduce((acc, curr) => acc + (curr.total || 0), 0);
  const currentServiceRevenue = orders.filter(o => o.status !== 'Annulé').reduce((acc, curr) => acc + (curr.total || 0), 0);
  const totalOrders = salesHistory.length;

  return (
    <div className="animate-fade-in" style={{ padding: '1rem' }}>
      <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 'bold' }}>Rapports & Statistiques</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Analyse des performances du Maquis</p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button 
            onClick={() => {
              if (window.confirm("Voulez-vous remettre le chiffre d'affaires et les commandes à zéro ?")) {
                resetOrders();
              }
            }}
            className="btn" 
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(239, 68, 68, 0.15)', color: 'var(--danger)', border: '1px solid rgba(239, 68, 68, 0.3)' }}
          >
            <RotateCcw size={18} />
            Remettre à zéro
          </button>
          <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Calendar size={18} />
            Filtrer par date
          </button>
        </div>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
            <h3 style={{ color: 'var(--text-secondary)' }}>Chiffre d'Affaires Total (Historique)</h3>
            <div style={{ padding: '0.5rem', background: '#ecfdf5', color: '#10b981', borderRadius: '0.5rem' }}>
              <TrendingUp size={20} />
            </div>
          </div>
          <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>{totalRevenue.toLocaleString('fr-FR')} FCFA</p>
          <p style={{ fontSize: '0.9rem', color: '#10b981', marginTop: '0.5rem' }}>
            Service en cours : {currentServiceRevenue.toLocaleString('fr-FR')} FCFA
          </p>
        </div>

        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
            <h3 style={{ color: 'var(--text-secondary)' }}>Ventes Totales (Historique)</h3>
            <div style={{ padding: '0.5rem', background: '#eff6ff', color: '#3b82f6', borderRadius: '0.5rem' }}>
              <BarChart3 size={20} />
            </div>
          </div>
          <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>{totalOrders}</p>
          <p style={{ fontSize: '0.9rem', color: '#3b82f6', marginTop: '0.5rem' }}>
            Service en cours : {orders.length} ticket(s)
          </p>
        </div>
      </div>

      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1rem' }}>Graphique des ventes (Prototype)</h3>
        <div style={{ height: '300px', display: 'flex', alignItems: 'flex-end', gap: '1rem', padding: '1rem 0' }}>
          {/* Fake chart bars */}
          {[40, 60, 30, 80, 50, 90, 70].map((height, i) => (
            <div key={i} style={{ flex: 1, background: 'var(--primary-color)', height: `${height}%`, borderRadius: '4px 4px 0 0', opacity: i === 6 ? 1 : 0.6 }} />
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '0.5rem' }}>
          <span>Lun</span>
          <span>Mar</span>
          <span>Mer</span>
          <span>Jeu</span>
          <span>Ven</span>
          <span>Sam</span>
          <span>Dim</span>
        </div>
      </div>
    </div>
  );
}
