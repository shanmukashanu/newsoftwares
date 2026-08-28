import React, { useState } from 'react';
import {
  Laptop,
  Phone,
  MapPin,
  Clock,
  ExternalLink,
  KeyRound,
  Code2,
  Globe,
  MessageSquare,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Footer: React.FC = () => {
  const { setCurrentPage, socialLinks, setProductFilterCategory } = useApp();
  const [isDevModalOpen, setIsDevModalOpen] = useState(false);

  const handleNav = (page: any, cat?: string) => {
    if (cat) {
      setProductFilterCategory(cat);
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-100/90 dark:bg-slate-950 text-slate-600 dark:text-slate-400 border-t border-slate-200 dark:border-slate-800 text-sm transition-colors duration-200">
      {/* Top Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Col 1: Shop Brand & Info (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-slate-900 dark:bg-blue-600 flex items-center justify-center text-white shadow-md border border-slate-700 dark:border-blue-500">
                <Laptop className="w-5 h-5" />
              </div>
              <div>
                <span className="font-extrabold text-xl text-slate-900 dark:text-white tracking-tight">
                  Sri Naveen Electronics
                </span>
                <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">Sales & Master Chip-Level Repair Lab</p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Your one-stop destination in Hindupuram for brand new, second-hand & certified refurbished laptops, printer sales & cartridge refilling, autonomous 4G SIM solar cameras, SSD upgrades, and master motherboard repairs.
            </p>

            {/* Owner badge */}
            <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 space-y-1 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-500 dark:text-slate-400">Proprietor:</span>
                <span className="font-bold text-slate-900 dark:text-white">Naveen Kumar</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500 dark:text-slate-400">Direct Contact:</span>
                <a href="tel:9849136933" className="font-bold text-emerald-700 dark:text-emerald-400 hover:underline">
                  +91 9849136933
                </a>
              </div>
            </div>

            {/* Social Links from Admin */}
            {socialLinks && socialLinks.length > 0 && (
              <div className="space-y-2 pt-2">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">Connect With Us:</span>
                <div className="flex items-center gap-3 flex-wrap">
                  {socialLinks.map((soc) => (
                    <a
                      key={soc.id}
                      href={soc.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 rounded-full bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 flex items-center justify-center p-1.5 transition-all hover:scale-105 shadow-xs"
                      title={soc.platform}
                    >
                      <img
                        src={soc.iconImage}
                        alt={soc.platform}
                        className="w-full h-full object-contain rounded-full"
                      />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Col 2: Quick Links (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-bold text-slate-900 dark:text-white text-xs uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => handleNav('home')}
                  className="hover:text-slate-900 dark:hover:text-white transition-colors text-left text-slate-600 dark:text-slate-400 cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('products')}
                  className="hover:text-slate-900 dark:hover:text-white transition-colors text-left text-slate-600 dark:text-slate-400 cursor-pointer"
                >
                  All Products
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('services')}
                  className="hover:text-slate-900 dark:hover:text-white transition-colors text-left text-slate-600 dark:text-slate-400 cursor-pointer"
                >
                  Repair Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('track')}
                  className="hover:text-amber-800 dark:hover:text-amber-300 transition-colors text-left font-semibold text-amber-700 dark:text-amber-400 cursor-pointer"
                >
                  Track Orders
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('about')}
                  className="hover:text-slate-900 dark:hover:text-white transition-colors text-left text-slate-600 dark:text-slate-400 cursor-pointer"
                >
                  About Owner & Shop
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('contact')}
                  className="hover:text-slate-900 dark:hover:text-white transition-colors text-left text-slate-600 dark:text-slate-400 cursor-pointer"
                >
                  Contact & Location
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('cart')}
                  className="hover:text-slate-900 dark:hover:text-white transition-colors text-left text-slate-600 dark:text-slate-400 cursor-pointer"
                >
                  Shopping Cart
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Categories (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-bold text-slate-900 dark:text-white text-xs uppercase tracking-wider">
              Categories
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => handleNav('products', 'Laptops Seconds/Refurbished')}
                  className="hover:text-slate-900 dark:hover:text-white transition-colors text-left truncate text-slate-600 dark:text-slate-400 cursor-pointer"
                >
                  Refurbished Laptops
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('products', 'Laptops New')}
                  className="hover:text-slate-900 dark:hover:text-white transition-colors text-left truncate text-slate-600 dark:text-slate-400 cursor-pointer"
                >
                  Brand New Laptops
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('products', 'Solar & CCTV Cameras')}
                  className="hover:text-slate-900 dark:hover:text-white transition-colors text-left truncate text-slate-600 dark:text-slate-400 cursor-pointer"
                >
                  4G Solar & CCTV Cameras
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('products', 'Printers & Cartridges')}
                  className="hover:text-slate-900 dark:hover:text-white transition-colors text-left truncate text-slate-600 dark:text-slate-400 cursor-pointer"
                >
                  Printers & Cartridges
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('products', 'Storage & Hardware')}
                  className="hover:text-slate-900 dark:hover:text-white transition-colors text-left truncate text-slate-600 dark:text-slate-400 cursor-pointer"
                >
                  Hard Disks & SSDs
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('products', 'Computer & Laptop Accessories')}
                  className="hover:text-slate-900 dark:hover:text-white transition-colors text-left truncate text-slate-600 dark:text-slate-400 cursor-pointer"
                >
                  Accessories & Spares
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Shop Location & Address (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-bold text-slate-900 dark:text-white text-xs uppercase tracking-wider">
              Shop Location
            </h4>
            <div className="space-y-2.5 text-xs text-slate-600 dark:text-slate-400">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-slate-700 dark:text-slate-300 shrink-0 mt-0.5" />
                <span>
                  YTP COMPLEX, Railway Station Rd, opposite PALLA RESIDENCEY, Mukkidipeta, Hindupuram, Andhra Pradesh 515201
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
                <a href="tel:9849136933" className="hover:text-emerald-800 dark:hover:text-emerald-300 font-bold text-slate-900 dark:text-white">
                  9849136933 (Naveen Kumar)
                </a>
              </div>
              <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                <Clock className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                <span>Open Mon - Sat: 9:30 AM - 9:00 PM</span>
              </div>

              <div className="pt-1">
                <a
                  href="https://maps.app.goo.gl/PNR4TWBKFxrMQP2CA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 font-semibold border border-slate-300 dark:border-slate-700 shadow-xs transition-colors cursor-pointer"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3 h-3 text-slate-500 dark:text-slate-400" />
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Bar with Copyright, Secret Admin Icon & Developer button */}
      <div className="border-t border-slate-200 dark:border-slate-800 bg-slate-200/50 dark:bg-slate-900/50 py-5 px-4 text-xs text-slate-600 dark:text-slate-400">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 flex-wrap justify-center sm:justify-start text-center sm:text-left">
            <span>© 2026 Sri Naveen Electronics & Services. All rights reserved.</span>
            
            {/* Secret Admin Icon right after all rights reserved */}
            <button
              id="secret-admin-link-btn"
              onClick={() => handleNav('admin')}
              className="p-1 text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 transition-colors opacity-70 hover:opacity-100 cursor-pointer inline-flex items-center"
              title="Admin Access"
              aria-label="Admin Portal"
            >
              <KeyRound className="w-3.5 h-3.5 inline-block text-slate-400 hover:text-slate-700 dark:hover:text-slate-200" />
            </button>
          </div>

          <div className="flex items-center gap-3">
            {/* Developer Button */}
            <button
              id="footer-developer-icon-btn"
              onClick={() => setIsDevModalOpen(true)}
              className="px-3 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 dark:hover:bg-emerald-900/80 border border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 transition-all cursor-pointer inline-flex items-center gap-1.5 font-bold shadow-xs"
              title="Click to view Developer Information"
              aria-label="Developer Information"
            >
              <Code2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
              <span className="text-xs font-black tracking-wide text-emerald-800 dark:text-emerald-300">
                Developer
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Developer Details Modal */}
      {isDevModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 dark:bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="max-w-md w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 relative animate-in zoom-in-95">
            {/* Close Button */}
            <button
              onClick={() => setIsDevModalOpen(false)}
              className="absolute top-5 right-5 p-1.5 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Header */}
            <div className="flex items-center gap-3.5 pb-3 border-b border-slate-200 dark:border-slate-800">
              <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 flex items-center justify-center border border-slate-300 dark:border-slate-700 shrink-0 shadow-xs">
                <Code2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Developer Details</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Application Engineering & Architecture</p>
              </div>
            </div>

            {/* Information List */}
            <div className="space-y-3.5 text-xs">
              {/* Developer Name */}
              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex items-center justify-between">
                <span className="text-slate-500 dark:text-slate-400 font-medium">developer:</span>
                <span className="font-bold text-slate-900 dark:text-white text-sm">E.Shanmuka</span>
              </div>

              {/* Contact Number */}
              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex items-center justify-between">
                <span className="text-slate-500 dark:text-slate-400 font-medium">contact:</span>
                <div className="flex items-center gap-2">
                  <a
                    href="tel:9515490871"
                    className="font-bold text-emerald-700 dark:text-emerald-400 hover:underline flex items-center gap-1"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>9515490871</span>
                  </a>
                  <a
                    href="https://wa.me/919515490871"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-200 dark:hover:bg-emerald-900 text-[10px] font-bold inline-flex items-center gap-0.5"
                  >
                    <MessageSquare className="w-2.5 h-2.5" />
                    WhatsApp
                  </a>
                </div>
              </div>

              {/* Website */}
              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex items-center justify-between">
                <span className="text-slate-500 dark:text-slate-400 font-medium">website:</span>
                <a
                  href="https://shanmuka.online"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-slate-900 dark:text-blue-400 hover:underline inline-flex items-center gap-1 text-sm"
                >
                  <Globe className="w-3.5 h-3.5 text-slate-600 dark:text-slate-400" />
                  <span>shanmuka.online</span>
                  <ExternalLink className="w-3 h-3 ml-0.5 text-slate-400" />
                </a>
              </div>
            </div>

            {/* Action buttons */}
            <div className="pt-2 flex items-center gap-3">
              <a
                href="https://shanmuka.online"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2.5 px-4 rounded-xl bg-slate-900 dark:bg-blue-600 hover:bg-slate-800 dark:hover:bg-blue-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors shadow-xs"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>Visit Website</span>
              </a>
              <button
                type="button"
                onClick={() => setIsDevModalOpen(false)}
                className="py-2.5 px-4 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold border border-slate-300 dark:border-slate-700 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
