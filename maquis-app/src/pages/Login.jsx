import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useAppContext } from '../context/AppContext';
import { Lock } from 'lucide-react';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const { maquisSettings } = useAppContext();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const success = await login(username, password);
    if (success) {
      navigate('/');
    } else {
      setError('Identifiants incorrects');
    }
  };

  return (
    <div className="login-container" style={{ display: 'flex', height: '100vh', justifyContent: 'center', alignItems: 'center', background: 'var(--bg-color)' }}>
      <div className="glass-panel animate-fade-in" style={{ padding: '3rem', width: '100%', maxWidth: '400px', textAlign: 'center' }}>
        <div style={{ marginBottom: '2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
            {maquisSettings?.logo ? (
              <img
                src={maquisSettings.logo}
                alt={maquisSettings.name || 'Maquis'}
                style={{ width: '64px', height: '64px', borderRadius: '0.85rem', objectFit: 'cover', border: '2px solid rgba(249, 115, 22, 0.5)' }}
              />
            ) : (
              <Lock size={48} style={{ color: 'var(--primary)' }} />
            )}
          </div>
          <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{maquisSettings?.name || 'Maquis'}</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Connexion au système</p>
        </div>

        {error && <div style={{ background: '#fee2e2', color: '#ef4444', padding: '0.75rem', borderRadius: '0.5rem', marginBottom: '1.5rem' }}>{error}</div>}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div style={{ textAlign: 'left' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Nom d'utilisateur</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="pos-input"
              style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-light)', background: 'var(--bg-input)', color: 'var(--text-main)' }}
              placeholder="admin ou serveur"
              required
            />
          </div>
          
          <div style={{ textAlign: 'left' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Mot de passe</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="pos-input"
              style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-light)', background: 'var(--bg-input)', color: 'var(--text-main)' }}
              placeholder="Mot de passe"
              required
            />
          </div>

          <button type="submit" className="btn-primary" style={{ padding: '1rem', marginTop: '1rem', fontSize: '1.1rem' }}>
            Se connecter
          </button>
        </form>

        <div style={{ marginTop: '2rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          <p>Admin: admin / admin</p>
          <p>Serveur: serveur / serveur</p>
        </div>
      </div>
    </div>
  );
}
