import React, { useState, useEffect } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Sparkles,
  ShieldCheck,
  Zap,
  CheckCircle2,
  Cpu,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const HeroSlider: React.FC = () => {
  const { heroSlides } = useApp();
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const slides = heroSlides.length > 0 ? heroSlides : [
    {
      id: 'default-hero',
      tag: 'NEW & REFURBISHED LAPTOPS',
      title: 'Top Brand Laptops, Seconds & Certified Refurbished',
      subtitle: 'HP, Dell, Lenovo, ASUS & Apple laptops with warranty, SSD upgrades, genuine OS and complete after-sales support in Hindupuram.',
      highlight: '',
      image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=1000&q=80',
      link: 'products',
      ctaText: '',
    }
  ];

  // Auto-slide every 5 seconds if not paused
  useEffect(() => {
    if (slides.length <= 1 || isPaused) return;
    const timer = setInterval(() => {
      setCurrentSlideIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length, isPaused]);

  const currentSlide = slides[currentSlideIndex] || slides[0];

  const handlePrev = () => {
    setCurrentSlideIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setCurrentSlideIndex((prev) => (prev + 1) % slides.length);
  };

  return (
    <div
      id="hero-slider-section"
      className="relative min-h-[440px] lg:min-h-[500px] w-full max-w-full overflow-hidden bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 dark:from-slate-950 dark:via-slate-900 dark:to-[#0B1120] border-b border-blue-800/40 dark:border-slate-800 flex items-center justify-center py-8 sm:py-12 px-3 sm:px-6 lg:px-8 select-none transition-colors duration-300"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Background Tech Vector & Pattern Layer matching sample image */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none w-full h-full">
        {/* Light Mode Tech Vector Graphics & Device Overlays */}
        <div className="absolute inset-0 dark:hidden opacity-35 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]" />
        
        {/* Tech Blueprint & Device Illustrations Overlay (Light Mode) */}
        <svg
          className="absolute inset-0 w-full h-full dark:hidden opacity-25 object-cover"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 600"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Subtle Isometric Laptops & Tech Elements */}
          <g stroke="#ffffff" strokeWidth="1.5" fill="none" opacity="0.6">
            {/* Gear 1 */}
            <circle cx="200" cy="180" r="35" strokeDasharray="6,4" />
            <circle cx="200" cy="180" r="18" />
            {/* Gear 2 */}
            <circle cx="260" cy="220" r="25" strokeDasharray="5,3" />
            <circle cx="260" cy="220" r="12" />
            {/* Cloud & Device Shapes */}
            <path d="M 850,150 Q 870,120 900,130 Q 930,120 950,150 Q 970,170 950,190 L 850,190 Z" />
            {/* Display Wireframe */}
            <rect x="750" y="240" width="180" height="120" rx="8" />
            <line x1="840" y1="360" x2="840" y2="390" />
            <line x1="800" y1="390" x2="880" y2="390" />
            {/* Circuit Nodes */}
            <circle cx="100" cy="420" r="4" fill="#ffffff" />
            <line x1="100" y1="420" x2="160" y2="420" />
            <line x1="160" y1="420" x2="190" y2="450" />
            <circle cx="190" cy="450" r="4" fill="#ffffff" />
            <circle cx="650" cy="100" r="3" fill="#ffffff" />
            <line x1="650" y1="100" x2="700" y2="100" />
            <line x1="700" y1="100" x2="730" y2="130" />
            <circle cx="730" cy="130" r="3" fill="#ffffff" />
          </g>
        </svg>

        {/* Dark Mode Background Elements */}
        <div className="absolute inset-0 hidden dark:block opacity-20 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:28px_28px]" />
        <div className="absolute inset-0 hidden dark:block bg-gradient-to-tr from-cyan-950/20 via-transparent to-blue-950/30" />

        {/* Ambient Gradient Lighting */}
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-400/20 dark:bg-blue-600/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-indigo-400/20 dark:bg-indigo-600/10 rounded-full blur-3xl" />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
          
          {/* Left Side: Pure Dynamic Sliding Content */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-3 sm:space-y-6 text-left transition-all duration-500 w-full min-w-0">
            {/* Tag Badge - Visible on PC/Desktop, hidden on mobile */}
            <div className="hidden md:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/20 dark:bg-slate-800/80 backdrop-blur-md border border-white/30 dark:border-slate-700 text-white dark:text-cyan-300 text-xs sm:text-sm font-bold tracking-wider uppercase w-fit shadow-xs">
              <Sparkles className="w-4 h-4 text-amber-300 dark:text-cyan-400 animate-pulse shrink-0" />
              <span className="truncate">{currentSlide.tag}</span>
            </div>

            {/* Slide Title - Hidden in mobile view, kept in PC/desktop view */}
            <h1 className="hidden md:block text-2xl sm:text-4xl md:text-5xl lg:text-5xl font-black text-white dark:text-slate-100 leading-tight tracking-tight break-words drop-shadow-xs">
              {currentSlide.title}
            </h1>

            {/* Slide Subtitle / Description - Visible across views */}
            <p className="text-blue-50 dark:text-slate-300 text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl font-normal">
              {currentSlide.subtitle}
            </p>

            {/* Trust Points Highlights - PERMANENT IN PC/DESKTOP VIEW, HIDDEN IN MOBILE VIEW as requested */}
            <div className="hidden md:flex flex-wrap items-center gap-3 sm:gap-6 pt-3 sm:pt-4 text-xs sm:text-sm text-blue-100 dark:text-slate-300 border-t border-white/20 dark:border-slate-800">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-300 dark:text-emerald-400 shrink-0" />
                <span className="font-medium">100% Tested & Verified</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-amber-300 dark:text-amber-400 shrink-0" />
                <span className="font-medium">Fast Same-Day Service</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-cyan-200 dark:text-indigo-400 shrink-0" />
                <span className="font-medium">Shop Warranty Provided</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Cpu className="w-4 h-4 text-sky-200 dark:text-cyan-400 shrink-0" />
                <span className="font-medium">Genuine Hardware & OS</span>
              </div>
            </div>
          </div>

          {/* Right Side: Sliding Image Container */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <div className="relative w-full max-w-lg aspect-[4/3] rounded-2xl overflow-hidden border-2 border-white/30 dark:border-slate-700 bg-white/10 dark:bg-slate-900/90 shadow-2xl backdrop-blur-md group">
              
              {/* Product Image */}
              <img
                key={currentSlide.id}
                src={currentSlide.image}
                alt={currentSlide.title}
                className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
              />

              {/* Tag/Title overlay inside card - Hidden on mobile, visible on desktop */}
              <div className="hidden md:block absolute top-4 left-4 z-10 bg-black/60 dark:bg-slate-900/90 backdrop-blur-md px-3 py-1 rounded-lg border border-white/20 dark:border-slate-700 text-white text-xs font-bold shadow-sm">
                {currentSlide.tag}
              </div>

              {/* Manual Prev / Next Buttons */}
              <button
                id="hero-slide-prev-btn"
                onClick={handlePrev}
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/90 dark:bg-slate-900/90 hover:bg-white dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 border border-white/40 dark:border-slate-700 shadow-md backdrop-blur-sm transition-all hover:scale-110 cursor-pointer"
                aria-label="Previous Slide"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                id="hero-slide-next-btn"
                onClick={handleNext}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/90 dark:bg-slate-900/90 hover:bg-white dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 border border-white/40 dark:border-slate-700 shadow-md backdrop-blur-sm transition-all hover:scale-110 cursor-pointer"
                aria-label="Next Slide"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Progress dots at bottom */}
              <div className="absolute bottom-3 left-0 right-0 flex items-center justify-center gap-2 z-10 bg-black/40 py-1.5 backdrop-blur-xs">
                {slides.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentSlideIndex(idx)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      idx === currentSlideIndex
                        ? 'w-8 bg-white'
                        : 'w-2 bg-white/50 hover:bg-white/80'
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
