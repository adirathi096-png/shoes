import React, { useState, useEffect } from 'react';
import { StoreConfig, ShoeCategory } from '../types';
import { ShoppingBag, MessageSquare, Menu, X, Phone, Settings, Sparkles, ShieldCheck } from 'lucide-react';
import { buildWhatsAppInquiryUrl } from '../utils/whatsapp';

interface HeaderProps {
  config: StoreConfig;
  onOpenSettings: () => void;
  activeCategory: ShoeCategory;
  onSelectCategory: (cat: ShoeCategory) => void;
  savedItemCount?: number;
}

export const Header: React.FC<HeaderProps> = ({
  config,
  onOpenSettings,
  activeCategory,
  onSelectCategory,
  savedItemCount = 0
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const generalWhatsAppUrl = buildWhatsAppInquiryUrl(
    config.whatsappNumber,
    `Hi ${config.storeName}, I want to check availability of shoes at your outlet store.`,
    config.storeName
  );

  const navLinks = [
    { label: 'Home', href: '#home', onClick: () => onSelectCategory('all') },
    { label: 'Shoes', href: '#products', onClick: () => onSelectCategory('all') },
    { label: 'Branded Shoes', href: '#products', onClick: () => onSelectCategory('branded') },
    { label: 'Leather Collection', href: '#products', onClick: () => onSelectCategory('leather') },
    { label: 'About Us', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <>
      {/* Top Banner Notice */}
      <div className="bg-[#3D2B1F] text-[#E8E1D5] text-xs py-2 px-4 border-b border-[#2A1D15] font-medium">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 bg-[#8B4513] text-white text-[10px] px-2.5 py-0.5 rounded-full uppercase tracking-widest font-bold">
              <Sparkles className="w-3 h-3" /> Outlet Sale
            </span>
            <span>Up to 60% OFF on Genuine Leather & Branded Footwear</span>
          </div>

          <div className="flex items-center gap-4 text-[#D2B48C]">
            <div className="flex items-center gap-1.5 hover:text-white transition-colors">
              <ShieldCheck className="w-3.5 h-3.5 text-[#D2B48C]" />
              <span>100% Genuine Leather Guarantee</span>
            </div>
            <button
              onClick={onOpenSettings}
              className="flex items-center gap-1 text-[#D2B48C] hover:text-white underline underline-offset-2 transition-colors cursor-pointer"
            >
              <Settings className="w-3 h-3" />
              <span>Change Store/WhatsApp #</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-sm py-3 border-b border-[#E8E1D5]'
            : 'bg-[#FDFBF7]/90 backdrop-blur-sm py-4 border-b border-[#E8E1D5]/60'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo / Store Name */}
          <a href="#home" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-lg bg-[#8B4513] text-white flex items-center justify-center font-bold text-xl shadow-sm group-hover:scale-105 transition-transform italic">
              S
            </div>
            <div>
              <span className="font-heading font-extrabold text-xl sm:text-2xl text-[#3D2B1F] tracking-tight block leading-tight uppercase">
                {config.storeName}
              </span>
              <span className="text-[10px] font-bold tracking-widest text-[#8B4513] uppercase block -mt-0.5">
                Branded & Leather Outlet
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link, idx) => (
              <a
                key={idx}
                href={link.href}
                onClick={() => {
                  if (link.onClick) link.onClick();
                }}
                className={`px-3.5 py-2 rounded-lg text-xs uppercase tracking-wider font-bold transition-all ${
                  (link.label === 'Branded Shoes' && activeCategory === 'branded') ||
                  (link.label === 'Leather Collection' && activeCategory === 'leather') ||
                  (link.label === 'Shoes' && activeCategory === 'all')
                    ? 'bg-[#F5EFE6] text-[#8B4513] border border-[#8B4513]/30 font-extrabold'
                    : 'text-[#6B5A4B] hover:text-[#8B4513] hover:bg-[#F5EFE6]/60'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            <span className="text-xs font-semibold text-[#8B4513] bg-[#F5EFE6] px-3 py-1.5 rounded-full border border-[#E8E1D5] uppercase tracking-wider">
              EST. 1994
            </span>
            <a
              href={generalWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#25D366] hover:bg-[#128C7E] text-white font-bold text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition-all"
            >
              <MessageSquare className="w-4 h-4 fill-current" />
              <span>Shop on WhatsApp</span>
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex items-center gap-2 md:hidden">
            <a
              href={generalWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-emerald-600 text-white shadow-sm"
              aria-label="Shop on WhatsApp"
            >
              <MessageSquare className="w-4 h-4" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-stone-700 hover:bg-stone-100 focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-stone-200 px-4 pt-3 pb-6 space-y-3 animate-fade-in shadow-xl">
            <div className="flex flex-col space-y-1">
              {navLinks.map((link, idx) => (
                <a
                  key={idx}
                  href={link.href}
                  onClick={() => {
                    if (link.onClick) link.onClick();
                    setMobileMenuOpen(false);
                  }}
                  className="px-3 py-2.5 rounded-lg text-base font-medium text-stone-800 hover:bg-amber-50 hover:text-amber-900"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="pt-3 border-t border-stone-100 space-y-2">
              <div className="text-xs text-stone-500 font-medium px-1">
                Store Phone: <span className="font-semibold text-stone-900">{config.phoneDisplay}</span>
              </div>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenSettings();
                }}
                className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-stone-100 text-stone-800 text-xs font-semibold"
              >
                <Settings className="w-3.5 h-3.5" />
                <span>Configure WhatsApp / Store Details</span>
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
