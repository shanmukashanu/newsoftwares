import React, { useState, useEffect } from 'react';
import { Megaphone, Sparkles, ChevronRight, ChevronLeft, AlertCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const NoticeBanner: React.FC = () => {
  const { notices } = useApp();
  const activeNotices = notices.filter((n) => n.active);

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (activeNotices.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % activeNotices.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [activeNotices.length]);

  if (activeNotices.length === 0) return null;

  const currentNotice = activeNotices[currentIndex] || activeNotices[0];

  return (
    <div
      id="homepage-notice-banner"
      className="bg-amber-50/90 dark:bg-amber-950/70 border-b border-amber-200/80 dark:border-amber-900/60 text-amber-950 dark:text-amber-200 font-medium text-xs sm:text-sm py-2 px-3 sm:px-4 shadow-xs relative overflow-hidden w-full max-w-full transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-3 w-full min-w-0">
        <div className="flex items-center gap-2 shrink-0">
          <span className="flex items-center gap-1 bg-amber-200/80 dark:bg-amber-900/80 text-amber-900 dark:text-amber-200 font-bold px-2 py-0.5 rounded text-[10px] sm:text-[11px] uppercase tracking-wider border border-amber-300 dark:border-amber-700">
            {currentNotice.type === 'offer' ? (
              <>
                <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-amber-700 dark:text-amber-300 animate-spin" /> Offer
              </>
            ) : currentNotice.type === 'alert' ? (
              <>
                <AlertCircle className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-rose-600 dark:text-rose-400" /> Notice
              </>
            ) : (
              <>
                <Megaphone className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-slate-700 dark:text-slate-300" /> Update
              </>
            )}
          </span>
        </div>

        <div className="flex-1 text-center sm:text-left truncate font-semibold text-amber-950 dark:text-amber-100 tracking-wide min-w-0 text-xs sm:text-sm">
          <span>{currentNotice.text}</span>
        </div>

        {activeNotices.length > 1 && (
          <div className="flex items-center gap-1 shrink-0">
            <button
              onClick={() => setCurrentIndex((prev) => (prev - 1 + activeNotices.length) % activeNotices.length)}
              className="p-1 rounded bg-amber-200/60 dark:bg-amber-900/60 hover:bg-amber-300/80 dark:hover:bg-amber-800 text-amber-900 dark:text-amber-200 transition-colors cursor-pointer"
              aria-label="Previous Notice"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <span className="text-[10px] font-bold px-1 text-amber-900 dark:text-amber-200">
              {currentIndex + 1}/{activeNotices.length}
            </span>
            <button
              onClick={() => setCurrentIndex((prev) => (prev + 1) % activeNotices.length)}
              className="p-1 rounded bg-amber-200/60 dark:bg-amber-900/60 hover:bg-amber-300/80 dark:hover:bg-amber-800 text-amber-900 dark:text-amber-200 transition-colors cursor-pointer"
              aria-label="Next Notice"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
