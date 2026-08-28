import React, { useState } from 'react';
import {
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  PhoneCall,
  MessageSquare,
  Clock,
  ExternalLink,
  Laptop,
  Loader2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { api } from '../lib/api';

export const ContactPage: React.FC = () => {
  const { socialLinks, showToast } = useApp();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    serviceType: 'Laptop Repair / Upgrade',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) {
      showToast('Please enter your name and phone number', 'error');
      return;
    }

    try {
      setIsSubmitting(true);
      await api.submitContact(formData);
      setIsSuccess(true);
      showToast('Inquiry sent successfully! Naveen Kumar will contact you shortly.', 'success');
      setFormData({
        name: '',
        phone: '',
        email: '',
        serviceType: 'Laptop Repair / Upgrade',
        message: '',
      });
    } catch (err: any) {
      showToast(err.message || 'Failed to submit message', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 py-12 px-3 sm:px-6 lg:px-8 w-full max-w-full overflow-x-hidden transition-colors duration-200">
      <div className="max-w-7xl mx-auto space-y-12 w-full">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-extrabold uppercase tracking-widest text-blue-700 dark:text-blue-300 px-3.5 py-1.5 rounded-full bg-blue-100 dark:bg-blue-950 border border-blue-300 dark:border-blue-800 shadow-xs">
            Get in Touch
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white">
            Contact & Service Booking
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Have a laptop issue, need printer cartridge refilling, or want a 4G solar camera demo? Send a message or reach Naveen Kumar directly.
          </p>
        </div>

        {/* Two-column layout: Form on Left/Right & Direct Contact Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Contact Form Column (7 cols) */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-6">
            <div className="space-y-1 pb-4 border-b border-slate-200 dark:border-slate-800">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                <span>Send Us an Inquiry</span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Fill in the form below and we will get back to you promptly with a diagnosis and quote.
              </p>
            </div>

            {isSuccess ? (
              <div className="p-8 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-800 text-center space-y-4 animate-in zoom-in-95">
                <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Inquiry Received!</h3>
                <p className="text-sm text-slate-700 dark:text-slate-300 max-w-md mx-auto">
                  Thank you! Naveen Kumar will review your request and call you back at your number shortly.
                </p>
                <button
                  onClick={() => setIsSuccess(false)}
                  className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs shadow-xs cursor-pointer"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" id="contact-inquiry-form">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name Input */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Your Full Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="contact-name-input"
                      required
                      placeholder="e.g. Ramesh Reddy"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-slate-50 dark:bg-slate-800 focus:bg-white dark:focus:bg-slate-900 text-slate-900 dark:text-white text-sm px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                    />
                  </div>

                  {/* Phone Input */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Mobile / Phone Number <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="tel"
                      id="contact-phone-input"
                      required
                      placeholder="e.g. 9849136933"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-slate-50 dark:bg-slate-800 focus:bg-white dark:focus:bg-slate-900 text-slate-900 dark:text-white text-sm px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Email Input */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Email Address (Optional)
                    </label>
                    <input
                      type="email"
                      id="contact-email-input"
                      placeholder="e.g. ramesh@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-slate-50 dark:bg-slate-800 focus:bg-white dark:focus:bg-slate-900 text-slate-900 dark:text-white text-sm px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                    />
                  </div>

                  {/* Service Selector */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Service / Product Needed
                    </label>
                    <select
                      id="contact-service-select"
                      value={formData.serviceType}
                      onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                      className="w-full bg-slate-50 dark:bg-slate-800 focus:bg-white dark:focus:bg-slate-900 text-slate-900 dark:text-white text-sm px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 cursor-pointer"
                    >
                      <option value="Laptop Repair / Chip-Level Service">Laptop Repair / Chip-Level Service</option>
                      <option value="Buy Refurbished / New Laptop">Buy Refurbished / New Laptop</option>
                      <option value="Printer Sales & Cartridge Refill">Printer Sales & Cartridge Refill</option>
                      <option value="4G Solar Camera Installation">4G Solar Camera Installation</option>
                      <option value="Hard Disk / SSD Upgrade / Spares">Hard Disk / SSD Upgrade / Spares</option>
                      <option value="Data Recovery / Software Installation">Data Recovery / Software Installation</option>
                      <option value="Other Query">Other General Query</option>
                    </select>
                  </div>
                </div>

                {/* Message Box */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Your Message / Problem Description
                  </label>
                  <textarea
                    id="contact-message-textarea"
                    rows={4}
                    placeholder="Describe your laptop model, printer issue, or the product you want to buy..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-slate-50 dark:bg-slate-800 focus:bg-white dark:focus:bg-slate-900 text-slate-900 dark:text-white text-sm px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 resize-none"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  id="contact-submit-btn"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-white" />
                      <span>Submitting Inquiry...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 text-white" /> Submit Inquiry to Naveen Kumar
                    </>
                  )}
                </button>
              </form>
            )}

            {/* Social Media Links Section Below Form */}
            <div className="pt-6 border-t border-slate-200 dark:border-slate-800 space-y-3">
              <div className="text-center sm:text-left">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Connect & Follow Us On Social Media
                </h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Tap any icon to open our channel directly:
                </p>
              </div>

              {/* Round Icon Type Buttons */}
              <div className="flex items-center justify-center sm:justify-start gap-4 flex-wrap pt-1">
                {socialLinks && socialLinks.length > 0 ? (
                  socialLinks.map((soc) => (
                    <a
                      key={soc.id}
                      id={`social-round-btn-${soc.id}`}
                      href={soc.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 rounded-full bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-400 flex items-center justify-center p-2 transition-all duration-200 hover:scale-110 shadow-sm group relative cursor-pointer"
                      title={soc.platform}
                      aria-label={soc.platform}
                    >
                      <img
                        src={soc.iconImage}
                        alt={soc.platform}
                        className="w-full h-full object-contain rounded-full"
                      />
                    </a>
                  ))
                ) : (
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    No social links configured yet. Admin can add them in the Admin Panel.
                  </div>
                )}
              </div>
            </div>

          </div>

          {/* Direct Shop & Owner Card Column (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Owner Info Box */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold shadow-sm">
                  <Laptop className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-black text-slate-900 dark:text-white">Naveen Kumar</h3>
                  <p className="text-xs text-blue-600 dark:text-blue-400 font-semibold">Sri Naveen Electronics & Services</p>
                </div>
              </div>

              <div className="space-y-4 text-xs text-slate-700 dark:text-slate-300">
                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                  <Phone className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-slate-500 dark:text-slate-400 font-medium block">Phone / Mobile:</span>
                    <a href="tel:9849136933" className="text-emerald-700 dark:text-emerald-400 font-extrabold text-sm hover:underline cursor-pointer">
                      +91 9849136933
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                  <MapPin className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-slate-500 dark:text-slate-400 font-medium block">Store Address:</span>
                    <p className="text-slate-800 dark:text-slate-200 font-medium leading-relaxed">
                      YTP COMPLEX, Railway Station Rd, opposite PALLA RESIDENCEY, Mukkidipeta, Hindupuram, Andhra Pradesh 515201
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                  <Clock className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-slate-500 dark:text-slate-400 font-medium block">Working Hours:</span>
                    <p className="text-slate-800 dark:text-slate-200 font-medium">Mon - Sat: 9:30 AM – 9:00 PM</p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2.5 pt-2">
                <a
                  href="tel:9849136933"
                  className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-xs transition-all cursor-pointer"
                >
                  <PhoneCall className="w-4 h-4 text-white" /> Direct Call 9849136933
                </a>

                <a
                  href="https://maps.app.goo.gl/PNR4TWBKFxrMQP2CA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 rounded-xl bg-blue-50 dark:bg-blue-950/60 hover:bg-blue-100 dark:hover:bg-blue-900 text-blue-900 dark:text-blue-300 font-bold text-xs border border-blue-200 dark:border-blue-800 flex items-center justify-center gap-2 transition-all shadow-xs cursor-pointer"
                >
                  <MapPin className="w-4 h-4 text-rose-500" /> Get Directions in Google Maps
                  <ExternalLink className="w-3.5 h-3.5 text-blue-700 dark:text-blue-400" />
                </a>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
