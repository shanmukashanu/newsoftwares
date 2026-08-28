import React from 'react';
import {
  Laptop,
  Printer,
  Camera,
  HardDrive,
  Cpu,
  ShieldAlert,
  ArrowRight,
  CheckCircle,
  PhoneCall,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const ServicesSection: React.FC = () => {
  const { setCurrentPage, setProductFilterCategory } = useApp();

  const services = [
    {
      icon: Laptop,
      title: 'Laptop Sales & Chip-Level Repair',
      description: 'Brand new, certified refurbished & Grade-A second hand laptops (HP, Dell, Lenovo, ASUS, Apple). Motherboard chip repair, broken screen replacement, BGA IC soldering, hinge repair, and battery upgrades.',
      categoryFilter: 'Laptops Seconds/Refurbished',
      points: ['No Power / Short Circuit Fixing', 'Liquid Damage Recovery', 'Display & Keyboard Replacement', 'High-Speed SSD RAM Upgrades'],
      color: 'from-blue-600 to-cyan-600',
    },
    {
      icon: Printer,
      title: 'Printer Sales & Cartridge Refilling',
      description: 'Epson EcoTank, HP Laser, and Canon printers sales. Ultra-fast same-day cartridge toner refilling, printhead unclogging, paper feed roller repair, and logic board servicing.',
      categoryFilter: 'Printers & Cartridges',
      points: ['Laser Toner Refilling', 'InkTank Head Ultrasonic Cleaning', 'Teflon & Pickup Roller Repair', 'Original Bulk Ink Bottles'],
      color: 'from-amber-600 to-orange-600',
    },
    {
      icon: Camera,
      title: '4G Solar Cameras & CCTV Setup',
      description: 'Autonomous 4G SIM solar PTZ cameras (works without Wi-Fi or home electricity) for farms, agricultural lands, shops & godowns. Complete HD CCTV camera installation & remote mobile viewing.',
      categoryFilter: 'Solar & CCTV Cameras',
      points: ['360° Solar PTZ 4G SIM Cameras', 'Color Night Vision & PIR Alarms', 'Farms & Godown Field Setup', 'Multi-Channel DVR/NVR Wiring'],
      color: 'from-emerald-600 to-teal-600',
    },
    {
      icon: HardDrive,
      title: 'Storage Devices & Hardware Spares',
      description: 'External hard disks (1TB, 2TB), NVMe/SATA internal SSD upgrades for 10x faster computer speed, high-speed 3.2 USB pendrives, original chargers, and replacement batteries.',
      categoryFilter: 'Storage & Hardware',
      points: ['1TB / 2TB External Hard Drives', 'NVMe / SATA Solid State Drives', '64GB/128GB High-Speed OTG Drives', 'Original 65W/90W Laptop Adapters'],
      color: 'from-purple-600 to-indigo-600',
    },
    {
      icon: ShieldAlert,
      title: 'Data Recovery & Software Solutions',
      description: 'Corrupted hard disk data recovery, accidental deletion recovery, genuine Windows 11 installation, MS Office activation, licensed Antivirus software, and complete OS troubleshooting.',
      categoryFilter: 'Software & OS',
      points: ['Dead Hard Drive Data Extraction', 'Windows 10 / 11 Genuine OS', 'Tally & Accounting Setup', 'Fast Malware & Virus Removal'],
      color: 'from-rose-600 to-pink-600',
    },
    {
      icon: Cpu,
      title: 'Custom PC Assembly & Accessories',
      description: 'Custom desktop gaming & office PC builds, replacement monitors, mechanical keyboards, gaming mice, HDMI/VGA/Type-C cables, thermal paste re-application, and cooling fans.',
      categoryFilter: 'Computer & Laptop Accessories',
      points: ['Custom Desktop Workstations', 'Original Laptop Replacement Screens', 'Gaming & Office Keyboards', 'Thermal Overheating Diagnostics'],
      color: 'from-cyan-600 to-emerald-600',
    },
  ];

  const handleServiceSelect = (category: string) => {
    setProductFilterCategory(category);
    setCurrentPage('products');
  };

  return (
    <section id="services-showcase-section" className="py-16 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-600 dark:text-slate-400">
              Expertise & Offerings
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 dark:text-white">
              Sales, Repairs & Field Solutions
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl">
              From brand new & refurbished laptops to specialized solar camera field setups and chip-level motherboard restoration.
            </p>
          </div>

          <a
            href="tel:9849136933"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-800 hover:bg-emerald-100 dark:hover:bg-emerald-900 text-emerald-800 dark:text-emerald-300 font-bold text-sm transition-colors shrink-0 shadow-xs cursor-pointer"
          >
            <PhoneCall className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> Book Service: 9849136933
          </a>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((srv, idx) => {
            const Icon = srv.icon;
            return (
              <div
                key={idx}
                className="bg-slate-50/80 dark:bg-slate-800/70 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 flex flex-col justify-between hover:border-slate-300 dark:hover:border-slate-600 hover:shadow-md transition-all duration-200 group"
              >
                <div>
                  {/* Icon Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-slate-900 dark:bg-blue-600 flex items-center justify-center text-white shadow-xs">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-xs font-bold text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-800 px-2.5 py-1 rounded-full border border-slate-200 dark:border-slate-700 shadow-xs">
                      Service & Sales
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {srv.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                    {srv.description}
                  </p>

                  {/* Feature Points */}
                  <ul className="space-y-1.5 pt-2 border-t border-slate-200 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300 mb-6">
                    {srv.points.map((pt, pIdx) => (
                      <li key={pIdx} className="flex items-center gap-2">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer Action */}
                <button
                  onClick={() => handleServiceSelect(srv.categoryFilter)}
                  className="w-full py-2.5 px-4 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold text-xs border border-slate-300 dark:border-slate-600 flex items-center justify-center gap-2 transition-all shadow-xs cursor-pointer"
                >
                  <span>View Products & Spares</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
