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
            <Calculator size={24} color="#fb923c" />
            <h2
              style={{
                fontSize: '1.65rem',
                fontWeight: 800,
                background: 'linear-gradient(90deg, #ffffff 0%, #fed7aa 55%, #fb923c 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Calcul de la Monnaie
            </h2>
          </div>
          <p style={{ color: '#cbd5e1', fontSize: '0.95rem' }}>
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
            background: 'rgba(255, 255, 255, 0.08)',
            color: '#f8fafc',
            border: '1px solid rgba(255, 255, 255, 0.16)',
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
            borderTop: '4px solid #34d399',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
          }}
        >
          <label style={{ fontSize: '0.95rem', fontWeight: 700, color: '#34d399', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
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
              border: '1px solid rgba(52, 211, 153, 0.4)',
              background: 'rgba(15, 23, 42, 0.75)',
              color: '#ffffff',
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
                  background: 'rgba(16, 185, 129, 0.14)',
                  border: '1px solid rgba(16, 185, 129, 0.3)',
                  color: '#6ee7b7',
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
                  background: 'rgba(56, 189, 248, 0.16)',
                  border: '1px solid rgba(56, 189, 248, 0.35)',
                  color: '#7dd3fc',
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
            borderTop: '4px solid #fb923c',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
          }}
        >
          <label style={{ fontSize: '0.95rem', fontWeight: 700, color: '#fb923c' }}>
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
              border: '1px solid rgba(249, 115, 22, 0.4)',
              background: 'rgba(15, 23, 42, 0.75)',
              color: '#ffffff',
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
                  background: 'rgba(249, 115, 22, 0.14)',
                  border: '1px solid rgba(249, 115, 22, 0.3)',
                  color: '#fdba74',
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
            ? 'rgba(30, 41, 59, 0.75)'
            : isEnough
              ? 'linear-gradient(135deg, rgba(16, 185, 129, 0.22) 0%, rgba(15, 23, 42, 0.88) 100%)'
              : 'linear-gradient(135deg, rgba(239, 68, 68, 0.22) 0%, rgba(15, 23, 42, 0.88) 100%)',
          border: !hasValues
            ? '1px solid var(--border-light)'
            : isEnough
              ? '1px solid rgba(52, 211, 153, 0.45)'
              : '1px solid rgba(248, 113, 113, 0.45)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem', color: isEnough ? '#34d399' : '#fca5a5', fontWeight: 700 }}>
              {isEnough ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
              <span>
                {!hasValues
                  ? 'Reste (Monnaie à rendre)'
                  : isEnough
                    ? 'Reste — Monnaie à rendre au client'
                    : 'Montant insuffisant — Il manque'}
              </span>
            </div>
            <div style={{ color: '#94a3b8', fontSize: '0.9rem' }}>
              {given.toLocaleString('fr-FR')} FCFA (donné) − {purchases.toLocaleString('fr-FR')} FCFA (achats)
            </div>
          </div>

          <div
            style={{
              fontSize: '2.5rem',
              fontWeight: 800,
              color: !hasValues ? '#cbd5e1' : isEnough ? '#34d399' : '#f87171',
            }}
          >
            {Math.abs(difference).toLocaleString('fr-FR')} FCFA
          </div>
        </div>

        {breakdown.length > 0 && (
          <div style={{ marginTop: '1.25rem', paddingTop: '1rem', borderTop: '1px solid rgba(255, 255, 255, 0.1)' }}>
            <p style={{ fontSize: '0.85rem', color: '#cbd5e1', marginBottom: '0.6rem', fontWeight: 600 }}>
              Détail des billets / pièces à rendre :
            </p>
            <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
              {breakdown.map(({ denom, count }) => (
                <span
                  key={denom}
                  style={{
                    padding: '0.35rem 0.75rem',
                    borderRadius: '9999px',
                    background: 'rgba(16, 185, 129, 0.18)',
                    border: '1px solid rgba(52, 211, 153, 0.35)',
                    color: '#a7f3d0',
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
