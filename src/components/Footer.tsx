import React from 'react';
import { StoreConfig, ShoeCategory } from '../types';
import { MessageSquare, Phone, MapPin, Mail, Settings, ShieldCheck, Heart } from 'lucide-react';
import { buildWhatsAppInquiryUrl } from '../utils/whatsapp';

interface FooterProps {
  config: StoreConfig;
  onOpenSettings: () => void;
  onSelectCategory: (cat: ShoeCategory) => void;
}

export const Footer: React.FC<FooterProps> = ({ config, onOpenSettings, onSelectCategory }) => {
  const whatsappUrl = buildWhatsAppInquiryUrl(config.whatsappNumber, `Hi ${config.storeName}, I have a general query.`, config.storeName);

  return (
    <footer className="bg-[#1A1A1A] text-[#E8E1D5] pt-16 pb-12 border-t border-[#3D2B1F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#8B4513] text-white flex items-center justify-center font-bold text-xl shadow-md italic">
                S
              </div>
              <span className="font-heading font-extrabold text-2xl text-white tracking-tight uppercase">
                {config.storeName}
              </span>
            </div>

            <p className="text-xs text-[#E8E1D5]/80 leading-relaxed max-w-sm">
              Your trusted shoe outlet for 100% genuine handcrafted leather shoes and authentic clearance branded footwear. Straightforward ordering directly through WhatsApp.
            </p>

            <div className="pt-2 flex items-center gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-[#25D366] hover:bg-[#128C7E] text-white rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-md transition-all"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>WhatsApp Order</span>
              </a>

              <button
                onClick={onOpenSettings}
                className="px-3.5 py-2 bg-[#3D2B1F] hover:bg-[#8B4513] border border-[#E8E1D5]/20 rounded-full text-xs font-bold uppercase tracking-wider text-[#D2B48C] hover:text-white transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <Settings className="w-3.5 h-3.5 text-[#D2B48C]" />
                <span>Change Store Config</span>
              </button>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">Navigation</h4>
            <ul className="space-y-2 text-xs uppercase tracking-wider font-semibold">
              <li><a href="#home" className="hover:text-[#D2B48C] transition-colors">Home</a></li>
              <li>
                <a
                  href="#products"
                  onClick={() => onSelectCategory('all')}
                  className="hover:text-[#D2B48C] transition-colors"
                >
                  All Shoes
                </a>
              </li>
              <li>
                <a
                  href="#products"
                  onClick={() => onSelectCategory('leather')}
                  className="hover:text-[#D2B48C] transition-colors"
                >
                  Leather Shoes
                </a>
              </li>
              <li>
                <a
                  href="#products"
                  onClick={() => onSelectCategory('branded')}
                  className="hover:text-[#D2B48C] transition-colors"
                >
                  Branded Shoes
                </a>
              </li>
              <li><a href="#about" className="hover:text-[#D2B48C] transition-colors">About Craftsmanship</a></li>
              <li><a href="#contact" className="hover:text-[#D2B48C] transition-colors">Store Location</a></li>
            </ul>
          </div>

          {/* Col 3: Categories */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">Shoe Specialties</h4>
            <ul className="space-y-2 text-xs text-[#E8E1D5]/70">
              <li>Full-Grain Italian Oxfords</li>
              <li>Handstitched Chelsea Boots</li>
              <li>Classic Wingtip Brogues</li>
              <li>Genuine Leather Loafers</li>
              <li>Nike & Adidas Outlet Clearance</li>
              <li>Chunky Streetwear Sneakers</li>
            </ul>
          </div>

          {/* Col 4: Store Contact */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">Outlet Details</h4>
            <div className="space-y-2 text-xs text-[#E8E1D5]/80">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#D2B48C] shrink-0 mt-0.5" />
                <span>{config.address}, {config.city}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#25D366] shrink-0" />
                <span className="font-mono text-[#25D366] font-bold">{config.phoneDisplay}</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#D2B48C] shrink-0" />
                <span>{config.email}</span>
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#3D2B1F] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E8E1D5]/60">
          <p>
            © {new Date().getFullYear()} <strong className="text-[#D2B48C] font-bold">{config.storeName}</strong>. All rights reserved.
          </p>

          <div className="flex items-center gap-1 text-[#E8E1D5]">
            <ShieldCheck className="w-4 h-4 text-[#D2B48C]" />
            <span>100% Genuine Leather & Authentic Branded Footwear</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
