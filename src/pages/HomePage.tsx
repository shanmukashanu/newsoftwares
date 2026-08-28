import React from 'react';
import { ArrowRight, Sparkles, Laptop } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { NoticeBanner } from '../components/NoticeBanner';
import { HeroSlider } from '../components/HeroSlider';
import { ProductCard } from '../components/ProductCard';
import { StaticFeatures } from '../components/StaticFeatures';
import { ServicesSection } from '../components/ServicesSection';

export const HomePage: React.FC = () => {
  const { products, setCurrentPage, setProductFilterCategory } = useApp();

  // Load only 6 products on the homepage as requested
  const featuredProducts = products.slice(0, 6);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col w-full max-w-full overflow-x-hidden transition-colors duration-200">
      {/* 1. Notices section below Navbar and above Hero */}
      <NoticeBanner />

      {/* 2. Hero Section with dynamic left sliding content and right sliding images container */}
      <HeroSlider />

      {/* 3. Featured Products Section (6 products) */}
      <section id="homepage-featured-products" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-100/80 dark:bg-amber-950/80 border border-amber-300 dark:border-amber-700 text-amber-900 dark:text-amber-300 text-xs font-bold uppercase tracking-wider shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" /> Handpicked Best Sellers
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
              Featured Laptops, Cameras & Spares
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 max-w-xl">
              Brand new, certified refurbished & second hand electronics tested for durability and peak performance.
            </p>
          </div>

          {/* View More Products Button */}
          <button
            id="view-all-products-top-btn"
            onClick={() => {
              setProductFilterCategory('All');
              setCurrentPage('products');
            }}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-bold text-sm transition-all duration-200 shadow-xs hover:shadow-md group shrink-0 cursor-pointer"
          >
            <span>View All Products</span>
            <ArrowRight className="w-4 h-4 text-slate-600 dark:text-slate-400 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* 6 Products Grid */}
        {featuredProducts.length === 0 ? (
          <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
            <Laptop className="w-12 h-12 text-indigo-500 mx-auto mb-3" />
            <p className="text-slate-600 dark:text-slate-400 font-medium">Loading products from inventory...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        {/* Bottom View More Button below 6 products */}
        <div className="mt-12 text-center">
          <button
            id="view-more-products-bottom-btn"
            onClick={() => {
              setProductFilterCategory('All');
              setCurrentPage('products');
            }}
            className="px-8 py-4 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-700 text-white font-black text-base shadow-md inline-flex items-center gap-3 transition-all duration-200 hover:scale-105 cursor-pointer"
          >
            <span>View All {products.length} Products & Filters</span>
            <ArrowRight className="w-5 h-5 text-white" />
          </button>
        </div>
      </section>

      {/* 4. Quality & Facilities Static Section */}
      <StaticFeatures />

      {/* 5. Services & Repair Section */}
      <ServicesSection />
    </div>
  );
};
