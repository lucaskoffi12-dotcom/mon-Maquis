import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';
import { useAppContext } from '../context/AppContext';

export default function Layout() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { maquisSettings } = useAppContext();

  // Define title based on path
  const getPageTitle = (path) => {
    switch (path) {
      case '/': return 'Dashboard';
      case '/pos': return 'Point de Vente';
      case '/monnaie': return 'Calcul Monnaie';
      case '/orders': return 'Commandes';
      case '/inventory': return 'Stocks';
      case '/menu': return 'Menu & Carte';
      case '/reports': return 'Rapports';
      case '/users': return 'Comptes & Accès';
      case '/parametres': return 'Mon Maquis';
      default: return maquisSettings?.name || 'Maquis Manager';
    }
  };

  return (
    <div className="app-container">
      {mobileMenuOpen && (
        <div
          className="sidebar-backdrop"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}
      <Sidebar isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
      <main className="app-main">
        <Header
          title={getPageTitle(location.pathname)}
          onOpenMenu={() => setMobileMenuOpen(true)}
        />
        <div className="app-content animate-fade-in">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
