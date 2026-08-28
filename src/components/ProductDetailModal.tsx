import React, { useState } from 'react';
import {
  X,
  ShoppingCart,
  Zap,
  ShieldCheck,
  Truck,
  Star,
  CheckCircle2,
  PhoneCall,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const ProductDetailModal: React.FC = () => {
  const { selectedProduct, setSelectedProduct, addToCart, setCurrentPage } = useApp();
  const [selectedImgIndex, setSelectedImgIndex] = useState(0);

  if (!selectedProduct) return null;

  const images = selectedProduct.images && selectedProduct.images.length > 0
    ? selectedProduct.images
    : ['https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=800&q=80'];

  const discountPercent = selectedProduct.strikedPrice > selectedProduct.sellingPrice
    ? Math.round(((selectedProduct.strikedPrice - selectedProduct.sellingPrice) / selectedProduct.strikedPrice) * 100)
    : 0;

  const handleBuyNow = () => {
    addToCart(selectedProduct, 1);
    setSelectedProduct(null);
    setCurrentPage('cart');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 dark:bg-black/80 backdrop-blur-sm overflow-y-auto animate-in fade-in duration-200">
      <div
        id="product-detail-modal"
        className="relative w-full max-w-4xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden my-8"
      >
        {/* Close Button */}
        <button
          onClick={() => setSelectedProduct(null)}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white border border-slate-300 dark:border-slate-700 transition-colors cursor-pointer"
          aria-label="Close Modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 p-6 sm:p-8">
          {/* Left: Gallery Column */}
          <div className="md:col-span-6 flex flex-col space-y-4">
            {/* Main Image */}
            <div className="relative aspect-[4/3] rounded-xl bg-slate-50 dark:bg-slate-800/60 overflow-hidden border border-slate-200 dark:border-slate-700 flex items-center justify-center p-4">
              <img
                src={images[selectedImgIndex] || images[0]}
                alt={selectedProduct.name}
                className="w-full h-full object-contain object-center"
              />

              {/* Condition Badge */}
              <div className="absolute top-3 left-3">
                <span
                  className={`px-3 py-1 rounded-md text-xs font-extrabold uppercase tracking-wider shadow-xs ${
                    selectedProduct.condition === 'Refurbished'
                      ? 'bg-amber-100 dark:bg-amber-950/80 text-amber-900 dark:text-amber-300 border border-amber-300 dark:border-amber-700'
                      : selectedProduct.condition === 'Second Hand'
                      ? 'bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-700'
                      : 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-900 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700'
                  }`}
                >
                  {selectedProduct.condition}
                </span>
              </div>
            </div>

            {/* Thumbnail Navigation */}
            {images.length > 1 && (
              <div className="flex items-center gap-2 overflow-x-auto pb-2">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImgIndex(idx)}
                    className={`relative w-16 h-16 rounded-lg bg-slate-50 dark:bg-slate-800 border-2 overflow-hidden shrink-0 transition-all cursor-pointer ${
                      idx === selectedImgIndex
                        ? 'border-slate-900 dark:border-blue-500 ring-2 ring-slate-900/20 dark:ring-blue-500/30'
                        : 'border-slate-200 dark:border-slate-700 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Direct Shop Support Banner */}
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-300 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-slate-900 dark:text-white">Have questions on this model?</span>
                <a
                  href="tel:9849136933"
                  className="text-emerald-700 dark:text-emerald-400 font-bold flex items-center gap-1 hover:underline"
                >
                  <PhoneCall className="w-3 h-3" /> 9849136933
                </a>
              </div>
              <p className="text-[11px] text-slate-600 dark:text-slate-400">
                Direct consultation with Naveen Kumar. In-store demo available at YTP Complex, Hindupuram.
              </p>
            </div>
          </div>

          {/* Right: Details Column */}
          <div className="md:col-span-6 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              {/* Category & Rating */}
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">{selectedProduct.category}</span>
                <div className="flex items-center gap-1 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 px-2 py-0.5 rounded text-emerald-800 dark:text-emerald-300 font-bold">
                  <Star className="w-3.5 h-3.5 fill-emerald-600 dark:fill-emerald-400 text-emerald-600 dark:text-emerald-400" />
                  <span>{selectedProduct.rating || 4.9}</span>
                  <span className="text-slate-500 dark:text-slate-400">({selectedProduct.reviewsCount || 35} reviews)</span>
                </div>
              </div>

              {/* Product Title */}
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white leading-tight">
                {selectedProduct.name}
              </h2>

              {/* Price Banner */}
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 flex items-baseline gap-3 flex-wrap">
                <span className="text-3xl font-black text-slate-900 dark:text-white">
                  ₹{selectedProduct.sellingPrice.toLocaleString('en-IN')}
                </span>
                {selectedProduct.strikedPrice > selectedProduct.sellingPrice && (
                  <span className="text-sm text-slate-400 dark:text-slate-500 line-through">
                    ₹{selectedProduct.strikedPrice.toLocaleString('en-IN')}
                  </span>
                )}
                {discountPercent > 0 && (
                  <span className="text-xs font-bold px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700">
                    Save {discountPercent}%
                  </span>
                )}
              </div>

              {/* Description */}
              <div className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                <p>{selectedProduct.description}</p>
              </div>

              {/* Specifications List */}
              {selectedProduct.specifications && selectedProduct.specifications.length > 0 && (
                <div className="space-y-1.5 pt-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Key Highlights & Specs
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-700 dark:text-slate-300">
                    {selectedProduct.specifications.map((spec, idx) => (
                      <li key={idx} className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Delivery Info */}
              <div className="pt-2 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 space-y-1">
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-slate-700 dark:text-slate-300" />
                  <span className="font-semibold text-slate-900 dark:text-white">Delivery Information:</span>
                  {selectedProduct.deliveryFeeApplicable === false ? (
                    <span className="text-emerald-700 dark:text-emerald-400 font-bold">100% Free Delivery</span>
                  ) : selectedProduct.customDeliveryFee ? (
                    <span className="text-amber-800 dark:text-amber-300 font-bold">Special Care Delivery: ₹{selectedProduct.customDeliveryFee}</span>
                  ) : (
                    <span className="text-slate-800 dark:text-slate-300">Free delivery on cart totals above ₹500 (Otherwise ₹100)</span>
                  )}
                </div>
                <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400 pl-6">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>Tested by Naveen Kumar • Warranty Card & Bill Included</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center gap-3">
              <button
                id="modal-add-cart-btn"
                onClick={() => {
                  addToCart(selectedProduct, 1);
                }}
                className="flex-1 py-3 px-4 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-sm border border-slate-300 dark:border-slate-700 flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <ShoppingCart className="w-4 h-4" /> Add to Cart
              </button>

              <button
                id="modal-buy-now-btn"
                onClick={handleBuyNow}
                className="flex-1 py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-700 text-white font-bold text-sm shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Zap className="w-4 h-4" /> Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
