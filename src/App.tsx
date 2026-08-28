import React, { useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ProductDetailModal } from './components/ProductDetailModal';

// Pages
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { ServicesPage } from './pages/ServicesPage';
import { TrackPage } from './pages/TrackPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { CartPage } from './pages/CartPage';
import { AdminPage } from './pages/AdminPage';

const AppContent: React.FC = () => {
  const { currentPage, toasts, removeToast, theme } = useApp();

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'dark bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-800'} flex flex-col font-sans selection:bg-amber-200 selection:text-slate-900 w-full max-w-full overflow-x-hidden transition-colors duration-200`}>
      
      {/* Toast Notification Container */}
      {toasts && toasts.length > 0 && (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
          {toasts.map((toast) => (
            <div
              key={toast.id}
              onClick={() => removeToast(toast.id)}
              className={`pointer-events-auto px-5 py-3 rounded-2xl shadow-xl flex items-center justify-between gap-3 text-xs font-bold border backdrop-blur-lg cursor-pointer animate-in slide-in-from-bottom-5 duration-300 ${
                toast.type === 'success'
                  ? 'bg-emerald-50 dark:bg-emerald-950/90 text-emerald-900 dark:text-emerald-200 border-emerald-300 dark:border-emerald-800 shadow-emerald-900/10'
                  : toast.type === 'error'
                  ? 'bg-rose-50 dark:bg-rose-950/90 text-rose-900 dark:text-rose-200 border-rose-300 dark:border-rose-800 shadow-rose-900/10'
                  : 'bg-slate-900 dark:bg-slate-800 text-white border-slate-700 dark:border-slate-600 shadow-slate-900/20'
              }`}
            >
              <span>{toast.message}</span>
              <span className="text-[10px] opacity-70">✕</span>
            </div>
          ))}
        </div>
      )}

      {/* Main Navbar */}
      <Navbar />

      {/* Dynamic Page Router */}
      <main className="flex-1 w-full max-w-full overflow-x-hidden">
        {currentPage === 'home' && <HomePage />}
        {currentPage === 'products' && <ProductsPage />}
        {currentPage === 'services' && <ServicesPage />}
        {currentPage === 'track' && <TrackPage />}
        {currentPage === 'about' && <AboutPage />}
        {currentPage === 'contact' && <ContactPage />}
        {currentPage === 'cart' && <CartPage />}
        {currentPage === 'admin' && <AdminPage />}
      </main>

      {/* Footer */}
      <Footer />

      {/* Global Product Detail Inspection Modal */}
      <ProductDetailModal />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
