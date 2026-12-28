import { useState } from 'react';
import { Calculator, RotateCcw, Banknote, CheckCircle2, AlertCircle } from 'lucide-react';

const QUICK_BILLS = [500, 1000, 2000, 5000, 10000];
const FCFA_DENOMINATIONS = [10000, 5000, 2000, 1000, 500, 250, 200, 100, 50, 25, 10, 5, 1];

function getChangeBreakdown(amount) {
  let remaining = Math.floor(amount);
  const breakdown = [];
  for (const denom of FCFA_DENOMINATIONS) {
    if (remaining >= denom) {
      const count = Math.floor(remaining / denom);
      breakdown.push({ denom, count });
      remaining -= count * denom;
    }
  }
  return breakdown;
}

export default function ChangeCalculator() {
  const [purchasesInput, setPurchasesInput] = useState('');
  const [givenInput, setGivenInput] = useState('');

  const purchases = Number(purchasesInput) || 0;
  const given = Number(givenInput) || 0;
  const hasValues = purchasesInput !== '' || givenInput !== '';
  const difference = given - purchases;
  const isEnough = given >= purchases;
  const breakdown = isEnough && difference > 0 ? getChangeBreakdown(difference) : [];

  const handleReset = () => {
    setPurchasesInput('');
    setGivenInput('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem', maxWidth: '900px' }} className="animate-fade-in">
      {/* Header */}
      <div className="dashboard-banner">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.35rem' }}>
            <Calculator size={24} color="#ea580c" />
            <h2
              style={{
                fontSize: '1.65rem',
                fontWeight: 800,
                background: 'linear-gradient(90deg, #0f172a 0%, #c2410c 60%, #f97316 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Calcul de la Monnaie
            </h2>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            Entrez le montant donné par le client et le total des achats pour obtenir immédiatement la monnaie à rendre.
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="btn"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            background: '#ffffff',
            color: 'var(--text-main)',
            border: '1px solid var(--border-light)',
            padding: '0.65rem 1.15rem',
          }}
        >
          <RotateCcw size={16} />
          Effacer
        </button>
      </div>

      {/* Inputs grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
        {/* Montant donné */}
        <div
          className="glass-panel"
          style={{
            padding: '1.5rem',
            borderTop: '4px solid #10b981',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
          }}
        >
          <label style={{ fontSize: '0.95rem', fontWeight: 700, color: '#059669', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Banknote size={18} />
            Montant donné par le client (FCFA)
          </label>
          <input
            type="text"
            inputMode="numeric"
            value={givenInput}
            onChange={(e) => setGivenInput(e.target.value.replace(/[^\d]/g, ''))}
            placeholder="Ex : 10000"
            autoFocus
            style={{
              width: '100%',
              padding: '0.9rem 1rem',
              borderRadius: '0.65rem',
              border: '1px solid rgba(16, 185, 129, 0.45)',
              background: 'var(--bg-input)',
              color: 'var(--text-main)',
              fontSize: '1.5rem',
              fontWeight: 800,
            }}
          />
          <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
            {QUICK_BILLS.map((bill) => (
              <button
                key={bill}
                type="button"
                onClick={() => setGivenInput(String(given + bill))}
                style={{
                  padding: '0.4rem 0.7rem',
                  borderRadius: '0.5rem',
                  background: 'rgba(16, 185, 129, 0.12)',
                  border: '1px solid rgba(16, 185, 129, 0.3)',
                  color: '#047857',
                  fontSize: '0.82rem',
                }}
              >
                +{bill.toLocaleString('fr-FR')} F
              </button>
            ))}
            {purchases > 0 && (
              <button
                type="button"
                onClick={() => setGivenInput(String(purchases))}
                style={{
                  padding: '0.4rem 0.7rem',
                  borderRadius: '0.5rem',
                  background: 'rgba(14, 165, 233, 0.12)',
                  border: '1px solid rgba(14, 165, 233, 0.35)',
                  color: '#0369a1',
                  fontSize: '0.82rem',
                }}
              >
                Exact
              </button>
            )}
          </div>
        </div>

        {/* Total des achats */}
        <div
          className="glass-panel"
          style={{
            padding: '1.5rem',
            borderTop: '4px solid #f97316',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
          }}
        >
          <label style={{ fontSize: '0.95rem', fontWeight: 700, color: '#ea580c' }}>
            Total des achats (FCFA)
          </label>
          <input
            type="text"
            inputMode="numeric"
            value={purchasesInput}
            onChange={(e) => setPurchasesInput(e.target.value.replace(/[^\d]/g, ''))}
            placeholder="Ex : 3500"
            style={{
              width: '100%',
              padding: '0.9rem 1rem',
              borderRadius: '0.65rem',
              border: '1px solid rgba(249, 115, 22, 0.45)',
              background: 'var(--bg-input)',
              color: 'var(--text-main)',
              fontSize: '1.5rem',
              fontWeight: 800,
            }}
          />
          <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
            {QUICK_BILLS.map((bill) => (
              <button
                key={bill}
                type="button"
                onClick={() => setPurchasesInput(String(purchases + bill))}
                style={{
                  padding: '0.4rem 0.7rem',
                  borderRadius: '0.5rem',
                  background: 'rgba(249, 115, 22, 0.12)',
                  border: '1px solid rgba(249, 115, 22, 0.3)',
                  color: '#c2410c',
                  fontSize: '0.82rem',
                }}
              >
                +{bill.toLocaleString('fr-FR')} F
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Résultat */}
      <div
        className="glass-panel"
        style={{
          padding: '1.75rem',
          background: !hasValues
            ? '#ffffff'
            : isEnough
              ? 'linear-gradient(135deg, rgba(16, 185, 129, 0.12) 0%, #ffffff 100%)'
              : 'linear-gradient(135deg, rgba(239, 68, 68, 0.12) 0%, #ffffff 100%)',
          border: !hasValues
            ? '1px solid var(--border-light)'
            : isEnough
              ? '1px solid rgba(16, 185, 129, 0.45)'
              : '1px solid rgba(239, 68, 68, 0.45)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem', color: isEnough ? '#059669' : '#dc2626', fontWeight: 700 }}>
              {isEnough ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
              <span>
                {!hasValues
                  ? 'Reste (Monnaie à rendre)'
                  : isEnough
                    ? 'Reste — Monnaie à rendre au client'
                    : 'Montant insuffisant — Il manque'}
              </span>
            </div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              {given.toLocaleString('fr-FR')} FCFA (donné) − {purchases.toLocaleString('fr-FR')} FCFA (achats)
            </div>
          </div>

          <div
            style={{
              fontSize: '2.5rem',
              fontWeight: 800,
              color: !hasValues ? 'var(--text-secondary)' : isEnough ? '#059669' : '#dc2626',
            }}
          >
            {Math.abs(difference).toLocaleString('fr-FR')} FCFA
          </div>
        </div>

        {breakdown.length > 0 && (
          <div style={{ marginTop: '1.25rem', paddingTop: '1rem', borderTop: '1px solid var(--border-light)' }}>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.6rem', fontWeight: 600 }}>
              Détail des billets / pièces à rendre :
            </p>
            <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
              {breakdown.map(({ denom, count }) => (
                <span
                  key={denom}
                  style={{
                    padding: '0.35rem 0.75rem',
                    borderRadius: '9999px',
                    background: 'rgba(16, 185, 129, 0.14)',
                    border: '1px solid rgba(16, 185, 129, 0.35)',
                    color: '#047857',
                    fontSize: '0.85rem',
                    fontWeight: 700,
                  }}
                >
                  {count} × {denom.toLocaleString('fr-FR')} F
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
