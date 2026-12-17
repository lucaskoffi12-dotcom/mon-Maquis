import React, { useState, useEffect } from 'react';
import { UserPlus, Trash2, Users as UsersIcon, Shield, Coffee } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function UsersPage() {
  const { register } = useAuth();
  const [users, setUsers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [newUsername, setNewUsername] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [newRole, setNewRole] = useState('waiter');
  const [message, setMessage] = useState({ text: '', type: '' });

  // Load users from backend API
  const loadUsers = async () => {
    try {
      const res = await fetch('/api/users');
      if (res.ok) {
        const data = await res.json();
        setUsers(data);
      }
    } catch (err) {
      console.warn('Impossible de charger les utilisateurs:', err);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleAddUser = async (e) => {
    e.preventDefault();
    if (!newUsername.trim() || !newPassword.trim()) {
      setMessage({ text: 'Veuillez remplir tous les champs.', type: 'error' });
      return;
    }
    if (newPassword.length < 4) {
      setMessage({ text: 'Le mot de passe doit contenir au moins 4 caractères.', type: 'error' });
      return;
    }
    const success = await register(newUsername.trim(), newPassword, newRole);
    if (success) {
      setMessage({ text: `Compte "${newUsername}" créé avec succès !`, type: 'success' });
      setNewUsername('');
      setNewPassword('');
      setNewRole('waiter');
      setShowForm(false);
      await loadUsers();
    } else {
      setMessage({ text: `Le nom d'utilisateur "${newUsername}" existe déjà.`, type: 'error' });
    }
    setTimeout(() => setMessage({ text: '', type: '' }), 4000);
  };

  const handleDeleteUser = async (userId, username) => {
    if (username === 'admin') {
      setMessage({ text: 'Impossible de supprimer le compte admin principal.', type: 'error' });
      setTimeout(() => setMessage({ text: '', type: '' }), 3000);
      return;
    }
    if (!window.confirm(`Voulez-vous vraiment supprimer le compte "${username}" ?`)) return;
    try {
      const res = await fetch(`/api/users/${userId}`, { method: 'DELETE' });
      if (res.ok) {
        await loadUsers();
        setMessage({ text: `Compte "${username}" supprimé.`, type: 'success' });
      } else {
        setMessage({ text: 'Erreur lors de la suppression du compte.', type: 'error' });
      }
    } catch {
      setMessage({ text: 'Impossible de contacter le serveur.', type: 'error' });
    }
    setTimeout(() => setMessage({ text: '', type: '' }), 3000);
  };

  const roleLabels = {
    admin: { label: 'Administrateur / Propriétaire', icon: Shield, color: 'var(--primary)' },
    cashier: { label: 'Caissier (Ventes & Encaissement)', icon: Coffee, color: 'var(--secondary)' },
    waiter: { label: 'Serveur / Caissier', icon: Coffee, color: 'var(--secondary)' },
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 'bold' }}>Gestion des Utilisateurs</h2>
          <p style={{ color: 'var(--text-muted)' }}>Créer, consulter et supprimer les comptes d'accès</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="btn"
          style={{
            display: 'flex', alignItems: 'center', gap: '0.5rem',
            background: 'var(--primary)', color: 'white',
            padding: '0.75rem 1.5rem', borderRadius: 'var(--radius-md)',
            border: 'none', cursor: 'pointer', fontWeight: 600
          }}
        >
          <UserPlus size={18} />
          {showForm ? 'Annuler' : 'Nouveau Compte'}
        </button>
      </div>

      {/* Message */}
      {message.text && (
        <div style={{
          padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)',
          background: message.type === 'success' ? 'rgba(34,197,94,0.15)' : 'rgba(239,68,68,0.15)',
          color: message.type === 'success' ? '#16a34a' : '#ef4444',
          border: `1px solid ${message.type === 'success' ? 'rgba(34,197,94,0.3)' : 'rgba(239,68,68,0.3)'}`,
          fontWeight: 500
        }}>
          {message.text}
        </div>
      )}

      {/* Add User Form */}
      {showForm && (
        <div className="glass-panel animate-fade-in" style={{ padding: '1.5rem' }}>
          <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <UserPlus size={20} /> Créer un nouveau compte
          </h3>
          <form onSubmit={handleAddUser} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.4rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  Nom d'utilisateur
                </label>
                <input
                  type="text"
                  value={newUsername}
                  onChange={(e) => setNewUsername(e.target.value)}
                  placeholder="ex: jean, marie..."
                  required
                  style={{
                    width: '100%', padding: '0.7rem', borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-light)', background: 'var(--bg-color)',
                    color: 'var(--text-color)', fontSize: '1rem'
                  }}
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.4rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  Mot de passe
                </label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Min. 4 caractères"
                  required
                  style={{
                    width: '100%', padding: '0.7rem', borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-light)', background: 'var(--bg-color)',
                    color: 'var(--text-color)', fontSize: '1rem'
                  }}
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.4rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  Rôle
                </label>
                <select
                  value={newRole}
                  onChange={(e) => setNewRole(e.target.value)}
                  style={{
                    width: '100%', padding: '0.7rem', borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-light)', background: 'var(--bg-color)',
                    color: 'var(--text-color)', fontSize: '1rem'
                  }}
                >
                  <option value="cashier">💰 Caissier (Caisse POS & Commandes)</option>
                  <option value="admin">👑 Administrateur / Propriétaire (Accès Total)</option>
                </select>
              </div>
            </div>
            <button
              type="submit"
              style={{
                alignSelf: 'flex-start', padding: '0.7rem 2rem',
                background: 'var(--primary)', color: 'white',
                border: 'none', borderRadius: 'var(--radius-md)',
                cursor: 'pointer', fontWeight: 600, fontSize: '1rem'
              }}
            >
              ✅ Créer le compte
            </button>
          </form>
        </div>
      )}

      {/* Users List */}
      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <UsersIcon size={20} /> Comptes existants ({users.length})
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {users.map((u) => {
            const roleInfo = roleLabels[u.role] || roleLabels.waiter;
            const RoleIcon = roleInfo.icon;
            return (
              <div
                key={u.id}
                style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  padding: '1rem 1.25rem', borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-light)', background: 'rgba(255,255,255,0.03)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{
                    width: '42px', height: '42px', borderRadius: '50%',
                    background: `${roleInfo.color}22`, display: 'flex',
                    alignItems: 'center', justifyContent: 'center'
                  }}>
                    <RoleIcon size={20} color={roleInfo.color} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '1.05rem' }}>{u.username}</div>
                    <div style={{ fontSize: '0.85rem', color: roleInfo.color, fontWeight: 500 }}>
                      {roleInfo.label}
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => handleDeleteUser(u.id, u.username)}
                  disabled={u.username === 'admin'}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '0.4rem',
                    padding: '0.5rem 1rem', borderRadius: 'var(--radius-md)',
                    border: u.username === 'admin' ? '1px solid var(--border-light)' : '1px solid rgba(239,68,68,0.3)',
                    background: u.username === 'admin' ? 'transparent' : 'rgba(239,68,68,0.1)',
                    color: u.username === 'admin' ? 'var(--text-muted)' : '#ef4444',
                    cursor: u.username === 'admin' ? 'not-allowed' : 'pointer',
                    fontWeight: 500, fontSize: '0.9rem'
                  }}
                  title={u.username === 'admin' ? 'Le compte admin ne peut pas être supprimé' : `Supprimer ${u.username}`}
                >
                  <Trash2 size={15} />
                  Supprimer
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
