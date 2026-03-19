import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';

export default function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const isProductPage = location.pathname === '/product';
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
  const closeSidebar = () => setIsSidebarOpen(false);

  return (
    <>
      <header className="fixed top-0 w-full z-50 bg-primary-container text-surface shadow-md">
      <div className="flex justify-between items-center px-6 py-4 w-full">
        <div className="flex items-center gap-4">
          {isProductPage ? (
            <button 
              onClick={() => navigate(-1)}
              className="flex items-center justify-center w-10 h-10 rounded-lg bg-surface/10 hover:bg-surface/20 transition-colors active:scale-95 duration-150"
            >
              <span className="material-symbols-outlined text-primary">arrow_back</span>
            </button>
          ) : (
            <button 
              onClick={toggleSidebar}
              className="flex items-center justify-center w-10 h-10 rounded-lg hover:bg-surface/10 transition-colors active:scale-95 duration-150"
            >
              <span className="material-symbols-outlined text-primary text-2xl">data_object</span>
            </button>
          )}
        </div>
        <Link to="/">
          <h1 className="font-headline font-bold tracking-widest text-lg text-surface uppercase">
            [ BOLD STAR ]
          </h1>
        </Link>
        <div className="flex items-center gap-4">
          {isProductPage ? (
            <button className="flex items-center justify-center w-10 h-10 rounded-lg bg-surface/10 hover:bg-surface/20 transition-colors active:scale-95 duration-150">
              <span className="material-symbols-outlined text-primary">settings_input_component</span>
            </button>
          ) : (
            <button className="p-2 hover:bg-surface/10 transition-colors active:scale-95 duration-150 ease-in-out rounded-lg">
              <span className="material-symbols-outlined text-secondary">search</span>
            </button>
          )}
        </div>
      </div>
      </header>

      {/* Sidebar Overlay & Drawer */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeSidebar}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
            />
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', bounce: 0, duration: 0.4 }}
              className="fixed top-0 left-0 h-full w-4/5 max-w-sm bg-surface z-[70] shadow-2xl flex flex-col border-r border-surface-container-highest"
            >
              <div className="p-6 flex justify-between items-center border-b border-surface-container-highest">
                <span className="font-mono text-[10px] font-bold tracking-[0.2em] text-secondary uppercase">
                  // SYS_NAVIGATION
                </span>
                <button 
                  onClick={closeSidebar} 
                  className="w-10 h-10 flex items-center justify-center rounded-lg neomorph-recessed text-secondary hover:text-primary transition-colors active:scale-95"
                >
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>
              
              <nav className="flex flex-col p-6 gap-4 flex-1 overflow-y-auto">
                <Link to="/" onClick={closeSidebar} className="flex items-center gap-4 p-4 rounded-xl neomorph-raised text-on-surface hover:text-primary transition-colors group">
                  <span className="material-symbols-outlined text-primary-container group-hover:text-primary transition-colors">grid_view</span>
                  <span className="font-bold tracking-widest uppercase text-sm">[ HOME ]</span>
                </Link>
                <Link to="/catalog" onClick={closeSidebar} className="flex items-center gap-4 p-4 rounded-xl neomorph-raised text-on-surface hover:text-primary transition-colors group">
                  <span className="material-symbols-outlined text-primary-container group-hover:text-primary transition-colors">layers</span>
                  <span className="font-bold tracking-widest uppercase text-sm">[ CATALOG ]</span>
                </Link>
                <Link to="/archive" onClick={closeSidebar} className="flex items-center gap-4 p-4 rounded-xl neomorph-raised text-on-surface hover:text-primary transition-colors group">
                  <span className="material-symbols-outlined text-primary-container group-hover:text-primary transition-colors">folder_special</span>
                  <span className="font-bold tracking-widest uppercase text-sm">[ ARCHIVE ]</span>
                </Link>
                <Link to="/login" onClick={closeSidebar} className="flex items-center gap-4 p-4 rounded-xl neomorph-raised text-on-surface hover:text-primary transition-colors group">
                  <span className="material-symbols-outlined text-primary-container group-hover:text-primary transition-colors">lock</span>
                  <span className="font-bold tracking-widest uppercase text-sm">[ AUTH ]</span>
                </Link>
              </nav>

              <div className="p-6 border-t border-surface-container-highest bg-surface-container-lowest">
                <div className="flex items-center gap-2 text-secondary">
                  <span className="material-symbols-outlined text-xs">verified</span>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest">SECURE CONNECTION</span>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
