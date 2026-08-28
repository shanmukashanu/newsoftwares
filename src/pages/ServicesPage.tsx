import React from 'react';
import {
  CheckCircle,
  PhoneCall,
  Clock,
} from 'lucide-react';
import { ServicesSection } from '../components/ServicesSection';
import { StaticFeatures } from '../components/StaticFeatures';

export const ServicesPage: React.FC = () => {
  const repairTiers = [
    {
      title: 'Laptop Chip-Level Motherboard Repair',
      time: 'Same Day - 24 Hours',
      features: [
        'Short circuit & power-on failure diagnostics',
        'BGA IC, mosfet & capacitor re-balling/soldering',
        'Liquid damage / coffee spill ultrasonic restoration',
        'Broken screen, hinge, and bezel chassis welding',
        'Internal cooling fan overhaul & premium thermal paste',
      ],
      badge: 'Popular Service',
    },
    {
      title: 'Printer Sales & Cartridge Refilling',
      time: 'Instant / 30 Minutes',
      features: [
        'Epson EcoTank & Canon InkJet head ultrasonic unclogging',
        'HP Laser / Canon laser toner cartridge refill',
        'Paper jam, pickup roller, & teflon sleeve replacement',
        'Logic board / power supply circuit repair',
        'Original bulk dye/pigment ink bottles & ribbon spares',
      ],
      badge: 'Quick Turnaround',
    },
    {
      title: '4G Solar Camera Field Setup',
      time: 'Scheduled On-Site',
      features: [
        'Field deployment for farms, orchards & godowns without Wi-Fi',
        'Continuous 24/7 battery charging via mono-crystalline solar panels',
        'Color night vision, siren sirens, and PIR motion detection',
        'Live multi-user smartphone viewing app setup',
        '1-Year on-site repair & replacement assistance',
      ],
      badge: 'Specialized',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 py-10 w-full max-w-full overflow-x-hidden transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 space-y-12 w-full">
        
        {/* Page Hero */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-extrabold uppercase tracking-widest text-blue-700 dark:text-blue-300 px-3.5 py-1.5 rounded-full bg-blue-100 dark:bg-blue-950 border border-blue-300 dark:border-blue-800 shadow-xs">
            Hindupuram's Premier Electronics Repair Center
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white">
            Master Chip-Level Repairs & Field Installations
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-300">
            From dead motherboards and cracked laptop screens to instant laser toner refilling and autonomous 4G solar surveillance.
          </p>
        </div>

        {/* Detailed Service Cards */}
        <ServicesSection />

        {/* Service Guarantee Tiers */}
        <div className="space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-black text-slate-900 dark:text-white">Workshop Capabilities & Turnaround</h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">All repairs are executed in our specialized lab at YTP Complex, Hindupuram.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {repairTiers.map((tier, idx) => (
              <div key={idx} className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 flex flex-col justify-between space-y-6 shadow-sm hover:shadow-md hover:border-slate-300 dark:hover:border-slate-700 transition-all">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                      {tier.badge}
                    </span>
                    <span className="text-xs text-slate-600 dark:text-slate-400 flex items-center gap-1 font-medium">
                      <Clock className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" /> {tier.time}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">{tier.title}</h3>

                  <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300 pt-2 border-t border-slate-200 dark:border-slate-800">
                    {tier.features.map((f, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="tel:9849136933"
                  className="w-full py-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 dark:hover:bg-emerald-900 text-emerald-800 dark:text-emerald-300 font-bold text-xs border border-emerald-300 dark:border-emerald-800 flex items-center justify-center gap-2 transition-colors shadow-xs cursor-pointer"
                >
                  <PhoneCall className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> Book Repair: 9849136933
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Facilities & Quality */}
        <StaticFeatures />

      </div>
    </div>
  );
};
