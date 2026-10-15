import { NavLink } from 'react-router-dom';
import { LayoutDashboard, ShoppingCart, ListOrdered, Package, FileText, UtensilsCrossed } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Sidebar() {
    const { user } = useAuth();
    
    const navItems = [
        { name: 'Dashboard', path: '/', icon: LayoutDashboard, roles: ['admin'] },
        { name: 'Ventes (POS)', path: '/pos', icon: ShoppingCart, roles: ['admin', 'waiter'] },
        { name: 'Commandes', path: '/orders', icon: ListOrdered, roles: ['admin', 'waiter'] },
        { name: 'Stocks', path: '/inventory', icon: Package, roles: ['admin'] },
        { name: 'Menu & Carte', path: '/menu', icon: UtensilsCrossed, roles: ['admin'] },
        { name: 'Rapports', path: '/reports', icon: FileText, roles: ['admin'] },
    ];

    const filteredItems = navItems.filter(item => user && item.roles.includes(user.role));

    return (
        <aside className="app-sidebar glass-panel">
            <div className="app-brand">
                <span style={{ fontSize: '2rem' }}>🍹</span> Maquis
            </div>
            <nav className="app-nav">
                {filteredItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                    >
                        <item.icon size={20} style={{ marginRight: '0.75rem', display: 'inline-block', verticalAlign: 'middle' }} />
                        {item.name}
                    </NavLink>
                ))}
            </nav>
        </aside>
    );
}
