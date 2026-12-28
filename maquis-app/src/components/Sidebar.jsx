import { NavLink } from 'react-router-dom';
import { LayoutDashboard, ShoppingCart, ListOrdered, Package, FileText, Beer, Users, Calculator } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Sidebar() {
  const { user, logout } = useAuth();

  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard, roles: ['admin'] },
    { name: 'Caisse (POS)', path: '/pos', icon: ShoppingCart, roles: ['admin', 'cashier', 'waiter'] },
    { name: 'Calcul Monnaie', path: '/monnaie', icon: Calculator, roles: ['admin', 'cashier', 'waiter'] },
    { name: 'Historique Ventes', path: '/orders', icon: ListOrdered, roles: ['admin', 'cashier', 'waiter'] },
    { name: 'Stocks', path: '/inventory', icon: Package, roles: ['admin'] },
    { name: 'Carte Boissons', path: '/menu', icon: Beer, roles: ['admin'] },
    { name: 'Rapports Financiers', path: '/reports', icon: FileText, roles: ['admin'] },
    { name: 'Comptes & Accès', path: '/users', icon: Users, roles: ['admin'] },
  ];

  const filteredItems = navItems.filter(item => user && item.roles.includes(user.role));

  return (
    <aside className="app-sidebar glass-panel">
      <div className="app-brand">
        <span style={{ fontSize: '2rem' }}>🍻</span> Maquis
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
      {/* Logout button */}
      {user && (
        <button
          onClick={logout}
          className="btn btn-sm mt-4 w-full flex items-center justify-center"
          style={{ background: 'var(--danger)', color: '#fff' }}
        >
          Déconnexion ({user.username || user.name})
        </button>
      )}
    </aside>
  );
}
