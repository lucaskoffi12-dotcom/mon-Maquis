import { TrendingUp, ShoppingBag, AlertTriangle, RotateCcw, Beer, Sparkles } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { Line } from 'react-chartjs-2';
import 'chart.js/auto';

export default function Dashboard() {
  const { orders, inventory, resetOrders, maquisSettings } = useAppContext();

  // Chiffres clés du maquis
  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
  const totalOrders = orders.length;
  const stockAlerts = inventory.filter(i => i.current <= i.min).length;

  // Total des bouteilles vendues aujourd'hui
  const totalBottlesSold = orders.reduce((total, o) => {
    if (o.ticketDetails) {
      return total + o.ticketDetails.reduce((sum, item) => sum + (item.qty || 0), 0);
    }
    return total;
  }, 0);

  const stats = [
    {
      title: "Recette Totale (Caisse)",
      value: `${totalRevenue.toLocaleString('fr-FR')} FCFA`,
      icon: TrendingUp,
      accent: "#ea580c",
      iconBg: "rgba(249, 115, 22, 0.14)",
      cardBg: "linear-gradient(135deg, rgba(249, 115, 22, 0.10) 0%, #ffffff 100%)",
      borderColor: "rgba(249, 115, 22, 0.35)",
      glow: "0 8px 20px -8px rgba(249, 115, 22, 0.22)",
    },
    {
      title: "Total Ventes / Tickets",
      value: totalOrders.toString(),
      icon: ShoppingBag,
      accent: "#059669",
      iconBg: "rgba(16, 185, 129, 0.14)",
      cardBg: "linear-gradient(135deg, rgba(16, 185, 129, 0.10) 0%, #ffffff 100%)",
      borderColor: "rgba(16, 185, 129, 0.35)",
      glow: "0 8px 20px -8px rgba(16, 185, 129, 0.20)",
    },
    {
      title: "Bouteilles Servies",
      value: `${totalBottlesSold} btl`,
      icon: Beer,
      accent: "#0284c7",
      iconBg: "rgba(14, 165, 233, 0.14)",
      cardBg: "linear-gradient(135deg, rgba(14, 165, 233, 0.10) 0%, #ffffff 100%)",
      borderColor: "rgba(14, 165, 233, 0.35)",
      glow: "0 8px 20px -8px rgba(14, 165, 233, 0.20)",
    },
    {
      title: "Boissons en Alerte Stock",
      value: stockAlerts.toString(),
      icon: AlertTriangle,
      accent: stockAlerts > 0 ? "#e11d48" : "#7c3aed",
      iconBg: stockAlerts > 0 ? "rgba(244, 63, 94, 0.14)" : "rgba(139, 92, 246, 0.14)",
      cardBg: stockAlerts > 0
        ? "linear-gradient(135deg, rgba(244, 63, 94, 0.10) 0%, #ffffff 100%)"
        : "linear-gradient(135deg, rgba(139, 92, 246, 0.10) 0%, #ffffff 100%)",
      borderColor: stockAlerts > 0 ? "rgba(244, 63, 94, 0.38)" : "rgba(139, 92, 246, 0.35)",
      glow: stockAlerts > 0
        ? "0 8px 20px -8px rgba(244, 63, 94, 0.22)"
        : "0 8px 20px -8px rgba(139, 92, 246, 0.20)",
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }} className="animate-fade-in">
      {/* Top Banner */}
      <div className="dashboard-banner">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.35rem', flexWrap: 'wrap' }}>
            <h2
              style={{
                fontSize: '1.75rem',
                fontWeight: 800,
                background: 'linear-gradient(90deg, #0f172a 0%, #c2410c 60%, #f97316 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Tableau de Bord — {maquisSettings?.name || 'Maquis'}
            </h2>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                fontSize: '0.75rem',
                fontWeight: 700,
                color: '#059669',
                background: 'rgba(16, 185, 129, 0.14)',
                border: '1px solid rgba(16, 185, 129, 0.35)',
                padding: '0.2rem 0.65rem',
                borderRadius: '9999px',
              }}
            >
              <Sparkles size={12} />
              En direct
            </span>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            Suivi des ventes de boissons, encaissements et gestion de cave en direct
          </p>
        </div>

        <button
          onClick={() => {
            if (window.confirm("Voulez-vous clôturer le service et remettre les compteurs à zéro ? L'historique des ventes reste conservé.")) {
              resetOrders();
            }
          }}
          className="btn"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            background: 'rgba(239, 68, 68, 0.1)',
            color: '#dc2626',
            border: '1px solid rgba(239, 68, 68, 0.3)',
            padding: '0.65rem 1.25rem',
            fontWeight: 600,
          }}
          title="Remettre la caisse à zéro en fin de journée"
        >
          <RotateCcw size={16} />
          Clôture Caisse (Fin de service)
        </button>
      </div>

      {/* Stat Cards */}
      <div className="dashboard-grid">
        {stats.map((stat, i) => (
          <div
            key={i}
            className="dashboard-stat-card"
            style={{
              background: stat.cardBg,
              border: `1px solid ${stat.borderColor}`,
              borderTop: `4px solid ${stat.accent}`,
              boxShadow: stat.glow,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem' }}>
              <span className="stat-title" style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>
                {stat.title}
              </span>
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '12px',
                  background: stat.iconBg,
                  border: `1px solid ${stat.borderColor}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <stat.icon size={20} color={stat.accent} />
              </div>
            </div>
            <span className="stat-value" style={{ color: 'var(--text-main)', letterSpacing: '-0.02em' }}>
              {stat.value}
            </span>
          </div>
        ))}
      </div>

      {/* Sales graph & live activity */}
      <div className="dashboard-main-grid">
        <div
          className="glass-panel"
          style={{
            padding: '1.5rem',
            minHeight: '350px',
            background: '#ffffff',
            border: '1px solid var(--border-light)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3 style={{ fontSize: '1.15rem', color: 'var(--text-main)' }}>Évolution des Ventes</h3>
            <span
              style={{
                fontSize: '0.75rem',
                fontWeight: 600,
                color: '#ea580c',
                background: 'rgba(249, 115, 22, 0.12)',
                border: '1px solid rgba(249, 115, 22, 0.28)',
                padding: '0.2rem 0.6rem',
                borderRadius: '9999px',
              }}
            >
              Recettes (FCFA)
            </span>
          </div>

          {orders.length === 0 ? (
            <div
              style={{
                height: '250px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--text-muted)',
                border: '1px dashed rgba(249, 115, 22, 0.35)',
                background: 'rgba(249, 115, 22, 0.04)',
                borderRadius: 'var(--radius-md)',
              }}
            >
              Aucune vente enregistrée pour le moment aujourd'hui.
            </div>
          ) : (
            <div style={{ height: '260px' }}>
              <Line
                data={{
                  labels: orders.slice().reverse().map(o => o.time || ''),
                  datasets: [{
                    label: 'Montant Vente (FCFA)',
                    data: orders.slice().reverse().map(o => o.total || 0),
                    borderColor: '#f97316',
                    borderWidth: 3,
                    pointBackgroundColor: '#ea580c',
                    pointBorderColor: '#ffffff',
                    pointBorderWidth: 2,
                    pointRadius: 4,
                    pointHoverRadius: 7,
                    backgroundColor: (context) => {
                      const chart = context.chart;
                      const { ctx, chartArea } = chart;
                      if (!chartArea) return 'rgba(249, 115, 22, 0.2)';
                      const gradient = ctx.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
                      gradient.addColorStop(0, 'rgba(249, 115, 22, 0.32)');
                      gradient.addColorStop(0.6, 'rgba(245, 158, 11, 0.10)');
                      gradient.addColorStop(1, 'rgba(249, 115, 22, 0.0)');
                      return gradient;
                    },
                    fill: true,
                    tension: 0.35,
                  }],
                }}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: {
                    legend: {
                      labels: {
                        color: '#334155',
                        font: { weight: '600' },
                      },
                    },
                    tooltip: {
                      backgroundColor: '#0f172a',
                      titleColor: '#fdba74',
                      bodyColor: '#f8fafc',
                      borderColor: 'rgba(249, 115, 22, 0.45)',
                      borderWidth: 1,
                      padding: 10,
                    },
                  },
                  scales: {
                    x: {
                      ticks: { color: '#64748b' },
                      grid: { color: 'rgba(15, 23, 42, 0.06)' },
                    },
                    y: {
                      beginAtZero: true,
                      ticks: { color: '#64748b' },
                      grid: { color: 'rgba(15, 23, 42, 0.08)' },
                    },
                  },
                }}
              />
            </div>
          )}
        </div>

        <div
          className="glass-panel"
          style={{
            padding: '1.5rem',
            background: '#ffffff',
            border: '1px solid var(--border-light)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3 style={{ fontSize: '1.15rem', color: 'var(--text-main)' }}>Dernières Ventes au Bar</h3>
            <span
              style={{
                fontSize: '0.75rem',
                fontWeight: 700,
                color: '#059669',
                background: 'rgba(16, 185, 129, 0.14)',
                border: '1px solid rgba(16, 185, 129, 0.3)',
                padding: '0.15rem 0.55rem',
                borderRadius: '9999px',
              }}
            >
              {orders.length} ticket{orders.length > 1 ? 's' : ''}
            </span>
          </div>

          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', padding: 0 }}>
            {orders.slice(0, 6).map((order, i) => (
              <li key={i} className="dashboard-sale-row">
                <div style={{ minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.15rem', flexWrap: 'wrap' }}>
                    <span
                      style={{
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        color: '#0284c7',
                        background: 'rgba(14, 165, 233, 0.12)',
                        border: '1px solid rgba(14, 165, 233, 0.25)',
                        padding: '0.1rem 0.45rem',
                        borderRadius: '6px',
                      }}
                    >
                      {order.table}
                    </span>
                    <span style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--text-main)' }}>
                      {order.id}
                    </span>
                    {order.soldBy && (
                      <span
                        style={{
                          fontSize: '0.72rem',
                          fontWeight: 600,
                          color: '#059669',
                          background: 'rgba(16, 185, 129, 0.12)',
                          padding: '0.1rem 0.45rem',
                          borderRadius: '6px',
                        }}
                      >
                        par {order.soldBy}
                      </span>
                    )}
                  </div>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {order.items}
                  </span>
                </div>
                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <span style={{ fontWeight: 700, display: 'block', color: '#ea580c', fontSize: '0.95rem' }}>
                    {(order.total || 0).toLocaleString('fr-FR')} F
                  </span>
                  <span style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>{order.time}</span>
                </div>
              </li>
            ))}
            {orders.length === 0 && (
              <div
                style={{
                  color: 'var(--text-muted)',
                  textAlign: 'center',
                  padding: '2rem 1rem',
                  border: '1px dashed rgba(16, 185, 129, 0.25)',
                  borderRadius: 'var(--radius-md)',
                  background: 'rgba(16, 185, 129, 0.04)',
                }}
              >
                La caisse attend sa première vente.
              </div>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}
