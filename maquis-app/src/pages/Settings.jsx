import { useState, useEffect } from 'react';
import { Store, Upload, Trash2, Check, Image as ImageIcon } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

function resizeLogoFile(file, maxSize = 240) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const ratio = Math.min(maxSize / img.width, maxSize / img.height, 1);
        const width = Math.max(1, Math.round(img.width * ratio));
        const height = Math.max(1, Math.round(img.height * ratio));
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/png'));
      };
      img.onerror = () => reject(new Error('Image invalide'));
      img.src = reader.result;
    };
    reader.onerror = () => reject(new Error('Lecture impossible'));
    reader.readAsDataURL(file);
  });
}

export default function Settings() {
  const { maquisSettings, updateMaquisSettings } = useAppContext();
  const [name, setName] = useState(maquisSettings.name || 'Maquis');
  const [logo, setLogo] = useState(maquisSettings.logo || '');
  const [statusMessage, setStatusMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    setName(maquisSettings.name || 'Maquis');
    setLogo(maquisSettings.logo || '');
  }, [maquisSettings]);

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMessage('');
    try {
      const dataUrl = await resizeLogoFile(file);
      setLogo(dataUrl);
    } catch {
      setErrorMessage("Impossible de charger cette image. Choisissez un fichier PNG, JPG ou WEBP.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    if (!name.trim()) {
      setErrorMessage('Veuillez saisir le nom du maquis.');
      return;
    }
    await updateMaquisSettings({ name: name.trim(), logo });
    setStatusMessage('Identité du maquis enregistrée avec succès !');
    setTimeout(() => setStatusMessage(''), 3500);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem', maxWidth: '900px' }} className="animate-fade-in">
      {/* Header */}
      <div className="dashboard-banner">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.35rem' }}>
            <Store size={24} color="#fb923c" />
            <h2
              style={{
                fontSize: '1.65rem',
                fontWeight: 800,
                background: 'linear-gradient(90deg, #0f172a 0%, #c2410c 60%, #f97316 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Mon Maquis — Nom & Logo
            </h2>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            Personnalisez le nom et le logo affichés dans la barre latérale, la page de connexion et les reçus imprimés.
          </p>
        </div>
      </div>

      {statusMessage && (
        <div
          style={{
            padding: '0.85rem 1rem',
            borderRadius: '0.65rem',
            background: 'rgba(16, 185, 129, 0.16)',
            border: '1px solid rgba(16, 185, 129, 0.4)',
            color: '#34d399',
            fontWeight: 600,
          }}
        >
          ✓ {statusMessage}
        </div>
      )}

      {errorMessage && (
        <div
          style={{
            padding: '0.85rem 1rem',
            borderRadius: '0.65rem',
            background: 'rgba(239, 68, 68, 0.16)',
            border: '1px solid rgba(239, 68, 68, 0.4)',
            color: '#f87171',
            fontWeight: 600,
          }}
        >
          {errorMessage}
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '1.5rem' }}>
        {/* Formulaire */}
        <form onSubmit={handleSubmit} className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, color: 'var(--text-main)' }}>
              Nom du Maquis
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex : Maquis Chez Tantie, Le Palmier..."
              style={{
                width: '100%',
                padding: '0.8rem 1rem',
                borderRadius: '0.55rem',
                border: '1px solid rgba(249, 115, 22, 0.45)',
                background: 'var(--bg-input)',
                color: 'var(--text-main)',
                fontSize: '1.05rem',
                fontWeight: 600,
              }}
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, color: 'var(--text-main)' }}>
              Logo du Maquis
            </label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
              <label
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.7rem 1rem',
                  borderRadius: '0.55rem',
                  background: 'rgba(14, 165, 233, 0.12)',
                  border: '1px solid rgba(14, 165, 233, 0.35)',
                  color: '#0369a1',
                  cursor: 'pointer',
                  fontWeight: 700,
                  fontSize: '0.9rem',
                }}
              >
                <Upload size={16} />
                Choisir une image
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  style={{ display: 'none' }}
                />
              </label>

              {logo && (
                <button
                  type="button"
                  onClick={() => setLogo('')}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    padding: '0.7rem 0.9rem',
                    borderRadius: '0.55rem',
                    background: 'rgba(239, 68, 68, 0.12)',
                    border: '1px solid rgba(239, 68, 68, 0.3)',
                    color: '#dc2626',
                    fontSize: '0.85rem',
                  }}
                >
                  <Trash2 size={15} />
                  Supprimer le logo
                </button>
              )}
            </div>
            <p style={{ marginTop: '0.45rem', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              Format PNG, JPG ou WEBP — redimensionné automatiquement pour un affichage rapide.
            </p>
          </div>

          <button
            type="submit"
            className="btn-primary"
            style={{ padding: '0.85rem 1.25rem', fontSize: '1rem', gap: '0.5rem', marginTop: '0.25rem' }}
          >
            <Check size={18} />
            Enregistrer le nom et le logo
          </button>
        </form>

        {/* Aperçu en direct */}
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <h3 style={{ fontSize: '1.05rem', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <ImageIcon size={18} color="#059669" />
            Aperçu en direct
          </h3>

          {/* Aperçu Sidebar */}
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.45rem' }}>
              Dans le menu latéral :
            </span>
            <div
              style={{
                padding: '0.9rem 1rem',
                borderRadius: '0.65rem',
                background: 'var(--bg-input)',
                border: '1px solid var(--border-light)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
              }}
            >
              {logo ? (
                <img
                  src={logo}
                  alt={name || 'Maquis'}
                  style={{ width: '40px', height: '40px', borderRadius: '0.5rem', objectFit: 'cover', border: '1px solid rgba(249, 115, 22, 0.4)' }}
                />
              ) : (
                <span style={{ fontSize: '1.75rem' }}>🍻</span>
              )}
              <span style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--primary)' }}>
                {name.trim() || 'Maquis'}
              </span>
            </div>
          </div>

          {/* Aperçu Ticket */}
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.45rem' }}>
              En haut du ticket imprimé :
            </span>
            <div
              style={{
                padding: '1rem',
                borderRadius: '0.65rem',
                background: '#ffffff',
                color: '#111827',
                textAlign: 'center',
                fontFamily: "'Courier New', Courier, monospace",
              }}
            >
              {logo && (
                <img
                  src={logo}
                  alt={name || 'Maquis'}
                  style={{ width: '48px', height: '48px', objectFit: 'contain', marginBottom: '0.35rem', borderRadius: '0.35rem' }}
                />
              )}
              <div style={{ fontSize: '1.2rem', fontWeight: 800, letterSpacing: '0.05em' }}>
                {(name.trim() || 'Maquis').toUpperCase()}
              </div>
              <div style={{ fontSize: '0.75rem', color: '#6b7280' }}>Ticket de Caisse & Reçu</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
