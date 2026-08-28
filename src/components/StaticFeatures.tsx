import React from 'react';
import {
  ShieldCheck,
  Wrench,
  Truck,
  Cpu,
  Award,
  Zap,
} from 'lucide-react';

export const StaticFeatures: React.FC = () => {
  const features = [
    {
      icon: ShieldCheck,
      title: '100% Tested & Certified',
      description: 'Every new, refurbished, and second-hand device passes our 24-point hardware inspection before sale.',
      color: 'text-emerald-700 dark:text-emerald-400',
      bg: 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-800',
    },
    {
      icon: Cpu,
      title: 'Advanced Chip-Level Lab',
      description: 'Equipped with BGA rework stations, thermal cameras, and micro-soldering tools for motherboard repairs.',
      color: 'text-amber-700 dark:text-amber-400',
      bg: 'bg-amber-50 dark:bg-amber-950/60 border-amber-200 dark:border-amber-800',
    },
    {
      icon: Zap,
      title: 'Fast Same-Day Turnaround',
      description: 'Instant printer cartridge refilling, head cleaning, OS installation, and quick laptop diagnostic service.',
      color: 'text-blue-700 dark:text-blue-400',
      bg: 'bg-blue-50 dark:bg-blue-950/60 border-blue-200 dark:border-blue-800',
    },
    {
      icon: Truck,
      title: 'Free Local Delivery',
      description: 'Enjoy free delivery across Hindupuram on orders above ₹500, with safe protective packaging.',
      color: 'text-indigo-700 dark:text-indigo-400',
      bg: 'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-200 dark:border-indigo-800',
    },
    {
      icon: Award,
      title: 'Shop Warranty & Genuine Spares',
      description: 'We only supply authentic OEM parts, original laptop chargers, batteries, and branded storage drives.',
      color: 'text-amber-800 dark:text-amber-300',
      bg: 'bg-amber-50 dark:bg-amber-950/60 border-amber-200 dark:border-amber-800',
    },
    {
      icon: Wrench,
      title: 'Solar & CCTV Installation',
      description: 'Expert field setup for 4G SIM solar cameras and multi-channel CCTV surveillance for farms and shops.',
      color: 'text-teal-700 dark:text-teal-400',
      bg: 'bg-teal-50 dark:bg-teal-950/60 border-teal-200 dark:border-teal-800',
    },
  ];

  return (
    <section id="features-facilities-section" className="py-16 bg-slate-50 dark:bg-slate-950 border-y border-slate-200/80 dark:border-slate-800 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-slate-700 dark:text-slate-300 px-3 py-1 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xs">
            Why Choose Sri Naveen Electronics
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 dark:text-white">
            Quality Assurance & Workshop Facilities
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Hindupuram's trusted hub for electronics sales, certified refurbished laptops, and master chip-level repair services.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 shadow-xs hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 group"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 border ${feat.bg}`}>
                  <Icon className={`w-6 h-6 ${feat.color}`} />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {feat.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {feat.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Quick Workshop Stats Banner */}
        <div className="mt-12 p-5 sm:p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-6 shadow-sm w-full max-w-full">
          <div className="space-y-1 text-center md:text-left w-full min-w-0">
            <h4 className="text-base sm:text-lg font-black text-slate-900 dark:text-white break-words">
              Need immediate laptop or printer repair in Hindupuram?
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              Bring your device to YTP Complex (opposite Palla Residency) or request a pickup diagnostic.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-2.5 sm:gap-3 w-full md:w-auto shrink-0">
            <a
              href="tel:9849136933"
              className="w-full sm:w-auto justify-center px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-xs transition-all flex items-center gap-2 cursor-pointer"
            >
              Call Naveen: 9849136933
            </a>
            <a
              href="https://wa.me/919849136933?text=Hi%20Naveen,%20I%20need%20repair%20service%20for%20my%20laptop/printer."
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto justify-center px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs sm:text-sm border border-slate-300 dark:border-slate-700 transition-all text-center cursor-pointer"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
