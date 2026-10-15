import React, { useState } from 'react';
import { Plus, Trash2, UtensilsCrossed, Beer, Salad, X } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const CATEGORIES = ['Plats', 'Boissons', 'Accompagnements'];

const categoryIcon = (cat) => {
  if (cat === 'Boissons') return <Beer size={16} />;
  if (cat === 'Accompagnements') return <Salad size={16} />;
  return <UtensilsCrossed size={16} />;
};

const categoryColor = (cat) => {
  if (cat === 'Boissons') return { bg: 'rgba(59,130,246,0.12)', color: '#3b82f6' };
  if (cat === 'Accompagnements') return { bg: 'rgba(16,185,129,0.12)', color: '#10b981' };
  return { bg: 'rgba(245,158,11,0.12)', color: '#f59e0b' };
};

export default function Menu() {
  const { menuItems, addMenuItem, deleteMenuItem } = useAppContext();
  const [showModal, setShowModal] = useState(false);
  const [filter, setFilter] = useState('Tous');
  const [form, setForm] = useState({ name: '', price: '', category: 'Plats' });
  const [error, setError] = useState('');

  const filtered = filter === 'Tous' ? menuItems : menuItems.filter(m => m.category === filter);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.price) {
      setError('Veuillez remplir tous les champs');
      return;
    }
    if (isNaN(Number(form.price)) || Number(form.price) <= 0) {
      setError('Le prix doit être un nombre positif');
      return;
    }
    addMenuItem({ name: form.name.trim(), price: Number(form.price), category: form.category });
    setForm({ name: '', price: '', category: 'Plats' });
    setError('');
    setShowModal(false);
  };

  return (
    <div className="animate-fade-in" style={{ padding: '1rem' }}>

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 'bold' }}>Gestion du Menu</h2>
          <p style={{ color: 'var(--text-secondary)' }}>{menuItems.length} articles au total</p>
        </div>
        <button
          className="btn-primary"
          onClick={() => setShowModal(true)}
          style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1.5rem' }}
        >
          <Plus size={20} />
          Ajouter un article
        </button>
      </div>

      {/* Filtres */}
      <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
        {['Tous', ...CATEGORIES].map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            style={{
              padding: '0.5rem 1.25rem',
              borderRadius: '2rem',
              border: filter === cat ? '2px solid var(--primary-color)' : '2px solid transparent',
              background: filter === cat ? 'var(--primary-color)' : 'var(--bg-surface-hover)',
              color: filter === cat ? '#fff' : 'var(--text-main)',
              cursor: 'pointer',
              fontWeight: 'bold',
              transition: 'all 0.2s',
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Liste par catégorie */}
      {(filter === 'Tous' ? CATEGORIES : [filter]).map(cat => {
        const items = menuItems.filter(m => m.category === cat);
        if (items.length === 0 && filter === 'Tous') return null;
        const col = categoryColor(cat);
        return (
          <div key={cat} className="glass-panel" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
              <span style={{ background: col.bg, color: col.color, padding: '0.5rem', borderRadius: '0.5rem', display: 'flex' }}>
                {categoryIcon(cat)}
              </span>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>{cat}</h3>
              <span style={{ background: col.bg, color: col.color, borderRadius: '1rem', padding: '0.1rem 0.6rem', fontSize: '0.85rem' }}>
                {items.length}
              </span>
            </div>

            {items.length === 0 ? (
              <p style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '1rem' }}>
                Aucun article — cliquez sur <strong>Ajouter</strong> pour en créer un.
              </p>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '0.75rem' }}>
                {items.map(item => (
                  <div
                    key={item.id}
                    style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.9rem 1rem', borderRadius: '0.75rem', background: 'var(--bg-surface-hover)' }}
                  >
                    <div>
                      <p style={{ fontWeight: 600, marginBottom: '0.2rem' }}>{item.name}</p>
                      <p style={{ color: col.color, fontWeight: 700, fontSize: '0.95rem' }}>
                        {item.price.toLocaleString()} FCFA
                      </p>
                    </div>
                    <button
                      onClick={() => deleteMenuItem(item.id)}
                      style={{ background: 'rgba(239,68,68,0.12)', color: '#ef4444', border: 'none', borderRadius: '0.5rem', padding: '0.4rem', cursor: 'pointer', display: 'flex' }}
                      title="Supprimer"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}

      {/* Modal d'ajout */}
      {showModal && (
        <div
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000, padding: '1rem' }}
          onClick={(e) => { if (e.target === e.currentTarget) setShowModal(false); }}
        >
          <div className="glass-panel animate-fade-in" style={{ padding: '2rem', width: '100%', maxWidth: '440px' }}>
            {/* Titre modal */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 'bold' }}>Nouvel article</h3>
              <button onClick={() => setShowModal(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }}>
                <X size={24} />
              </button>
            </div>

            {error && (
              <div style={{ background: '#fee2e2', color: '#ef4444', padding: '0.75rem', borderRadius: '0.5rem', marginBottom: '1rem', fontSize: '0.9rem' }}>
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {/* Catégorie */}
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Catégorie</label>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  {CATEGORIES.map(cat => {
                    const col = categoryColor(cat);
                    return (
                      <button
                        type="button"
                        key={cat}
                        onClick={() => setForm(f => ({ ...f, category: cat }))}
                        style={{
                          flex: 1, padding: '0.6rem', borderRadius: '0.5rem', cursor: 'pointer',
                          border: form.category === cat ? `2px solid ${col.color}` : '2px solid transparent',
                          background: form.category === cat ? col.bg : 'var(--bg-surface-hover)',
                          color: form.category === cat ? col.color : 'var(--text-secondary)',
                          fontWeight: 'bold',
                          fontSize: '0.85rem',
                        }}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Nom */}
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Nom de l'article</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  placeholder="Ex: Poisson Braisé, Heineken 50cl..."
                  style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-light)', background: 'var(--bg-surface-hover)', color: 'var(--text-main)', boxSizing: 'border-box' }}
                  autoFocus
                />
              </div>

              {/* Prix */}
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Prix (FCFA)</label>
                <input
                  type="number"
                  value={form.price}
                  onChange={e => setForm(f => ({ ...f, price: e.target.value }))}
                  placeholder="Ex: 1500"
                  min="0"
                  style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-light)', background: 'var(--bg-surface-hover)', color: 'var(--text-main)', boxSizing: 'border-box' }}
                />
              </div>

              <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
                <button type="button" onClick={() => setShowModal(false)} style={{ flex: 1, padding: '0.85rem', borderRadius: '0.5rem', border: '1px solid var(--border-light)', background: 'transparent', cursor: 'pointer', color: 'var(--text-secondary)' }}>
                  Annuler
                </button>
                <button type="submit" className="btn-primary" style={{ flex: 1, padding: '0.85rem' }}>
                  Ajouter au menu
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
