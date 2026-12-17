import React, { useState } from 'react';
import { Plus, Trash2, Edit, Check, Beer, Sparkles, GlassWater, Wine, X } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const CATEGORIES = ['Bières', 'Sucreries & Softs', 'Eaux & Jus', 'Vins & Liqueurs'];

const categoryIcon = (cat) => {
  if (cat === 'Bières') return <Beer size={16} />;
  if (cat === 'Sucreries & Softs') return <Sparkles size={16} />;
  if (cat === 'Eaux & Jus') return <GlassWater size={16} />;
  return <Wine size={16} />;
};

const categoryColor = (cat) => {
  if (cat === 'Bières') return { bg: 'rgba(245,158,11,0.12)', color: '#f59e0b' };
  if (cat === 'Sucreries & Softs') return { bg: 'rgba(239,68,68,0.12)', color: '#ef4444' };
  if (cat === 'Eaux & Jus') return { bg: 'rgba(59,130,246,0.12)', color: '#3b82f6' };
  return { bg: 'rgba(168,85,247,0.12)', color: '#a855f7' };
};

export default function Menu() {
  const { menuItems, addMenuItem, deleteMenuItem, updateMenuItem } = useAppContext();
  const [showModal, setShowModal] = useState(false);
  const [filter, setFilter] = useState('Tous');
  const [form, setForm] = useState({ name: '', price: '', category: 'Bières' });
  const [error, setError] = useState('');
  // State for inline manual price editing
  const [editingId, setEditingId] = useState(null);
  const [editPrice, setEditPrice] = useState('');
  const [editError, setEditError] = useState('');
  const [savedNotice, setSavedNotice] = useState('');

  const startInlineEdit = (item) => {
    setEditingId(item.id);
    setEditPrice(String(item.price));
    setEditError('');
  };

  const cancelInlineEdit = () => {
    setEditingId(null);
    setEditPrice('');
    setEditError('');
  };

  const saveInlineEdit = async (item) => {
    const cleaned = String(editPrice).replace(/\s+/g, '');
    const priceNum = Number(cleaned);
    if (!cleaned || isNaN(priceNum) || priceNum <= 0) {
      setEditError('Entrez un prix valide (> 0)');
      return;
    }
    await updateMenuItem(item.id, { price: priceNum });
    setEditingId(null);
    setEditPrice('');
    setEditError('');
    setSavedNotice(`Prix de "${item.name}" mis à jour : ${priceNum.toLocaleString('fr-FR')} FCFA`);
    setTimeout(() => setSavedNotice(''), 3500);
  };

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
    setForm({ name: '', price: '', category: 'Bières' });
    setError('');
    setShowModal(false);
  };

  return (
    <div className="animate-fade-in" style={{ padding: '1rem' }}>

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 'bold' }}>Carte des Boissons & Bar</h2>
          <p style={{ color: 'var(--text-secondary)' }}>{menuItems.length} boissons enregistrées</p>
        </div>
        <button
          className="btn-primary"
          onClick={() => setShowModal(true)}
          style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1.5rem' }}
        >
          <Plus size={20} />
          Ajouter une boisson
        </button>
      </div>

      {/* Confirmation banner */}
      {savedNotice && (
        <div
          style={{
            marginBottom: '1.25rem',
            padding: '0.8rem 1rem',
            borderRadius: '0.65rem',
            background: 'rgba(16, 185, 129, 0.16)',
            border: '1px solid rgba(16, 185, 129, 0.4)',
            color: '#34d399',
            fontWeight: 600,
            fontSize: '0.9rem',
          }}
        >
          ✓ {savedNotice}
        </div>
      )}

      {/* Filtres */}
      <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
        {['Tous', ...CATEGORIES].map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            style={{
              padding: '0.5rem 1.25rem',
              borderRadius: '2rem',
              border: filter === cat ? '2px solid var(--primary)' : '2px solid transparent',
              background: filter === cat ? 'var(--primary)' : 'var(--bg-surface-hover)',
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
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))', gap: '0.75rem' }}>
                {items.map(item => {
                  const isEditing = editingId === item.id;
                  return (
                    <div
                      key={item.id}
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.6rem',
                        padding: '0.9rem 1rem',
                        borderRadius: '0.75rem',
                        background: 'var(--bg-surface-hover)',
                        border: isEditing ? '1px solid var(--primary)' : '1px solid transparent',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem' }}>
                        <div style={{ minWidth: 0, flex: 1 }}>
                          <p style={{ fontWeight: 600, marginBottom: '0.25rem' }}>{item.name}</p>
                          {!isEditing && (
                            <p
                              onClick={() => startInlineEdit(item)}
                              title="Cliquer pour saisir un nouveau prix"
                              style={{ color: col.color, fontWeight: 700, fontSize: '0.98rem', cursor: 'pointer', display: 'inline-block' }}
                            >
                              {item.price.toLocaleString('fr-FR')} FCFA
                            </p>
                          )}
                        </div>
                        {!isEditing && (
                          <div style={{ display: 'flex', gap: '0.4rem', flexShrink: 0 }}>
                            <button
                              onClick={() => startInlineEdit(item)}
                              style={{
                                background: 'rgba(59,130,246,0.16)',
                                color: '#60a5fa',
                                border: '1px solid rgba(59,130,246,0.35)',
                                borderRadius: '0.5rem',
                                padding: '0.4rem 0.65rem',
                                cursor: 'pointer',
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '0.35rem',
                                fontSize: '0.8rem',
                              }}
                              title="Modifier le prix manuellement"
                            >
                              <Edit size={14} />
                              Modifier
                            </button>
                            <button
                              onClick={() => deleteMenuItem(item.id)}
                              style={{ background: 'rgba(239,68,68,0.12)', color: '#ef4444', border: 'none', borderRadius: '0.5rem', padding: '0.4rem', cursor: 'pointer', display: 'flex' }}
                              title="Supprimer"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        )}
                      </div>

                      {isEditing && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                            <input
                              type="text"
                              inputMode="numeric"
                              value={editPrice}
                              onChange={e => {
                                const val = e.target.value.replace(/[^\d]/g, '');
                                setEditPrice(val);
                                if (editError) setEditError('');
                              }}
                              onFocus={e => e.target.select()}
                              onKeyDown={e => {
                                if (e.key === 'Enter') {
                                  e.preventDefault();
                                  saveInlineEdit(item);
                                } else if (e.key === 'Escape') {
                                  cancelInlineEdit();
                                }
                              }}
                              placeholder="Prix en FCFA"
                              autoFocus
                              style={{
                                flex: 1,
                                minWidth: 0,
                                padding: '0.45rem 0.65rem',
                                borderRadius: '0.5rem',
                                border: '1px solid var(--primary)',
                                background: 'rgba(15, 23, 42, 0.8)',
                                color: '#fff',
                                fontWeight: 700,
                                fontSize: '0.95rem',
                              }}
                            />
                            <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem', fontWeight: 600 }}>FCFA</span>
                            <button
                              type="button"
                              onClick={() => saveInlineEdit(item)}
                              style={{
                                background: '#10b981',
                                color: '#fff',
                                borderRadius: '0.5rem',
                                padding: '0.45rem 0.65rem',
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '0.25rem',
                                fontSize: '0.8rem',
                              }}
                              title="Valider le prix"
                            >
                              <Check size={15} />
                              Valider
                            </button>
                            <button
                              type="button"
                              onClick={cancelInlineEdit}
                              style={{
                                background: 'rgba(255,255,255,0.08)',
                                color: 'var(--text-muted)',
                                borderRadius: '0.5rem',
                                padding: '0.45rem',
                                display: 'inline-flex',
                                alignItems: 'center',
                              }}
                              title="Annuler"
                            >
                              <X size={15} />
                            </button>
                          </div>
                          {editError && (
                            <span style={{ color: '#f87171', fontSize: '0.78rem', fontWeight: 600 }}>
                              {editError}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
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
              <h3 style={{ fontSize: '1.3rem', fontWeight: 'bold' }}>Nouvelle boisson</h3>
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
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Nom de la boisson</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  placeholder="Ex: Guinness 33cl, Vin Rouge, Bissap..."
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
