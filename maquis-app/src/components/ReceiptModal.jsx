import React from 'react';
import { Printer, X } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export default function ReceiptModal({ order, onClose }) {
  const { maquisSettings } = useAppContext();
  if (!order) return null;
  const maquisName = maquisSettings?.name || 'Maquis';

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      className="receipt-modal-overlay"
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.7)',
        backdropFilter: 'blur(4px)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 2000,
        padding: '1rem',
      }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div style={{ maxWidth: '380px', width: '100%', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {/* Ticket Paper */}
        <div
          className="receipt-paper"
          style={{
            background: '#ffffff',
            color: '#111827',
            padding: '1.5rem',
            borderRadius: '0.75rem',
            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.5)',
            fontFamily: "'Courier New', Courier, monospace",
            fontSize: '0.9rem',
            lineHeight: 1.4,
          }}
        >
          {/* Header */}
          <div style={{ textAlign: 'center', borderBottom: '2px dashed #9ca3af', paddingBottom: '0.75rem', marginBottom: '0.75rem' }}>
            {maquisSettings?.logo && (
              <img
                src={maquisSettings.logo}
                alt={maquisName}
                style={{ width: '54px', height: '54px', objectFit: 'contain', marginBottom: '0.35rem', borderRadius: '0.35rem' }}
              />
            )}
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#111827', margin: 0, letterSpacing: '0.05em' }}>{maquisName.toUpperCase()}</h2>
            <p style={{ fontSize: '0.8rem', color: '#6b7280', margin: '0.2rem 0' }}>Ticket de Caisse & Reçu</p>
            <p style={{ fontSize: '0.75rem', color: '#6b7280' }}>
              Date : {order.date || new Date().toLocaleDateString('fr-FR')} — Heure : {order.time}
            </p>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem', fontWeight: 'bold', fontSize: '0.85rem' }}>
              <span>Ticket : {order.id}</span>
              <span>Table : {order.table || 'Comptoir'}</span>
            </div>
            {order.soldBy && (
              <p style={{ fontSize: '0.75rem', color: '#374151', marginTop: '0.25rem', fontWeight: 'bold' }}>
                Vendeur : {order.soldBy}
              </p>
            )}
          </div>

          {/* Items Table */}
          <div style={{ marginBottom: '0.75rem', borderBottom: '2px dashed #9ca3af', paddingBottom: '0.75rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '0.8rem', borderBottom: '1px solid #e5e7eb', paddingBottom: '0.25rem', marginBottom: '0.5rem' }}>
              <span style={{ flex: 2 }}>Article</span>
              <span style={{ width: '40px', textAlign: 'center' }}>Qté</span>
              <span style={{ flex: 1, textAlign: 'right' }}>Total</span>
            </div>
            {order.ticketDetails && order.ticketDetails.length > 0 ? (
              order.ticketDetails.map((item, idx) => (
                <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', margin: '0.25rem 0', fontSize: '0.85rem' }}>
                  <span style={{ flex: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.name}</span>
                  <span style={{ width: '40px', textAlign: 'center' }}>{item.qty}</span>
                  <span style={{ flex: 1, textAlign: 'right' }}>{(item.price * item.qty).toLocaleString()} F</span>
                </div>
              ))
            ) : (
              <div style={{ margin: '0.25rem 0', fontSize: '0.85rem' }}>
                {order.items}
              </div>
            )}
          </div>

          {/* Totals */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '1.15rem', fontWeight: 'bold', marginBottom: order.amountGiven ? '0.35rem' : '0.75rem' }}>
            <span>TOTAL :</span>
            <span style={{ color: '#ea580c' }}>{order.total?.toLocaleString()} FCFA</span>
          </div>
          {order.amountGiven > 0 && (
            <div style={{ fontSize: '0.85rem', marginBottom: '0.75rem', color: '#374151', display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Montant donné :</span>
                <span>{order.amountGiven.toLocaleString()} FCFA</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', color: '#059669' }}>
                <span>Monnaie rendue :</span>
                <span>{Math.max(0, order.changeDue ?? (order.amountGiven - order.total)).toLocaleString()} FCFA</span>
              </div>
            </div>
          )}

          <div style={{ fontSize: '0.8rem', color: '#6b7280', textAlign: 'center', borderTop: '1px dashed #d1d5db', paddingTop: '0.5rem' }}>
            <p>Règlement : Espèces / Mobile Money</p>
            <p style={{ marginTop: '0.5rem', fontWeight: 'bold' }}>*** MERCI DE VOTRE VISITE ! ***</p>
            <p>À bientôt chez {maquisName} !</p>
          </div>
        </div>

        {/* Action Buttons (hidden during printing) */}
        <div className="no-print" style={{ display: 'flex', gap: '0.75rem' }}>
          <button
            onClick={onClose}
            className="btn"
            style={{
              flex: 1,
              padding: '0.85rem',
              background: 'rgba(255, 255, 255, 0.1)',
              color: '#fff',
              border: '1px solid rgba(255, 255, 255, 0.2)',
            }}
          >
            Fermer
          </button>
          <button
            onClick={handlePrint}
            className="btn btn-primary"
            style={{
              flex: 1.5,
              padding: '0.85rem',
              background: '#10b981',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
            }}
          >
            <Printer size={18} />
            Imprimer le Reçu
          </button>
        </div>
      </div>
    </div>
  );
}
