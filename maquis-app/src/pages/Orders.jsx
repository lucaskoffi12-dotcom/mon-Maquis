import { useState } from 'react';
import { CheckCircle, Printer, User, Search, Download, History } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import ReceiptModal from '../components/ReceiptModal';

export default function Orders() {
  const { salesHistory, updateOrderStatus } = useAppContext();
  const [selectedReceipt, setSelectedReceipt] = useState(null);
  const [filterStatus, setFilterStatus] = useState('Toutes');
  const [filterSeller, setFilterSeller] = useState('Tous');
  const [filterService, setFilterService] = useState('Toutes');
  const [filterDate, setFilterDate] = useState('Toutes');
  const [searchQuery, setSearchQuery] = useState('');

  const sellers = ['Tous', ...Array.from(new Set(salesHistory.map(o => o.soldBy || 'Inconnu')))];
  const dates = ['Toutes', ...Array.from(new Set(salesHistory.map(o => o.date).filter(Boolean)))];

  const filteredOrders = salesHistory.filter(order => {
    const matchStatus = filterStatus === 'Toutes' || order.status === filterStatus;
    const matchSeller = filterSeller === 'Tous' || (order.soldBy || 'Inconnu') === filterSeller;
    const matchService =
      filterService === 'Toutes' ||
      (filterService === 'En cours' && !order.isClosed) ||
      (filterService === 'Clôturées' && order.isClosed);
    const matchDate = filterDate === 'Toutes' || order.date === filterDate;
    const q = searchQuery.trim().toLowerCase();
    const matchSearch =
      !q ||
      (order.id || '').toLowerCase().includes(q) ||
      (order.items || '').toLowerCase().includes(q) ||
      (order.table || '').toLowerCase().includes(q) ||
      (order.soldBy || '').toLowerCase().includes(q);
    return matchStatus && matchSeller && matchService && matchDate && matchSearch;
  });

  const filteredTotal = filteredOrders.reduce((sum, o) => sum + (o.total || 0), 0);
  const activeCount = salesHistory.filter(o => !o.isClosed).length;
  const closedCount = salesHistory.filter(o => o.isClosed).length;

  const getStatusColor = (status) => {
    if (status === 'Prêt') return 'var(--secondary)';
    if (status === 'En préparation') return 'var(--warning)';
    return 'var(--text-muted)';
  };

  const handleExportCsv = () => {
    const headers = ['Ticket', 'Date', 'Heure', 'Compte', 'Table', 'Articles', 'Total (FCFA)', 'Statut', 'Service'];
    const rows = filteredOrders.map(o => [
      o.id || '',
      o.date || '',
      o.time || '',
      o.soldBy || 'Inconnu',
      o.table || '',
      `"${String(o.items || '').replace(/"/g, '""')}"`,
      o.total || 0,
      o.status || '',
      o.isClosed ? 'Clôturée' : 'En cours',
    ]);
    const csv = [headers.join(';'), ...rows.map(r => r.join(';'))].join('\n');
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `historique-ventes-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }} className="animate-fade-in">
      {/* Summary Header */}
      <div className="dashboard-banner">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.3rem' }}>
            <History size={22} color="#ea580c" />
            <h2
              style={{
                fontSize: '1.55rem',
                fontWeight: 800,
                background: 'linear-gradient(90deg, #0f172a 0%, #c2410c 60%, #f97316 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Historique Complet des Ventes
            </h2>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Toutes les ventes conservées en permanence ({salesHistory.length} au total : {activeCount} en cours, {closedCount} archivée{closedCount > 1 ? 's' : ''})
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          <div
            style={{
              padding: '0.55rem 1rem',
              borderRadius: '0.6rem',
              background: '#ffffff',
              border: '1px solid var(--border-light)',
              fontSize: '0.9rem',
              fontWeight: 700,
            }}
          >
            Total filtré : <span style={{ color: 'var(--primary)' }}>{filteredTotal.toLocaleString('fr-FR')} FCFA</span>
          </div>
          {filteredOrders.length > 0 && (
            <button
              type="button"
              onClick={handleExportCsv}
              className="btn"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                background: '#0f172a',
                color: '#ffffff',
                padding: '0.6rem 1rem',
              }}
            >
              <Download size={16} />
              Exporter CSV
            </button>
          )}
        </div>
      </div>

      {/* Filters & Table */}
      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
          {/* Search + Dropdowns */}
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', background: 'var(--bg-input)', borderRadius: 'var(--radius-md)', padding: '0.45rem 0.85rem', flex: '1 1 240px', maxWidth: '340px', border: '1px solid var(--border-light)' }}>
              <Search size={16} style={{ color: 'var(--text-muted)', marginRight: '0.5rem', flexShrink: 0 }} />
              <input
                type="text"
                placeholder="Rechercher ticket, boisson, table, compte..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ background: 'transparent', border: 'none', color: 'var(--text-main)', outline: 'none', width: '100%', fontSize: '0.88rem' }}
              />
            </div>

            <select
              value={filterSeller}
              onChange={(e) => setFilterSeller(e.target.value)}
              style={{ padding: '0.5rem 0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)', background: 'var(--bg-input)', color: 'var(--text-main)', fontSize: '0.85rem', fontWeight: 600 }}
              title="Filtrer par compte vendeur"
            >
              {sellers.map((s) => (
                <option key={s} value={s}>
                  {s === 'Tous' ? 'Tous les comptes' : `Compte : ${s}`}
                </option>
              ))}
            </select>

            <select
              value={filterDate}
              onChange={(e) => setFilterDate(e.target.value)}
              style={{ padding: '0.5rem 0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)', background: 'var(--bg-input)', color: 'var(--text-main)', fontSize: '0.85rem', fontWeight: 600 }}
              title="Filtrer par date"
            >
              {dates.map((d) => (
                <option key={d} value={d}>
                  {d === 'Toutes' ? 'Toutes les dates' : `Date : ${d}`}
                </option>
              ))}
            </select>

            <select
              value={filterService}
              onChange={(e) => setFilterService(e.target.value)}
              style={{ padding: '0.5rem 0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)', background: 'var(--bg-input)', color: 'var(--text-main)', fontSize: '0.85rem', fontWeight: 600 }}
              title="Filtrer par période de service"
            >
              <option value="Toutes">Tous les services</option>
              <option value="En cours">Service en cours</option>
              <option value="Clôturées">Services clôturés</option>
            </select>
          </div>

          {/* Status chips */}
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {['Toutes', 'En attente', 'En préparation', 'Prêt'].map((status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className="btn"
                style={{
                  background: filterStatus === status ? 'var(--primary)' : 'var(--bg-surface-hover)',
                  color: filterStatus === status ? '#fff' : 'var(--text-main)',
                  fontSize: '0.85rem',
                  padding: '0.4rem 0.8rem',
                  border: '1px solid var(--border-light)',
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
                <th style={{ padding: '1rem 0.5rem' }}>Statut / Service</th>
                <th style={{ padding: '1rem 0.5rem', textAlign: 'right' }}>Reçu</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan="7" style={{ padding: '2.5rem 0', textAlign: 'center', color: 'var(--text-muted)' }}>
                    Aucune vente trouvée pour ces critères.
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order, idx) => (
                  <tr key={order.dbId || `${order.id}-${idx}`} style={{ borderBottom: '1px solid var(--border-light)' }}>
                    <td style={{ padding: '1rem 0.5rem', fontWeight: 600 }}>
                      {order.id}
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 400 }}>
                        {order.date || "Aujourd'hui"} à {order.time}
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
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', alignItems: 'flex-start' }}>
                        <span
                          style={{
                            background: 'var(--bg-surface-hover)',
                            color: getStatusColor(order.status),
                            padding: '0.25rem 0.7rem',
                            borderRadius: 'var(--radius-full)',
                            fontSize: '0.78rem',
                            fontWeight: 600,
                            cursor: 'pointer',
                          }}
                          onClick={() =>
                            updateOrderStatus(
                              order.id,
                              order.status === 'En attente'
                                ? 'En préparation'
                                : order.status === 'En préparation'
                                  ? 'Prêt'
                                  : 'En attente',
                              order.dbId
                            )
                          }
                          title="Cliquer pour changer le statut"
                        >
                          {order.status}
                        </span>
                        <span
                          style={{
                            fontSize: '0.7rem',
                            fontWeight: 700,
                            color: order.isClosed ? '#64748b' : '#059669',
                            background: order.isClosed ? '#f1f5f9' : 'rgba(16, 185, 129, 0.12)',
                            padding: '0.1rem 0.45rem',
                            borderRadius: '4px',
                          }}
                        >
                          {order.isClosed ? `Clôturée${order.closedAt ? ` (${order.closedAt})` : ''}` : 'Service en cours'}
                        </span>
                      </div>
                    </td>
                    <td style={{ padding: '1rem 0.5rem', textAlign: 'right' }}>
                      <div style={{ display: 'inline-flex', gap: '0.5rem', alignItems: 'center' }}>
                        {order.status !== 'Prêt' && (
                          <button
                            className="btn"
                            style={{ padding: '0.4rem 0.6rem', background: 'var(--primary)', color: '#fff' }}
                            onClick={() => updateOrderStatus(order.id, 'Prêt', order.dbId)}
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
      </div>

      {/* Modal de Reçu */}
      {selectedReceipt && (
        <ReceiptModal order={selectedReceipt} onClose={() => setSelectedReceipt(null)} />
      )}
    </div>
  );
}
