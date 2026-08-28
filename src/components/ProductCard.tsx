import React, { useState, useEffect } from 'react';
import { ShoppingCart, Star, Eye, Truck, Check, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import { Product } from '../types';
import { useApp } from '../context/AppContext';

interface ProductCardProps {
  product: Product;
  onViewDetails?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onViewDetails }) => {
  const { addToCart, setSelectedProduct, cart } = useApp();
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [addedAnimation, setAddedAnimation] = useState(false);

  const images = product.images && product.images.length > 0
    ? product.images
    : ['https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=600&q=80'];

  // Auto-slide images when hovering or periodically if multiple images exist
  useEffect(() => {
    if (images.length <= 1) return;
    let timer: any;
    if (isHovered) {
      timer = setInterval(() => {
        setActiveImageIndex((prev) => (prev + 1) % images.length);
      }, 2000);
    }
    return () => clearInterval(timer);
  }, [images.length, isHovered]);

  const discountPercent = product.strikedPrice > product.sellingPrice
    ? Math.round(((product.strikedPrice - product.sellingPrice) / product.strikedPrice) * 100)
    : 0;

  const isInCart = cart.some((item) => item.product.id === product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, 1);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 1500);
  };

  const handleCardClick = () => {
    if (onViewDetails) {
      onViewDetails(product);
    } else {
      setSelectedProduct(product);
    }
  };

  return (
    <div
      id={`product-card-${product.id}`}
      onClick={handleCardClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setActiveImageIndex(0);
      }}
      className="group relative bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-600 transition-all duration-200 flex flex-col justify-between overflow-hidden shadow-xs hover:shadow-md cursor-pointer"
    >
      {/* Top Image Container */}
      <div className="relative w-full aspect-[4/3] bg-slate-50 dark:bg-slate-800/60 overflow-hidden flex items-center justify-center p-2 border-b border-slate-100 dark:border-slate-800">
        
        {/* Product Image */}
        <img
          src={images[activeImageIndex] || images[0]}
          alt={product.name}
          className="w-full h-full object-contain object-center transform group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Condition & Offer Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5 z-10">
          <span
            className={`px-2 py-0.5 rounded-md text-[11px] font-bold tracking-wide shadow-xs ${
              product.condition === 'Refurbished'
                ? 'bg-amber-100 dark:bg-amber-950/80 text-amber-900 dark:text-amber-300 border border-amber-300 dark:border-amber-700'
                : product.condition === 'Second Hand'
                ? 'bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-700'
                : 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-900 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700'
            }`}
          >
            {product.condition}
          </span>

          {product.badge && (
            <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-800 dark:bg-slate-700 text-white shadow-xs flex items-center gap-1">
              <Sparkles className="w-2.5 h-2.5 text-amber-300" /> {product.badge}
            </span>
          )}
        </div>

        {/* Discount Badge */}
        {discountPercent > 0 && (
          <div className="absolute top-2.5 right-2.5 bg-rose-600 text-white font-extrabold text-xs px-2 py-0.5 rounded-md shadow-xs">
            {discountPercent}% OFF
          </div>
        )}

        {/* Multi-image indicators / dots */}
        {images.length > 1 && (
          <div className="absolute bottom-2 left-0 right-0 flex items-center justify-center gap-1.5 z-10">
            {images.map((_, idx) => (
              <span
                key={idx}
                className={`h-1.5 rounded-full transition-all duration-200 ${
                  idx === activeImageIndex ? 'w-4 bg-slate-800 dark:bg-white' : 'w-1.5 bg-slate-300 dark:bg-slate-600'
                }`}
              />
            ))}
          </div>
        )}

        {/* Manual Image Arrows on Hover */}
        {images.length > 1 && isHovered && (
          <>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setActiveImageIndex((prev) => (prev - 1 + images.length) % images.length);
              }}
              className="absolute left-1.5 top-1/2 -translate-y-1/2 p-1 rounded-full bg-white/90 dark:bg-slate-900/90 text-slate-800 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 shadow-sm transition-transform"
              aria-label="Previous Image"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setActiveImageIndex((prev) => (prev + 1) % images.length);
              }}
              className="absolute right-1.5 top-1/2 -translate-y-1/2 p-1 rounded-full bg-white/90 dark:bg-slate-900/90 text-slate-800 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 shadow-sm transition-transform"
              aria-label="Next Image"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </>
        )}
      </div>

      {/* Card Body */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div>
          {/* Category & Ratings */}
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1">
            <span className="truncate font-semibold text-slate-600 dark:text-slate-400 uppercase text-[10px] tracking-wider">{product.category}</span>
            <div className="flex items-center gap-1 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 px-1.5 py-0.5 rounded text-emerald-800 dark:text-emerald-300 font-bold text-[11px]">
              <span>{product.rating || 4.8}</span>
              <Star className="w-3 h-3 fill-emerald-600 dark:fill-emerald-400 text-emerald-600 dark:text-emerald-400" />
              <span className="text-slate-500 dark:text-slate-400 text-[10px]">({product.reviewsCount || 24})</span>
            </div>
          </div>

          {/* Product Name */}
          <h3 className="font-bold text-slate-900 dark:text-white text-base line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-snug">
            {product.name}
          </h3>

          {/* Key Specs / Description Bullets */}
          {product.specifications && product.specifications.length > 0 ? (
            <ul className="mt-2 space-y-1 text-xs text-slate-600 dark:text-slate-300">
              {product.specifications.slice(0, 3).map((spec, sIdx) => (
                <li key={sIdx} className="flex items-center gap-1.5 truncate">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-500 shrink-0" />
                  <span className="truncate">{spec}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 line-clamp-2">{product.description}</p>
          )}
        </div>

        {/* Pricing & Delivery Section */}
        <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
          {/* Price Block */}
          <div className="flex items-baseline gap-2 flex-wrap">
            <span className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
              ₹{product.sellingPrice.toLocaleString('en-IN')}
            </span>
            {product.strikedPrice > product.sellingPrice && (
              <span className="text-xs sm:text-sm text-slate-400 dark:text-slate-500 line-through">
                ₹{product.strikedPrice.toLocaleString('en-IN')}
              </span>
            )}
            {discountPercent > 0 && (
              <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                {discountPercent}% off
              </span>
            )}
          </div>

          {/* Delivery fee info */}
          <div className="flex items-center gap-1.5 text-[11px]">
            <Truck className="w-3.5 h-3.5 text-slate-600 dark:text-slate-400 shrink-0" />
            {product.deliveryFeeApplicable === false ? (
              <span className="text-emerald-700 dark:text-emerald-400 font-semibold">Free Delivery (Always)</span>
            ) : product.customDeliveryFee !== undefined && product.customDeliveryFee !== null && product.customDeliveryFee > 0 ? (
              <span className="text-amber-800 dark:text-amber-300 font-medium">Delivery: ₹{product.customDeliveryFee} (Special Care/Heavy)</span>
            ) : (
              <span className="text-slate-600 dark:text-slate-400">Free delivery on orders &gt; ₹500</span>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 pt-1">
            <button
              id={`add-to-cart-btn-${product.id}`}
              onClick={handleAddToCart}
              className={`flex-1 py-2.5 px-3 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all duration-200 shadow-xs cursor-pointer ${
                addedAnimation
                  ? 'bg-emerald-600 text-white'
                  : isInCart
                  ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-300 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700'
                  : 'bg-slate-900 hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-700 text-white'
              }`}
            >
              {addedAnimation ? (
                <>
                  <Check className="w-4 h-4" /> Added!
                </>
              ) : (
                <>
                  <ShoppingCart className="w-4 h-4" /> {isInCart ? 'In Cart (+1)' : 'Add to Cart'}
                </>
              )}
            </button>

            <button
              id={`quick-view-btn-${product.id}`}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedProduct(product);
              }}
              className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-700 transition-colors cursor-pointer"
              title="Quick View"
              aria-label="Quick View"
            >
              <Eye className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
