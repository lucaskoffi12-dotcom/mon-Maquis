import { NavLink } from 'react-router-dom';
import { LayoutDashboard, ShoppingCart, ListOrdered, Package, FileText, Beer, Users, Calculator, Store, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useAppContext } from '../context/AppContext';

export default function Sidebar({ isOpen = false, onClose = () => {} }) {
  const { user, logout } = useAuth();
  const { maquisSettings } = useAppContext();

  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard, roles: ['admin'] },
    { name: 'Caisse (POS)', path: '/pos', icon: ShoppingCart, roles: ['admin', 'cashier', 'waiter'] },
    { name: 'Calcul Monnaie', path: '/monnaie', icon: Calculator, roles: ['admin', 'cashier', 'waiter'] },
    { name: 'Historique Ventes', path: '/orders', icon: ListOrdered, roles: ['admin', 'cashier', 'waiter'] },
    { name: 'Stocks', path: '/inventory', icon: Package, roles: ['admin'] },
    { name: 'Carte Boissons', path: '/menu', icon: Beer, roles: ['admin'] },
    { name: 'Rapports Financiers', path: '/reports', icon: FileText, roles: ['admin'] },
    { name: 'Comptes & Accès', path: '/users', icon: Users, roles: ['admin'] },
    { name: 'Mon Maquis', path: '/parametres', icon: Store, roles: ['admin'] },
  ];

  const filteredItems = navItems.filter(item => user && item.roles.includes(user.role));

  return (
    <aside className={`app-sidebar glass-panel ${isOpen ? 'open' : ''}`}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
        <div className="app-brand" style={{ minWidth: 0 }}>
          {maquisSettings?.logo ? (
            <img
              src={maquisSettings.logo}
              alt={maquisSettings.name || 'Maquis'}
              style={{ width: '38px', height: '38px', borderRadius: '0.5rem', objectFit: 'cover', flexShrink: 0 }}
            />
          ) : (
            <span style={{ fontSize: '2rem', flexShrink: 0 }}>🍻</span>
          )}
          <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {maquisSettings?.name || 'Maquis'}
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mobile-close-btn"
          aria-label="Fermer le menu"
        >
          <X size={20} />
        </button>
      </div>

      <nav className="app-nav">
        {filteredItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            onClick={onClose}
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
          onClick={() => {
            onClose();
            logout();
          }}
          className="btn btn-sm mt-4 w-full flex items-center justify-center"
          style={{ background: 'var(--danger)', color: '#fff', marginTop: 'auto' }}
        >
          Déconnexion ({user.username || user.name})
        </button>
      )}
    </aside>
  );
}
