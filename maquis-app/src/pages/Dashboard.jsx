import { TrendingUp, Users, ShoppingBag, AlertTriangle } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export default function Dashboard() {
  const { orders, inventory } = useAppContext();

  // Calculate dynamic stats from global context
  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
  const totalOrders = orders.length;
  // Assume average 2 clients per order for the prototype
  const estimatedClients = totalOrders * 2;
  const stockAlerts = inventory.filter(i => i.current <= i.min).length;

  const stats = [
    { title: "Chiffre d'affaires", value: `${totalRevenue.toLocaleString('fr-FR')} FCFA`, icon: TrendingUp, color: "var(--primary)" },
    { title: "Commandes du jour", value: totalOrders.toString(), icon: ShoppingBag, color: "var(--secondary)" },
    { title: "Clients (Est.)", value: estimatedClients.toString(), icon: Users, color: "#3b82f6" },
    { title: "Alertes Stock", value: stockAlerts.toString(), icon: AlertTriangle, color: "var(--danger)" }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Stat Cards */}
      <div className="dashboard-grid">
        {stats.map((stat, i) => (
          <div key={i} className="stat-card glass-panel" style={{ borderTop: `4px solid ${stat.color}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="stat-title">{stat.title}</span>
              <stat.icon size={20} color={stat.color} />
            </div>
            <span className="stat-value">{stat.value}</span>
          </div>
        ))}
      </div>

      {/* Activity & Charts Placeholder */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem' }}>
        <div className="glass-panel" style={{ padding: '1.5rem', minHeight: '350px' }}>
          <h3 style={{ marginBottom: '1rem' }}>Évolution des ventes</h3>
          <div style={{ height: '250px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', border: '1px dashed var(--border-light)', borderRadius: 'var(--radius-md)' }}>
            [Graphique des ventes à intégrer ici]
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <h3 style={{ marginBottom: '1rem' }}>Activité récente</h3>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {orders.slice(0, 5).map((order, i) => (
              <li key={i} style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.5rem', borderBottom: '1px solid var(--border-light)' }}>
                <div>
                  <span style={{ fontWeight: 500, display: 'block' }}>{order.id}</span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{order.items.slice(0, 25)}...</span>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ fontWeight: 600, display: 'block', color: 'var(--primary)' }}>{order.total} F</span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{order.time}</span>
                </div>
              </li>
            ))}
            {orders.length === 0 && <div style={{ color: 'var(--text-muted)' }}>Aucune activité aujourd'hui.</div>}
          </ul>
        </div>
      </div>
    </div>
  );
}
