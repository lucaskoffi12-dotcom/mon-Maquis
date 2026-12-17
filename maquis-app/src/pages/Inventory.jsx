import { useState } from 'react';
import { AlertCircle, ArrowDown, Plus, Minus, PackagePlus, X, Search, Trash2 } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export default function Inventory() {
  const { inventory, updateStockQty, restockItem, addStockItem, deleteStockItem } = useAppContext();
  
  // Modals state
  const [showRestockModal, setShowRestockModal] = useState(false);
  const [showNewItemModal, setShowNewItemModal] = useState(false);
  const [selectedItemForRestock, setSelectedItemForRestock] = useState(null);
  const [restockQty, setRestockQty] = useState('');
  const [searchFilter, setSearchFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('Tous');

  // Form state for new item
  const [newItemForm, setNewItemForm] = useState({
    name: '',
    category: 'Bières',
    current: '',
    min: '',
    unit: 'btl'
  });

  const getStatusBadge = (current, min) => {
    if (current === 0) {
      return (
        <span style={{ color: 'var(--danger)', display: 'inline-flex', alignItems: 'center', gap: '0.25rem', fontWeight: 600, background: 'rgba(239, 68, 68, 0.1)', padding: '0.2rem 0.6rem', borderRadius: '1rem', fontSize: '0.85rem' }}>
          <AlertCircle size={14}/> Rupture
        </span>
      );
    }
    if (current <= min) {
      return (
        <span style={{ color: 'var(--warning)', display: 'inline-flex', alignItems: 'center', gap: '0.25rem', fontWeight: 600, background: 'rgba(245, 158, 11, 0.1)', padding: '0.2rem 0.6rem', borderRadius: '1rem', fontSize: '0.85rem' }}>
          <ArrowDown size={14}/> Stock bas
        </span>
      );
    }
    return (
      <span style={{ color: 'var(--secondary)', fontWeight: 600, background: 'rgba(16, 185, 129, 0.1)', padding: '0.2rem 0.6rem', borderRadius: '1rem', fontSize: '0.85rem' }}>
        En stock
      </span>
    );
  };

  const criticalCount = inventory.filter(i => i.current === 0).length;
  const lowCount = inventory.filter(i => i.current > 0 && i.current <= i.min).length;

  const categories = ['Tous', ...Array.from(new Set(inventory.map(i => i.category)))];

  const filteredInventory = inventory.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchFilter.toLowerCase());
    const matchesCat = categoryFilter === 'Tous' || item.category === categoryFilter;
    return matchesSearch && matchesCat;
  });

  const handleOpenRestock = (item = null) => {
    setSelectedItemForRestock(item || inventory[0]);
    setRestockQty('');
    setShowRestockModal(true);
  };

  const handleConfirmRestock = (e) => {
    e.preventDefault();
    const qty = Number(restockQty);
    if (!selectedItemForRestock || isNaN(qty) || qty <= 0) {
      alert("Veuillez saisir une quantité valide.");
      return;
    }
    restockItem(selectedItemForRestock.id, qty);
    setShowRestockModal(false);
  };

  const handleAddNewItem = (e) => {
    e.preventDefault();
    if (!newItemForm.name.trim()) {
      alert("Veuillez renseigner le nom de la boisson.");
      return;
    }
    addStockItem({
      name: newItemForm.name.trim(),
      category: newItemForm.category,
      current: Number(newItemForm.current) || 0,
      min: Number(newItemForm.min) || 0,
      unit: newItemForm.unit
    });
    setNewItemForm({ name: '', category: 'Bières', current: '', min: '', unit: 'btl' });
    setShowNewItemModal(false);
  };

  return (
    <div className="glass-panel" style={{ padding: '1.5rem' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 'bold' }}>Gestion des Stocks & Arrivages</h2>
          <p style={{ color: 'var(--text-muted)' }}>Contrôle des casiers, bouteilles et alertes réapprovisionnement</p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <button 
            className="btn btn-primary" 
            onClick={() => handleOpenRestock()} 
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.65rem 1.25rem' }}
          >
            <PackagePlus size={18} />
            + Enregistrer un Arrivage
          </button>
          <button 
            className="btn" 
            onClick={() => setShowNewItemModal(true)} 
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'var(--bg-surface-hover)', border: '1px solid var(--border-light)' }}
          >
            <Plus size={18} />
            Nouvelle Boisson
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        <div className="glass-panel" style={{ padding: '1rem', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid var(--danger)' }}>
          <div style={{ color: 'var(--danger)', fontWeight: 'bold' }}>Ruptures de stock</div>
          <div style={{ fontSize: '1.75rem', fontWeight: 'bold', marginTop: '0.25rem' }}>{criticalCount}</div>
        </div>
        <div className="glass-panel" style={{ padding: '1rem', background: 'rgba(245, 158, 11, 0.1)', border: '1px solid var(--warning)' }}>
          <div style={{ color: 'var(--warning)', fontWeight: 'bold' }}>Stock bas (À commander)</div>
          <div style={{ fontSize: '1.75rem', fontWeight: 'bold', marginTop: '0.25rem' }}>{lowCount}</div>
        </div>
        <div className="glass-panel" style={{ padding: '1rem' }}>
          <div style={{ color: 'var(--text-muted)', fontWeight: 'bold' }}>Total Références</div>
          <div style={{ fontSize: '1.75rem', fontWeight: 'bold', marginTop: '0.25rem' }}>{inventory.length}</div>
        </div>
      </div>

      {/* Search & Category Filter */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', background: 'var(--bg-surface-hover)', borderRadius: 'var(--radius-md)', padding: '0.5rem 1rem', width: '300px', border: '1px solid var(--border-light)' }}>
          <Search size={18} style={{ color: 'var(--text-muted)', marginRight: '0.5rem' }} />
          <input
            type="text"
            placeholder="Rechercher une boisson..."
            value={searchFilter}
            onChange={(e) => setSearchFilter(e.target.value)}
            style={{ background: 'transparent', border: 'none', color: '#fff', outline: 'none', width: '100%' }}
          />
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className="btn"
              style={{
                background: categoryFilter === cat ? 'var(--primary)' : 'var(--bg-surface-hover)',
                color: '#fff',
                fontSize: '0.8rem',
                padding: '0.4rem 0.8rem'
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-light)', color: 'var(--text-muted)' }}>
              <th style={{ padding: '1rem 0.5rem' }}>Boisson</th>
              <th style={{ padding: '1rem 0.5rem' }}>Catégorie</th>
              <th style={{ padding: '1rem 0.5rem' }}>Quantité Réelle</th>
              <th style={{ padding: '1rem 0.5rem' }}>Alerte Min.</th>
              <th style={{ padding: '1rem 0.5rem' }}>Statut</th>
              <th style={{ padding: '1rem 0.5rem', textAlign: 'right' }}>Ajustement & Arrivage</th>
            </tr>
          </thead>
          <tbody>
            {filteredInventory.map((item) => (
              <tr key={item.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <td style={{ padding: '1rem 0.5rem', fontWeight: 600 }}>{item.name}</td>
                <td style={{ padding: '1rem 0.5rem', color: 'var(--text-muted)' }}>{item.category}</td>
                <td style={{ padding: '1rem 0.5rem' }}>
                  <span style={{ fontWeight: 'bold', fontSize: '1.2rem', color: item.current <= item.min ? 'var(--warning)' : '#fff' }}>
                    {item.current}
                  </span>
                  <span style={{ color: 'var(--text-muted)', marginLeft: '0.35rem', fontSize: '0.9rem' }}>{item.unit}</span>
                </td>
                <td style={{ padding: '1rem 0.5rem', color: 'var(--text-muted)' }}>{item.min} {item.unit}</td>
                <td style={{ padding: '1rem 0.5rem' }}>{getStatusBadge(item.current, item.min)}</td>
                <td style={{ padding: '1rem 0.5rem', textAlign: 'right' }}>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                    {/* Bouton -1 */}
                    <button 
                      onClick={() => updateStockQty(item.id, -1)} 
                      className="btn" 
                      style={{ padding: '0.35rem 0.6rem', background: 'var(--bg-surface-hover)' }}
                      title="Diminuer de 1 (Casse ou régularisation)"
                    >
                      <Minus size={15}/>
                    </button>
                    
                    {/* Bouton +1 */}
                    <button 
                      onClick={() => updateStockQty(item.id, 1)} 
                      className="btn" 
                      style={{ padding: '0.35rem 0.6rem', background: 'var(--bg-surface-hover)' }}
                      title="Ajouter 1 bouteille"
                    >
                      <Plus size={15}/>
                    </button>

                    {/* Bouton + Arrivage rapide */}
                    <button 
                      onClick={() => handleOpenRestock(item)} 
                      className="btn" 
                      style={{ padding: '0.35rem 0.75rem', background: 'rgba(16, 185, 129, 0.15)', color: 'var(--secondary)', border: '1px solid rgba(16, 185, 129, 0.3)' }}
                      title="Enregistrer un arrivage pour cette boisson"
                    >
                      <PackagePlus size={15} style={{ marginRight: '0.3rem' }} />
                      + Arrivage
                    </button>

                    {/* Supprimer */}
                    <button 
                      onClick={() => {
                        if (window.confirm(`Supprimer ${item.name} du stock ?`)) {
                          deleteStockItem(item.id);
                        }
                      }} 
                      className="btn" 
                      style={{ padding: '0.35rem', color: 'var(--danger)', background: 'transparent' }}
                      title="Supprimer la référence"
                    >
                      <Trash2 size={15}/>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filteredInventory.length === 0 && (
              <tr>
                <td colSpan="6" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                  Aucune boisson trouvée pour cette recherche.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* =========================================================================
          MODALE 1 : ENREGISTRER UN ARRIVAGE (Ravitaillement de stock)
          ========================================================================= */}
      {showRestockModal && selectedItemForRestock && (
        <div
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000, padding: '1rem' }}
          onClick={(e) => { if (e.target === e.currentTarget) setShowRestockModal(false); }}
        >
          <div className="glass-panel animate-fade-in" style={{ padding: '2rem', width: '100%', maxWidth: '460px', background: 'var(--bg-base)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <PackagePlus size={24} style={{ color: 'var(--secondary)' }} />
                <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>Entrée de Stock / Arrivage</h3>
              </div>
              <button onClick={() => setShowRestockModal(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
                <X size={22} />
              </button>
            </div>

            <form onSubmit={handleConfirmRestock} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Boisson livrée</label>
                <select
                  value={selectedItemForRestock.id}
                  onChange={(e) => {
                    const found = inventory.find(i => i.id === Number(e.target.value));
                    if (found) setSelectedItemForRestock(found);
                  }}
                  style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-light)', background: 'var(--bg-surface-hover)', color: '#fff' }}
                >
                  {inventory.map(item => (
                    <option key={item.id} value={item.id} style={{ background: '#1e293b' }}>
                      {item.name} ({item.category}) — En stock actuel : {item.current} {item.unit}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>
                  Quantité reçue ({selectedItemForRestock.unit})
                </label>
                <input
                  type="number"
                  min="1"
                  autoFocus
                  placeholder="Ex: 24, 48, 120..."
                  value={restockQty}
                  onChange={(e) => setRestockQty(e.target.value)}
                  style={{ width: '100%', padding: '0.85rem', borderRadius: '0.5rem', border: '1px solid var(--border-light)', background: 'var(--bg-surface-hover)', color: '#fff', fontSize: '1.1rem', fontWeight: 'bold' }}
                />
              </div>

              {/* Raccourcis rapides casiers / cartons */}
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>Raccourcis rapides :</label>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {[
                    { label: '+1 Casier (24)', val: 24 },
                    { label: '+2 Casiers (48)', val: 48 },
                    { label: '+5 Casiers (120)', val: 120 },
                    { label: '+1 Carton (12)', val: 12 }
                  ].map(quick => (
                    <button
                      type="button"
                      key={quick.val}
                      onClick={() => setRestockQty(String((Number(restockQty) || 0) + quick.val))}
                      className="btn"
                      style={{ padding: '0.35rem 0.6rem', fontSize: '0.8rem', background: 'var(--bg-surface-hover)', border: '1px solid var(--border-light)' }}
                    >
                      {quick.label}
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ background: 'rgba(255,255,255,0.05)', padding: '0.75rem', borderRadius: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                Nouveau stock après validation : <strong style={{ color: 'var(--secondary)' }}>{selectedItemForRestock.current + (Number(restockQty) || 0)} {selectedItemForRestock.unit}</strong>
              </div>

              <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
                <button
                  type="button"
                  onClick={() => setShowRestockModal(false)}
                  className="btn"
                  style={{ flex: 1, background: 'var(--bg-surface-hover)' }}
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ flex: 1, background: 'var(--secondary)' }}
                >
                  Valider l'entrée
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODALE 2 : AJOUTER UNE NOUVELLE BOISSON DANS LE STOCK
          ========================================================================= */}
      {showNewItemModal && (
        <div
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000, padding: '1rem' }}
          onClick={(e) => { if (e.target === e.currentTarget) setShowNewItemModal(false); }}
        >
          <div className="glass-panel animate-fade-in" style={{ padding: '2rem', width: '100%', maxWidth: '460px', background: 'var(--bg-base)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>Créer une Nouvelle Référence</h3>
              <button onClick={() => setShowNewItemModal(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
                <X size={22} />
              </button>
            </div>

            <form onSubmit={handleAddNewItem} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.4rem', fontWeight: 600 }}>Nom de la boisson</label>
                <input
                  type="text"
                  required
                  autoFocus
                  placeholder="Ex: Corona Extra 33cl, Vodka Smirnoff..."
                  value={newItemForm.name}
                  onChange={(e) => setNewItemForm(f => ({ ...f, name: e.target.value }))}
                  style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-light)', background: 'var(--bg-surface-hover)', color: '#fff' }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.4rem', fontWeight: 600 }}>Catégorie</label>
                  <select
                    value={newItemForm.category}
                    onChange={(e) => setNewItemForm(f => ({ ...f, category: e.target.value }))}
                    style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-light)', background: 'var(--bg-surface-hover)', color: '#fff' }}
                  >
                    <option value="Bières" style={{ background: '#1e293b' }}>Bières</option>
                    <option value="Softs" style={{ background: '#1e293b' }}>Softs & Sucreries</option>
                    <option value="Eaux" style={{ background: '#1e293b' }}>Eaux</option>
                    <option value="Jus" style={{ background: '#1e293b' }}>Jus locaux</option>
                    <option value="Vins" style={{ background: '#1e293b' }}>Vins</option>
                    <option value="Liqueurs" style={{ background: '#1e293b' }}>Liqueurs & Spiritueux</option>
                    <option value="Champagnes" style={{ background: '#1e293b' }}>Champagnes</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '0.4rem', fontWeight: 600 }}>Unité de compte</label>
                  <select
                    value={newItemForm.unit}
                    onChange={(e) => setNewItemForm(f => ({ ...f, unit: e.target.value }))}
                    style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-light)', background: 'var(--bg-surface-hover)', color: '#fff' }}
                  >
                    <option value="btl" style={{ background: '#1e293b' }}>Bouteille (btl)</option>
                    <option value="can" style={{ background: '#1e293b' }}>Canette (can)</option>
                    <option value="ctn" style={{ background: '#1e293b' }}>Carton / Casier</option>
                    <option value="verre" style={{ background: '#1e293b' }}>Verre</option>
                    <option value="L" style={{ background: '#1e293b' }}>Litre (L)</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.4rem', fontWeight: 600 }}>Stock Initial Reçu</label>
                  <input
                    type="number"
                    min="0"
                    placeholder="Ex: 48"
                    value={newItemForm.current}
                    onChange={(e) => setNewItemForm(f => ({ ...f, current: e.target.value }))}
                    style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-light)', background: 'var(--bg-surface-hover)', color: '#fff' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '0.4rem', fontWeight: 600 }}>Alerte Stock Bas</label>
                  <input
                    type="number"
                    min="0"
                    placeholder="Ex: 12"
                    value={newItemForm.min}
                    onChange={(e) => setNewItemForm(f => ({ ...f, min: e.target.value }))}
                    style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-light)', background: 'var(--bg-surface-hover)', color: '#fff' }}
                  />
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
                <button
                  type="button"
                  onClick={() => setShowNewItemModal(false)}
                  className="btn"
                  style={{ flex: 1, background: 'var(--bg-surface-hover)' }}
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ flex: 1 }}
                >
                  Enregistrer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
