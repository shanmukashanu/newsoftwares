import React, { useState, useMemo } from 'react';
import {
  Search,
  Filter,
  SlidersHorizontal,
  Laptop,
  Printer,
  Camera,
  HardDrive,
  Cpu,
  Layers,
  Sparkles,
  Check,
  X,
  Package,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ProductCard } from '../components/ProductCard';

export const ProductsPage: React.FC = () => {
  const {
    products,
    productFilterCategory,
    setProductFilterCategory,
    productSearchTerm,
    setProductSearchTerm,
  } = useApp();

  const [selectedCondition, setSelectedCondition] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'discount'>('featured');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Dynamically compute categories list including any custom categories added by admin
  const categories = useMemo(() => {
    const defaultCategories: { id: string; label: string; icon: any }[] = [
      { id: 'All', label: 'All Products', icon: Layers },
      { id: 'Laptops Seconds/Refurbished', label: 'Refurbished Laptops', icon: Laptop },
      { id: 'Laptops New', label: 'Brand New Laptops', icon: Laptop },
      { id: 'Solar & CCTV Cameras', label: 'Solar & CCTV Cameras', icon: Camera },
      { id: 'Printers & Cartridges', label: 'Printers & Cartridges', icon: Printer },
      { id: 'Storage & Hardware', label: 'Hard Disks & SSDs', icon: HardDrive },
      { id: 'Computer & Laptop Accessories', label: 'Accessories & Spares', icon: Cpu },
      { id: 'Software & OS', label: 'Software & OS', icon: Sparkles },
    ];

    const knownIds = new Set(defaultCategories.map((c) => c.id.toLowerCase()));
    const customCats: { id: string; label: string; icon: any }[] = [];

    products.forEach((p) => {
      if (p.category && p.category.trim() && !knownIds.has(p.category.trim().toLowerCase())) {
        knownIds.add(p.category.trim().toLowerCase());
        customCats.push({
          id: p.category.trim(),
          label: p.category.trim(),
          icon: Package,
        });
      }
    });

    return [...defaultCategories, ...customCats];
  }, [products]);

  const conditions: { id: string; label: string }[] = [
    { id: 'All', label: 'All Conditions' },
    { id: 'New', label: 'Brand New' },
    { id: 'Refurbished', label: 'Refurbished (Certified)' },
    { id: 'Second Hand', label: 'Second Hand (Grade A+)' },
  ];

  // Filter & Sort Products
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      // Category filter
      if (productFilterCategory !== 'All' && p.category !== productFilterCategory) {
        return false;
      }
      // Condition filter
      if (selectedCondition !== 'All' && p.condition !== selectedCondition) {
        return false;
      }
      // In stock
      if (inStockOnly && !p.inStock) {
        return false;
      }
      // Search term
      if (productSearchTerm.trim()) {
        const query = productSearchTerm.toLowerCase();
        const matchName = p.name.toLowerCase().includes(query);
        const matchCategory = p.category.toLowerCase().includes(query);
        const matchDesc = p.description.toLowerCase().includes(query);
        const matchSpecs = p.specifications?.some((s) => s.toLowerCase().includes(query));
        if (!matchName && !matchCategory && !matchDesc && !matchSpecs) {
          return false;
        }
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.sellingPrice - b.sellingPrice;
      if (sortBy === 'price-desc') return b.sellingPrice - a.sellingPrice;
      if (sortBy === 'discount') {
        const discA = a.strikedPrice - a.sellingPrice;
        const discB = b.strikedPrice - b.sellingPrice;
        return discB - discA;
      }
      return 0; // featured/default order
    });
  }, [products, productFilterCategory, selectedCondition, inStockOnly, productSearchTerm, sortBy]);

  const clearFilters = () => {
    setProductFilterCategory('All');
    setSelectedCondition('All');
    setProductSearchTerm('');
    setSortBy('featured');
    setInStockOnly(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 py-8 px-4 sm:px-6 lg:px-8 transition-colors duration-200">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header Title & Search Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white flex items-center gap-2">
              <span>Electronics & Spares Store</span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300 font-bold border border-blue-200 dark:border-blue-800">
                {filteredProducts.length} Items
              </span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Verified electronics, refurbished laptops with warranty, and genuine accessories.
            </p>
          </div>

          {/* Search Bar */}
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="relative flex-1 md:w-80">
              <input
                type="text"
                id="products-page-search-input"
                placeholder="Search products, brands, specs..."
                value={productSearchTerm}
                onChange={(e) => setProductSearchTerm(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 focus:bg-white dark:focus:bg-slate-900 text-sm text-slate-900 dark:text-white pl-4 pr-10 py-3 rounded-xl border border-slate-300 dark:border-slate-700 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 placeholder:text-slate-400 dark:placeholder:text-slate-500 transition-all"
              />
              {productSearchTerm ? (
                <button
                  onClick={() => setProductSearchTerm('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4 text-slate-500 dark:text-slate-400" />
                </button>
              ) : (
                <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-blue-500 pointer-events-none" />
              )}
            </div>

            {/* Mobile Filter Button */}
            <button
              onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
              className="lg:hidden p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
              aria-label="Toggle Filters"
            >
              <SlidersHorizontal className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            </button>
          </div>
        </div>

        {/* Main Products Layout: Sidebar Filters + Products Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Sidebar Filter Column (3 cols) */}
          <aside className={`lg:col-span-3 space-y-6 ${mobileFilterOpen ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-6 sticky top-28 shadow-sm">
              
              {/* Header */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white text-sm">
                  <Filter className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <span>Filters</span>
                </div>
                {(productFilterCategory !== 'All' || selectedCondition !== 'All' || productSearchTerm || inStockOnly) && (
                  <button
                    onClick={clearFilters}
                    className="text-xs text-rose-600 dark:text-rose-400 hover:text-rose-700 dark:hover:text-rose-300 font-semibold cursor-pointer"
                  >
                    Reset All
                  </button>
                )}
              </div>

              {/* Category Filter */}
              <div className="space-y-2.5">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Categories
                </label>
                <div className="space-y-1">
                  {categories.map((cat) => {
                    const Icon = cat.icon;
                    const isSelected = productFilterCategory === cat.id;
                    const count = cat.id === 'All'
                      ? products.length
                      : products.filter((p) => p.category === cat.id).length;

                    return (
                      <button
                        key={cat.id}
                        id={`filter-cat-${cat.id.replace(/\s+/g, '-').toLowerCase()}`}
                        onClick={() => {
                          setProductFilterCategory(cat.id);
                          setMobileFilterOpen(false);
                        }}
                        className={`w-full text-left px-3 py-2.5 rounded-xl text-xs font-medium flex items-center justify-between transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-900 dark:text-blue-300 border border-blue-300 dark:border-blue-700 font-bold shadow-xs'
                            : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                        }`}
                      >
                        <div className="flex items-center gap-2 truncate">
                          <Icon className={`w-4 h-4 ${isSelected ? 'text-blue-600 dark:text-blue-400' : 'text-slate-500 dark:text-slate-400'}`} />
                          <span className="truncate">{cat.label}</span>
                        </div>
                        <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-mono">
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Condition Filter */}
              <div className="space-y-2.5 pt-2 border-t border-slate-200 dark:border-slate-800">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Item Condition
                </label>
                <div className="space-y-1">
                  {conditions.map((cond) => {
                    const isSelected = selectedCondition === cond.id;
                    return (
                      <button
                        key={cond.id}
                        onClick={() => {
                          setSelectedCondition(cond.id);
                          setMobileFilterOpen(false);
                        }}
                        className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium flex items-center justify-between transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-amber-50 dark:bg-amber-950/60 text-amber-900 dark:text-amber-300 border border-amber-300 dark:border-amber-700 font-bold'
                            : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                        }`}
                      >
                        <span>{cond.label}</span>
                        {isSelected && <Check className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Stock Filter */}
              <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
                <label className="flex items-center gap-2.5 cursor-pointer text-xs text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white select-none">
                  <input
                    type="checkbox"
                    checked={inStockOnly}
                    onChange={(e) => setInStockOnly(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-blue-600 focus:ring-0 cursor-pointer"
                  />
                  <span>Exclude Out of Stock items</span>
                </label>
              </div>

              {/* Help & Owner Contact Pill */}
              <div className="pt-2 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 space-y-1">
                <p className="font-semibold text-slate-900 dark:text-white">Looking for a specific model?</p>
                <p className="text-[11px]">Naveen Kumar can source any laptop or printer on request.</p>
                <a
                  href="tel:9849136933"
                  className="inline-block text-emerald-700 dark:text-emerald-400 font-bold hover:underline pt-1"
                >
                  Call +91 9849136933
                </a>
              </div>

            </div>
          </aside>

          {/* Right Products Content Grid (9 cols) */}
          <main className="lg:col-span-9 space-y-6">
            
            {/* Sorting & Active Filter Bar */}
            <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs shadow-xs">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-slate-500 dark:text-slate-400 font-medium">Sort By:</span>
                {[
                  { id: 'featured', label: 'Featured' },
                  { id: 'price-asc', label: 'Price: Low to High' },
                  { id: 'price-desc', label: 'Price: High to Low' },
                  { id: 'discount', label: 'Discount & Deals' },
                ].map((sortOption) => (
                  <button
                    key={sortOption.id}
                    onClick={() => setSortBy(sortOption.id as any)}
                    className={`px-3 py-1.5 rounded-lg font-medium transition-all cursor-pointer ${
                      sortBy === sortOption.id
                        ? 'bg-blue-600 dark:bg-blue-600 text-white font-bold shadow-xs'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {sortOption.label}
                  </button>
                ))}
              </div>

              <div className="text-slate-600 dark:text-slate-400 font-medium">
                Showing <strong className="text-slate-900 dark:text-white font-bold">{filteredProducts.length}</strong> of {products.length}
              </div>
            </div>

            {/* Products Grid */}
            {filteredProducts.length === 0 ? (
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-12 text-center space-y-4 shadow-sm">
                <Laptop className="w-16 h-16 text-indigo-400 mx-auto" />
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">No products found</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
                  We couldn't find any products matching your active filters or search terms. Try clearing some filters.
                </p>
                <button
                  onClick={clearFilters}
                  className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-sm cursor-pointer"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}

          </main>

        </div>

      </div>
    </div>
  );
};
