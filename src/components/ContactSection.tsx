import React, { useState } from 'react';
import { StoreConfig } from '../types';
import { MapPin, Phone, Mail, Clock, MessageSquare, Send, ExternalLink, ShieldCheck } from 'lucide-react';
import { buildWhatsAppInquiryUrl } from '../utils/whatsapp';

interface ContactSectionProps {
  config: StoreConfig;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ config }) => {
  const [customMsg, setCustomMsg] = useState('');

  const sendDirectInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    const url = buildWhatsAppInquiryUrl(
      config.whatsappNumber,
      customMsg || `Hi ${config.storeName}, I have a question regarding shoe stock and store location.`,
      config.storeName
    );
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const directCallUrl = `tel:${config.whatsappNumber}`;

  return (
    <section id="contact" className="py-16 md:py-20 bg-[#1A1A1A] text-[#E8E1D5] border-b border-[#3D2B1F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Outlet Location & Details */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="text-[#D2B48C] font-bold text-xs tracking-widest uppercase bg-[#8B4513]/30 px-3.5 py-1.5 rounded-full border border-[#8B4513]/50">
                Visit Our Outlet
              </span>
              <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-white mt-3 tracking-tight uppercase">
                Store Location & Contact
              </h2>
              <p className="text-[#E8E1D5]/80 text-sm mt-2">
                Have questions about shoe sizing, bulk pricing, or leather care? Reach out directly via WhatsApp or call us.
              </p>
            </div>

            <div className="space-y-4 pt-2">
              {/* Address */}
              <div className="p-4 bg-[#3D2B1F]/60 rounded-2xl border border-[#E8E1D5]/20 flex items-start gap-3">
                <div className="p-2.5 bg-[#8B4513] rounded-xl text-white shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white uppercase tracking-wider">Outlet Address</h4>
                  <p className="text-xs text-[#E8E1D5] mt-0.5">{config.address}</p>
                  <p className="text-xs text-[#D2B48C]">{config.city}</p>
                </div>
              </div>

              {/* Phone & WhatsApp */}
              <div className="p-4 bg-[#3D2B1F]/60 rounded-2xl border border-[#E8E1D5]/20 flex items-start gap-3">
                <div className="p-2.5 bg-[#25D366]/20 rounded-xl text-[#25D366] shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white uppercase tracking-wider">WhatsApp & Phone Number</h4>
                  <p className="text-xs font-mono text-[#25D366] mt-0.5 font-bold">{config.phoneDisplay}</p>
                  <p className="text-[11px] text-[#E8E1D5]/70">Available on WhatsApp 24/7 for order confirmations</p>
                </div>
              </div>

              {/* Store Timings */}
              <div className="p-4 bg-[#3D2B1F]/60 rounded-2xl border border-[#E8E1D5]/20 flex items-start gap-3">
                <div className="p-2.5 bg-[#8B4513] rounded-xl text-white shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white uppercase tracking-wider">Store Opening Hours</h4>
                  <p className="text-xs text-[#E8E1D5] mt-0.5">{config.openingHours}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Instant WhatsApp Quick Message Form */}
          <div className="lg:col-span-6 bg-[#3D2B1F] p-6 sm:p-8 rounded-2xl border border-[#E8E1D5]/20 shadow-2xl flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-[#25D366] font-bold text-xs uppercase tracking-wider mb-2">
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>Direct WhatsApp Inquiry</span>
              </div>
              <h3 className="font-heading font-extrabold text-2xl text-white uppercase">
                Send a Message
              </h3>
              <p className="text-xs text-[#E8E1D5]/80 mt-1">
                Type your question or requirement below. Clicking send will open WhatsApp with your message ready to send!
              </p>

              <form onSubmit={sendDirectInquiry} className="mt-6 space-y-4">
                <div>
                  <label className="block text-xs font-bold text-[#D2B48C] uppercase tracking-wider mb-1.5">
                    Your Question / Shoe Model Inquiry
                  </label>
                  <textarea
                    rows={4}
                    value={customMsg}
                    onChange={(e) => setCustomMsg(e.target.value)}
                    placeholder={`Hi ${config.storeName}, do you have UK size 9 in Italian Leather Oxfords available for delivery today?`}
                    className="w-full p-3.5 bg-[#1A1A1A] border border-[#E8E1D5]/30 rounded-xl text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#8B4513] placeholder:text-stone-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-full bg-[#25D366] hover:bg-[#128C7E] text-white font-bold text-xs uppercase tracking-wider shadow-lg flex items-center justify-center gap-2.5 transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message on WhatsApp</span>
                </button>
              </form>
            </div>

            <div className="mt-6 pt-4 border-t border-[#E8E1D5]/20 flex items-center justify-between text-xs text-[#E8E1D5]/70">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-4 h-4 text-[#25D366]" />
                <span>Direct Outlet Connection</span>
              </span>
              <a
                href={directCallUrl}
                className="text-[#D2B48C] hover:underline font-bold uppercase tracking-wider"
              >
                Call Store Directly
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
