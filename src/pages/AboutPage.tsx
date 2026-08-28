import React from 'react';
import {
  MapPin,
  Phone,
  Clock,
  ExternalLink,
  ShieldCheck,
  Laptop,
  PhoneCall,
  MessageCircle,
  Building2,
  Navigation,
} from 'lucide-react';

export const AboutPage: React.FC = () => {
  const ownerName = 'Naveen Kumar';
  const phoneNumber = '9849136933';
  const shopAddress = 'YTP COMPLEX, Railway Station Rd, opposite PALLA RESIDENCEY, Mukkidipeta, Hindupuram, Andhra Pradesh 515201';
  const mapsLink = 'https://maps.app.goo.gl/PNR4TWBKFxrMQP2CA';

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 py-12 px-3 sm:px-6 lg:px-8 w-full max-w-full overflow-x-hidden transition-colors duration-200">
      <div className="max-w-7xl mx-auto space-y-12 w-full">
        
        {/* Page Hero */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100 dark:bg-blue-950 border border-blue-300 dark:border-blue-800 text-blue-900 dark:text-blue-300 text-xs font-bold uppercase tracking-wider shadow-xs">
            <Building2 className="w-4 h-4 text-blue-600 dark:text-blue-400" /> Trusted Local Computer & Electronics Store
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
            About Sri Naveen Electronics & Services
          </h1>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300">
            Providing Hindupuram and surrounding regions with high-grade certified refurbished laptops, printer sales & cartridge refilling, autonomous solar cameras, and master chip-level repair services.
          </p>
        </div>

        {/* Owner & Shop Location Highlights Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Owner Profile Card (5 cols) */}
          <div className="lg:col-span-5 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 flex flex-col justify-between shadow-sm space-y-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-blue-100/50 dark:bg-blue-900/20 rounded-full blur-3xl pointer-events-none" />
            
            <div className="space-y-6 relative z-10">
              {/* Badge & Avatar */}
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-cyan-600 flex items-center justify-center text-white shadow-md border-2 border-white dark:border-slate-800">
                  <Laptop className="w-10 h-10 text-white" />
                </div>
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600 dark:text-blue-400">
                    Proprietor & Master Engineer
                  </span>
                  <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                    {ownerName}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Sri Naveen Electronics</p>
                </div>
              </div>

              {/* Direct Contacts */}
              <div className="space-y-3 pt-2 border-t border-slate-200 dark:border-slate-800 text-sm">
                <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                  <span className="text-slate-600 dark:text-slate-400 text-xs font-semibold">Direct Mobile:</span>
                  <a
                    href={`tel:${phoneNumber}`}
                    id="about-owner-phone-btn"
                    className="text-emerald-700 dark:text-emerald-400 font-extrabold flex items-center gap-1.5 hover:underline cursor-pointer"
                  >
                    <Phone className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> +91 {phoneNumber}
                  </a>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1 text-xs">
                  <span className="text-slate-600 dark:text-slate-400 block font-semibold">Store Address:</span>
                  <p className="text-slate-800 dark:text-slate-200 leading-relaxed font-medium">
                    {shopAddress}
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Action Buttons */}
            <div className="space-y-3 pt-4 border-t border-slate-200 dark:border-slate-800 relative z-10">
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={`tel:${phoneNumber}`}
                  className="py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-xs transition-all cursor-pointer"
                >
                  <PhoneCall className="w-4 h-4 text-white" /> Call Now
                </a>
                <a
                  href={`https://wa.me/91${phoneNumber}?text=Hi%20Naveen%20Kumar,%20I%20am%20interested%20in%20your%20electronics%20sales%20and%20repair%20services.`}
                  target="_blank"
                  rel="noreferrer"
                  className="py-3 px-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800 hover:bg-emerald-100 dark:hover:bg-emerald-900 font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-xs cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> WhatsApp
                </a>
              </div>

              <a
                href={mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-xs transition-all cursor-pointer"
              >
                <Navigation className="w-4 h-4 text-white" /> Open Shop in Google Maps
                <ExternalLink className="w-3.5 h-3.5 text-white" />
              </a>
            </div>
          </div>

          {/* Map & Directions Container (7 cols) */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-sm">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white text-lg">
                  <MapPin className="w-5 h-5 text-rose-500" />
                  <span>Interactive Map & Store Directions</span>
                </div>
                <span className="text-xs px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-semibold">
                  Hindupuram, AP
                </span>
              </div>

              {/* Map Embed Card */}
              <div className="relative aspect-video sm:aspect-[16/9] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 shadow-inner group">
                <iframe
                  title="Sri Naveen Electronics Google Maps Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3869.6917637841193!2d77.4947!3d13.8285!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDQ5JzQyLjYiTiA3N8KwMjknNDAuOSJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
                  className="w-full h-full border-0 group-hover:scale-101 transition-all duration-300"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />

                <div className="absolute bottom-3 left-3 right-3 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md p-3 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-3 text-xs shadow-md">
                  <div className="truncate">
                    <p className="font-bold text-slate-900 dark:text-white truncate">Railway Station Rd (Opp. Palla Residency)</p>
                    <p className="text-slate-600 dark:text-slate-400 text-[11px] truncate">YTP Complex, Mukkidipeta</p>
                  </div>
                  <a
                    href={mapsLink}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3 py-1.5 rounded-lg bg-blue-600 text-white font-bold hover:bg-blue-700 shrink-0 flex items-center gap-1 shadow-xs cursor-pointer"
                  >
                    <span>Get Directions</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>

            {/* Operating Hours & Visit Perks */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-200 dark:border-slate-800 text-xs">
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1">
                <div className="flex items-center gap-1.5 text-amber-700 dark:text-amber-400 font-bold">
                  <Clock className="w-4 h-4 text-amber-600 dark:text-amber-400" /> Shop Timings
                </div>
                <p className="text-slate-800 dark:text-slate-200 font-medium">Monday to Saturday: 9:30 AM – 9:00 PM</p>
                <p className="text-slate-600 dark:text-slate-400">Sunday: 10:00 AM – 2:00 PM (Emergency)</p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1">
                <div className="flex items-center gap-1.5 text-blue-700 dark:text-blue-400 font-bold">
                  <ShieldCheck className="w-4 h-4 text-blue-600 dark:text-blue-400" /> In-Store Testing
                </div>
                <p className="text-slate-800 dark:text-slate-200 font-medium">Hands-on demo for all laptops & solar cameras.</p>
                <p className="text-slate-600 dark:text-slate-400">Instant battery & hardware verification.</p>
              </div>
            </div>

          </div>

        </div>

        {/* Our Expertise & Mission */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 space-y-8 shadow-sm">
          <div className="max-w-3xl space-y-3">
            <h3 className="text-2xl font-black text-slate-900 dark:text-white">
              Why Customers Rely on Sri Naveen Electronics
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              We started with a vision to eliminate substandard electronics and costly repair scams. Under the direct leadership of Naveen Kumar, every product is thoroughly inspected and tested before delivery, backed by real physical store warranty in Hindupuram.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 flex items-center justify-center font-bold">
                1
              </div>
              <h4 className="font-bold text-slate-900 dark:text-white text-base">Certified Refurbished Guarantee</h4>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Our refurbished laptops undergo intensive thermal benchmarks, battery life stress tests, and keyboard/screen audits.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 flex items-center justify-center font-bold">
                2
              </div>
              <h4 className="font-bold text-slate-900 dark:text-white text-base">Master Motherboard Restoration</h4>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Rather than replacing costly boards, our chip-level soldering lab repairs power ICs, mosfets, and capacitors at a fraction of the cost.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 flex items-center justify-center font-bold">
                3
              </div>
              <h4 className="font-bold text-slate-900 dark:text-white text-base">Field Solar Security Expertise</h4>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                We have deployed dozens of 4G solar camera systems across remote agricultural fields, poultry farms, and commercial buildings.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
