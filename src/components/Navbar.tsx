import React, { useState } from 'react';
import {
  Laptop,
  ShoppingCart,
  Phone,
  Menu,
  X,
  Truck,
  Wrench,
  Package,
  Sun,
  Moon,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Navbar: React.FC = () => {
  const {
    currentPage,
    setCurrentPage,
    cartItemsCount,
    setProductSearchTerm,
    theme,
    toggleTheme,
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'products', label: 'Products' },
    { id: 'services', label: 'Services' },
    { id: 'about', label: 'About & Shop' },
    { id: 'contact', label: 'Contact Us' },
    { id: 'track', label: 'Track Orders', highlight: true },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100 shadow-sm w-full max-w-full transition-colors duration-200">
      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 w-full">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-2 sm:gap-4">
          {/* Brand Logo */}
          <div
            id="brand-logo-btn"
            onClick={() => setCurrentPage('home')}
            className="flex items-center gap-2 sm:gap-3 cursor-pointer group select-none shrink min-w-0"
          >
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-slate-900 dark:bg-blue-600 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-200 border border-slate-700 dark:border-blue-500 shrink-0">
              <Laptop className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
            <div className="min-w-0">
              <span className="font-black text-base xs:text-lg sm:text-2xl tracking-tight sm:tracking-wider text-slate-900 dark:text-white uppercase truncate block">
                NEWSOFTCOMPUTERS
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2 shrink-0">
            {navLinks.map((link) => {
              const isActive = currentPage === link.id;
              return (
                <button
                  key={link.id}
                  id={`nav-link-${link.id}`}
                  onClick={() => {
                    setCurrentPage(link.id as any);
                    if (link.id === 'products') setProductSearchTerm('');
                  }}
                  className={`relative px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-1.5 cursor-pointer ${
                    isActive
                      ? 'text-slate-900 dark:text-white bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 font-semibold shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800/60'
                  } ${
                    link.highlight
                      ? 'border border-amber-300 dark:border-amber-700 text-amber-800 dark:text-amber-300 bg-amber-50/80 dark:bg-amber-950/40 font-semibold'
                      : ''
                  }`}
                >
                  {link.id === 'track' && <Truck className="w-4 h-4 text-amber-600 dark:text-amber-400" />}
                  {link.id === 'services' && <Wrench className="w-4 h-4 text-slate-700 dark:text-slate-300" />}
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Actions: Theme Toggle, Cart Button & Mobile Menu Toggle */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Theme Toggle Button (Sun for Bright Mode / Moon for Night Mode) */}
            <button
              id="nav-theme-toggle-btn"
              onClick={toggleTheme}
              className="p-2 sm:p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-amber-300 transition-all duration-200 flex items-center justify-center cursor-pointer shadow-xs group"
              title={theme === 'dark' ? 'Click for Bright Mode (Light)' : 'Click for Night Mode (Dark)'}
              aria-label={theme === 'dark' ? 'Switch to Bright Mode' : 'Switch to Night Mode'}
            >
              {theme === 'dark' ? (
                <Sun className="w-5 h-5 text-amber-400 fill-amber-400/20 group-hover:rotate-45 transition-transform duration-300" />
              ) : (
                <Moon className="w-5 h-5 text-slate-700 dark:text-slate-300 group-hover:-rotate-12 transition-transform duration-300" />
              )}
            </button>

            {/* Cart Button */}
            <button
              id="nav-cart-btn"
              onClick={() => setCurrentPage('cart')}
              className={`relative flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl border transition-all duration-200 font-semibold text-xs sm:text-sm cursor-pointer shrink-0 ${
                currentPage === 'cart'
                  ? 'bg-slate-900 dark:bg-blue-600 text-white border-slate-900 dark:border-blue-500 shadow-md'
                  : 'bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 text-white border-slate-800 dark:border-slate-700 shadow-xs'
              }`}
            >
              <div className="relative flex items-center justify-center">
                <ShoppingCart className="w-4 h-4" />
                {cartItemsCount > 0 && (
                  <span className="absolute -top-2.5 -right-2.5 bg-amber-400 text-slate-950 font-black text-[10px] min-w-[18px] h-[18px] px-1 rounded-full flex items-center justify-center shadow-sm ring-2 ring-white dark:ring-slate-900 animate-in zoom-in">
                    {cartItemsCount}
                  </span>
                )}
              </div>
              <span className="hidden xs:inline sm:inline">My Cart</span>
            </button>

            {/* Mobile Hamburger */}
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 shrink-0"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-4 space-y-2 animate-in slide-in-from-top-2 duration-200 shadow-lg">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => {
                setCurrentPage(link.id as any);
                setMobileMenuOpen(false);
              }}
              className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium flex items-center justify-between cursor-pointer ${
                currentPage === link.id
                  ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-300 dark:border-slate-700 font-semibold'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60'
              }`}
            >
              <div className="flex items-center gap-2">
                {link.id === 'track' && <Truck className="w-4 h-4 text-amber-600 dark:text-amber-400" />}
                {link.id === 'services' && <Wrench className="w-4 h-4 text-slate-700 dark:text-slate-300" />}
                {link.id === 'products' && <Package className="w-4 h-4 text-slate-700 dark:text-slate-300" />}
                <span>{link.label}</span>
              </div>
            </button>
          ))}

          {/* Mobile Theme Toggle Row */}
          <div className="pt-2">
            <button
              onClick={() => {
                toggleTheme();
              }}
              className="w-full flex items-center justify-between px-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-medium text-slate-800 dark:text-slate-200"
            >
              <div className="flex items-center gap-2">
                {theme === 'dark' ? (
                  <Sun className="w-4 h-4 text-amber-400" />
                ) : (
                  <Moon className="w-4 h-4 text-slate-700" />
                )}
                <span>Mode: {theme === 'dark' ? 'Night (Dark)' : 'Bright (Light)'}</span>
              </div>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300">
                {theme === 'dark' ? 'Tap for Light' : 'Tap for Dark'}
              </span>
            </button>
          </div>

          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 mt-2">
            <a
              href="tel:9849136933"
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-600 text-white font-semibold text-sm shadow-xs"
            >
              <Phone className="w-4 h-4" /> Direct Call Naveen Kumar (9849136933)
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
