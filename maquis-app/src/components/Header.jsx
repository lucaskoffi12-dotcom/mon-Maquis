import { Bell, User, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Header({ title = "Vue d'ensemble" }) {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <header className="app-header">
            <h2>{title}</h2>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <button className="btn" style={{ color: 'var(--text-main)', padding: '0.5rem' }}>
                    <Bell size={20} />
                </button>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <div style={{ background: 'var(--bg-surface-hover)', padding: '0.5rem', borderRadius: '50%' }}>
                        <User size={20} />
                    </div>
                    <span style={{ fontSize: '0.875rem', fontWeight: 500, marginRight: '1rem' }}>
                        {user ? user.name : 'Invite'}
                    </span>
                    <button onClick={handleLogout} className="btn" style={{ color: 'var(--text-main)', padding: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.25rem', fontWeight: 'bold' }}>
                        <LogOut size={16} />
                        <span style={{ fontSize: '0.875rem', fontWeight: 'bold' }}>Quitter</span>
                    </button>
                </div>
            </div>
        </header>
    );
}
