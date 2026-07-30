import React from 'react';
import { StoreConfig } from '../types';
import { ShieldCheck, Sparkles, Award, ThumbsUp, CheckCircle2, MessageSquare } from 'lucide-react';
import { buildWhatsAppInquiryUrl } from '../utils/whatsapp';

interface AboutSectionProps {
  config: StoreConfig;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ config }) => {
  const whatsappUrl = buildWhatsAppInquiryUrl(
    config.whatsappNumber,
    `Hi ${config.storeName}, I want to know more about your genuine leather shoe crafting process and bulk ordering.`,
    config.storeName
  );

  return (
    <section id="about" className="py-16 md:py-24 bg-[#FDFBF7] border-b border-[#E8E1D5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Image Collage */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-xl border border-[#E8E1D5]">
                <img
                  src="https://images.unsplash.com/photo-1560343090-f0409e92791a?auto=format&fit=crop&w=1000&q=80"
                  alt="Genuine Leather Shoe Craftsmanship"
                  className="w-full h-[380px] sm:h-[420px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/80 via-transparent to-transparent" />
                
                <div className="absolute bottom-6 left-6 right-6 text-white p-4 rounded-2xl bg-[#3D2B1F]/90 backdrop-blur-md border border-[#E8E1D5]/20">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-[#8B4513] rounded-xl text-white">
                      <Award className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-heading font-bold text-base text-white uppercase tracking-wider">Genuine Leather Assurance</h4>
                      <p className="text-xs text-[#E8E1D5]">Each pair is inspected for grain consistency and durability.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Stat Card */}
              <div className="hidden sm:flex absolute -bottom-6 -right-6 bg-[#8B4513] text-white p-5 rounded-2xl shadow-xl border border-[#D2B48C]/30 items-center gap-4">
                <div className="text-3xl font-extrabold text-[#D2B48C]">100%</div>
                <div className="text-xs font-bold leading-tight uppercase tracking-wider">
                  Certified Full-Grain <br />
                  Leather Quality
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: About Content */}
          <div className="lg:col-span-6 space-y-6">
            
            <div>
              <span className="text-[#8B4513] font-bold text-xs tracking-widest uppercase bg-[#F5EFE6] px-3.5 py-1.5 rounded-full border border-[#E8E1D5]">
                Craftsmanship & Heritage
              </span>
              <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#3D2B1F] mt-3 tracking-tight uppercase">
                About {config.storeName}
              </h2>
            </div>

            <p className="text-base text-[#6B5A4B] leading-relaxed font-normal">
              At <strong className="text-[#3D2B1F] font-bold">{config.storeName}</strong>, we bridge the gap between high-end luxury craftsmanship and affordable outlet pricing. Our store specializes in two core pillars: <strong className="text-[#3D2B1F]">100% genuine handcrafted leather shoes</strong> built by master artisans using premium full-grain leather, and <strong className="text-[#3D2B1F]">100% authentic top-brand sneakers</strong> sourced directly from clearance inventory.
            </p>

            <p className="text-sm text-[#6B5A4B] leading-relaxed">
              Every leather Oxford, Brogue, Chelsea boot, and Penny loafer in our outlet is crafted with meticulous hand-stitching, breathable leather linings, and ergonomic footbeds designed for all-day comfort. We skip expensive retail storefront overheads and payment gateway commissions to pass maximum savings directly to you via straightforward <strong>WhatsApp ordering</strong>.
            </p>

            {/* Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-[#3D2B1F]">
                <CheckCircle2 className="w-5 h-5 text-[#8B4513] shrink-0" />
                <span>100% Genuine Full-Grain Leather</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-[#3D2B1F]">
                <CheckCircle2 className="w-5 h-5 text-[#8B4513] shrink-0" />
                <span>Authentic Branded Sneaker Deals</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-[#3D2B1F]">
                <CheckCircle2 className="w-5 h-5 text-[#8B4513] shrink-0" />
                <span>Instant WhatsApp Confirmation</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-[#3D2B1F]">
                <CheckCircle2 className="w-5 h-5 text-[#8B4513] shrink-0" />
                <span>Express Doorstep Delivery</span>
              </div>
            </div>

            {/* CTA */}
            <div className="pt-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#8B4513] hover:bg-[#A0522D] text-white font-bold text-xs uppercase tracking-wider shadow-md transition-all border border-[#D2B48C]/30"
              >
                <MessageSquare className="w-4 h-4 text-[#D2B48C] fill-current" />
                <span>Connect With Us On WhatsApp</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
