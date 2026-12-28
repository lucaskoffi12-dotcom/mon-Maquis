import { Bell, User, LogOut, Menu } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Header({ title = "Vue d'ensemble", onOpenMenu }) {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <header className="app-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', minWidth: 0 }}>
                {onOpenMenu && (
                    <button
                        type="button"
                        onClick={onOpenMenu}
                        className="mobile-menu-btn"
                        aria-label="Ouvrir le menu"
                    >
                        <Menu size={22} />
                    </button>
                )}
                <h2 style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{title}</h2>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexShrink: 0 }}>
                <button className="btn header-bell-btn" style={{ color: 'var(--text-main)', padding: '0.5rem' }}>
                    <Bell size={20} />
                </button>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <div style={{ background: 'var(--bg-surface-hover)', padding: '0.45rem', borderRadius: '50%' }}>
                        <User size={18} />
                    </div>
                    <span className="header-username" style={{ fontSize: '0.875rem', fontWeight: 600, marginRight: '0.5rem' }}>
                        {user ? (user.username || user.name) : 'Invité'}
                    </span>
                    <button onClick={handleLogout} className="btn" style={{ color: 'var(--text-main)', padding: '0.45rem 0.65rem', display: 'flex', alignItems: 'center', gap: '0.25rem', fontWeight: 'bold' }}>
                        <LogOut size={16} />
                        <span className="header-logout-text" style={{ fontSize: '0.875rem', fontWeight: 'bold' }}>Quitter</span>
                    </button>
                </div>
            </div>
        </header>
    );
}
