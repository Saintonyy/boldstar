import { Link, useLocation } from 'react-router-dom';

export default function BottomNav() {
  const location = useLocation();

  const getIconClass = (path: string) => {
    const isActive = location.pathname === path;
    return isActive
      ? "flex flex-col items-center justify-center bg-surface/10 rounded-lg p-3 text-primary active:scale-95 transition-all"
      : "flex flex-col items-center justify-center text-secondary p-3 hover:text-surface transition-all active:scale-95";
  };

  const getIconStyle = (path: string) => {
    return location.pathname === path ? { fontVariationSettings: "'FILL' 1" } : {};
  };

  return (
    <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-6 pt-2 bg-primary-container text-secondary z-50 rounded-t-2xl shadow-[0_-4px_20px_rgba(11,15,20,0.1)]">
      <Link to="/" className={getIconClass('/')}>
        <span className="material-symbols-outlined" style={getIconStyle('/')}>grid_view</span>
      </Link>
      <Link to="/catalog" className={getIconClass('/catalog')}>
        <span className="material-symbols-outlined" style={getIconStyle('/catalog')}>layers</span>
      </Link>
      <Link to="/archive" className={getIconClass('/archive')}>
        <span className="material-symbols-outlined" style={getIconStyle('/archive')}>folder_special</span>
      </Link>
      <Link to="/login" className={getIconClass('/login')}>
        <span className="material-symbols-outlined" style={getIconStyle('/login')}>account_circle</span>
      </Link>
    </nav>
  );
}
