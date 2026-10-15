import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';

export default function Layout() {
  const location = useLocation();

  // Define title based on path
  const getPageTitle = (path) => {
    switch (path) {
      case '/': return 'Dashboard';
      case '/pos': return 'Point de Vente';
      case '/orders': return 'Commandes';
      case '/inventory': return 'Stocks';
      case '/menu': return 'Menu & Carte';
      case '/reports': return 'Rapports';
      default: return 'Maquis Manager';
    }
  };

  return (
    <div className="app-container">
      <Sidebar />
      <main className="app-main">
        <Header title={getPageTitle(location.pathname)} />
        <div className="app-content animate-fade-in">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
