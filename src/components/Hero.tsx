import React from 'react';
import { StoreConfig } from '../types';
import { MessageSquare, ArrowRight, ShieldCheck, Tag, Sparkles, Award } from 'lucide-react';
import { buildWhatsAppInquiryUrl } from '../utils/whatsapp';

interface HeroProps {
  config: StoreConfig;
  onExploreClick: () => void;
  onLeatherClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ config, onExploreClick, onLeatherClick }) => {
  const whatsappUrl = buildWhatsAppInquiryUrl(
    config.whatsappNumber,
    `Hi ${config.storeName}, I'm interested in viewing your genuine leather and branded shoe collection. Please share latest stock!`,
    config.storeName
  );

  return (
    <section id="home" className="relative overflow-hidden bg-[#1A1A1A] py-16 md:py-20 lg:py-24 border-b border-[#3D2B1F]">
      
      {/* Background Decorative Overlay */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=1600&auto=format&fit=crop')] opacity-25 bg-cover bg-center pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A] via-[#1A1A1A]/90 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Text Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Tag / Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#8B4513]/30 text-[#D2B48C] border border-[#8B4513]/50 text-xs font-bold uppercase tracking-widest">
              <Sparkles className="w-4 h-4 text-[#D2B48C]" />
              <span>Official Footwear Outlet</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#D2B48C]" />
              <span className="text-white">Outlet Special Deals</span>
            </div>

            {/* Headline */}
            <h1 className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-[1.12] uppercase">
              Step Into Style — <br />
              <span className="text-[#D2B48C]">
                Branded & Leather
              </span>
            </h1>

            {/* Tagline */}
            <p className="text-base sm:text-lg text-[#E8E1D5] max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              Exquisite craftsmanship meeting contemporary design. Genuine leather originals and top-tier branded shoes at direct outlet prices.
            </p>

            {/* Call to Actions */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-3.5 rounded-full bg-[#25D366] hover:bg-[#128C7E] text-white font-bold text-sm uppercase tracking-wider shadow-lg hover:shadow-xl hover:scale-105 transition-all group"
              >
                <MessageSquare className="w-5 h-5 fill-current text-white" />
                <span>Shop on WhatsApp</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#products"
                onClick={onLeatherClick}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#8B4513] hover:bg-[#A0522D] text-white font-bold text-sm uppercase tracking-wider shadow-md hover:shadow-lg transition-all border border-[#D2B48C]/30"
              >
                <span>Leather Collection</span>
              </a>
            </div>

            {/* Trust Highlights Grid */}
            <div className="pt-6 border-t border-[#3D2B1F] grid grid-cols-2 sm:grid-cols-3 gap-4 text-left">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-[#8B4513]/40 text-[#D2B48C]">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wide">100% Genuine</h4>
                  <p className="text-[11px] text-[#E8E1D5]/70">Full-grain leather quality</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-[#8B4513]/40 text-[#D2B48C]">
                  <Tag className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wide">Outlet Prices</h4>
                  <p className="text-[11px] text-[#E8E1D5]/70">Direct clearance stock</p>
                </div>
              </div>

              <div className="col-span-2 sm:col-span-1 flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-[#25D366]/20 text-[#25D366]">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wide">Instant Orders</h4>
                  <p className="text-[11px] text-[#E8E1D5]/70">Direct on WhatsApp</p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Hero Showcase Image / Banner */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Outer Decorative Frame */}
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-[#8B4513] via-[#D2B48C] to-[#3D2B1F] opacity-30 blur-xl"></div>
              
              <div className="relative bg-[#3D2B1F] p-3 rounded-2xl shadow-2xl border border-[#E8E1D5]/20 overflow-hidden group">
                <img
                  src="https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=1000&q=80"
                  alt="Crafted Leather Oxford Shoe"
                  className="w-full h-[360px] sm:h-[420px] object-cover rounded-xl group-hover:scale-105 transition-transform duration-700"
                />

                {/* Floating Tag Card 1 */}
                <div className="absolute top-6 left-6 bg-black/80 backdrop-blur-md px-3.5 py-2 rounded-xl shadow-lg border border-[#E8E1D5]/20 flex items-center gap-2.5 text-white">
                  <div className="w-3 h-3 rounded-full bg-[#25D366] animate-pulse" />
                  <div>
                    <p className="text-[10px] uppercase font-bold text-[#D2B48C]">Bestseller</p>
                    <p className="text-xs font-bold text-white">Hand-Stitched Oxford</p>
                  </div>
                </div>

                {/* Floating Tag Card 2 */}
                <div className="absolute bottom-6 right-6 bg-[#1A1A1A]/90 backdrop-blur-md text-white p-3 rounded-xl shadow-xl border border-[#3D2B1F] flex items-center gap-3">
                  <div className="p-2 bg-[#8B4513] text-white rounded-lg">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-[#D2B48C] font-bold tracking-wider block uppercase">Craftsmanship</span>
                    <span className="text-xs font-bold text-white">Goodyear Welted Leather</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
