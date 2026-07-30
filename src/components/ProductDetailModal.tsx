import React, { useState } from 'react';
import { Product, StoreConfig } from '../types';
import { X, MessageSquare, Star, ShieldCheck, Check, Sparkles, Truck, RefreshCw, Layers } from 'lucide-react';
import { buildWhatsAppOrderUrl } from '../utils/whatsapp';

interface ProductDetailModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  config: StoreConfig;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  isOpen,
  onClose,
  config
}) => {
  if (!isOpen || !product) return null;

  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[1] || product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState<string>(product.colors[0] || '');

  const whatsappUrl = buildWhatsAppOrderUrl(
    config.whatsappNumber,
    product.name,
    product.price,
    selectedSize,
    selectedColor,
    config.storeName
  );

  const discountPercent = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A1A1A]/80 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-3xl bg-[#FDFBF7] rounded-2xl shadow-2xl border border-[#E8E1D5] overflow-hidden my-8 max-h-[90vh] flex flex-col">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-[#F5EFE6] hover:bg-[#E8E1D5] text-[#3D2B1F] shadow-md transition-all cursor-pointer border border-[#E8E1D5]"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="overflow-y-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Left: Main Image */}
          <div className="space-y-4">
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-[#F5EFE6] border border-[#E8E1D5]">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.isLeather && (
                <div className="absolute top-3 left-3 bg-[#8B4513] text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1 shadow-md">
                  <ShieldCheck className="w-4 h-4 text-[#D2B48C]" />
                  100% Genuine Leather
                </div>
              )}
              {discountPercent > 0 && (
                <div className="absolute bottom-3 left-3 bg-[#8B4513] text-white px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider shadow-md border border-[#D2B48C]/40">
                  Save {discountPercent}% Today
                </div>
              )}
            </div>

            {/* Quality Badges */}
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-3 bg-[#F5EFE6] rounded-xl border border-[#E8E1D5] flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#8B4513]" />
                <span className="font-bold uppercase tracking-wider text-[#3D2B1F]">Express Delivery</span>
              </div>
              <div className="p-3 bg-[#F5EFE6] rounded-xl border border-[#E8E1D5] flex items-center gap-2">
                <RefreshCw className="w-4 h-4 text-[#8B4513]" />
                <span className="font-bold uppercase tracking-wider text-[#3D2B1F]">Easy Size Exchange</span>
              </div>
            </div>
          </div>

          {/* Right: Info & Specs */}
          <div className="space-y-5 flex flex-col justify-between">
            <div>
              <span className="text-xs uppercase tracking-widest font-extrabold text-[#8B4513]">
                {product.brand} • {product.category === 'leather' ? 'Genuine Leather' : 'Branded Sneaker'}
              </span>

              <h2 className="font-heading font-extrabold text-2xl text-[#3D2B1F] mt-1 uppercase">
                {product.name}
              </h2>

              {/* Rating */}
              <div className="flex items-center gap-2 mt-2">
                <div className="flex text-[#8B4513]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="text-xs font-bold text-[#3D2B1F]">{product.rating}</span>
                <span className="text-xs text-stone-400">({product.reviewCount} reviews)</span>
              </div>

              {/* Price */}
              <div className="mt-4 flex items-baseline gap-3">
                <span className="text-3xl font-extrabold text-[#3D2B1F]">
                  ₹{product.price.toLocaleString('en-IN')}
                </span>
                {product.originalPrice > product.price && (
                  <span className="text-base text-stone-400 line-through">
                    ₹{product.originalPrice.toLocaleString('en-IN')}
                  </span>
                )}
              </div>

              <p className="mt-3 text-xs sm:text-sm text-[#6B5A4B] leading-relaxed">
                {product.description}
              </p>

              {/* Material Spec */}
              <div className="mt-4 p-3 bg-[#F5EFE6] rounded-xl border border-[#E8E1D5] text-xs text-[#3D2B1F]">
                <span className="font-bold uppercase tracking-wider block mb-0.5 text-[#8B4513]">Material Specification:</span>
                <span>{product.material}</span>
              </div>

              {/* Key Features */}
              <div className="mt-4 space-y-1.5">
                <span className="text-xs font-bold text-[#3D2B1F] uppercase tracking-wider block mb-1">Highlights:</span>
                {product.features.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-[#6B5A4B]">
                    <Check className="w-3.5 h-3.5 text-[#25D366] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              {/* Size Selector */}
              <div className="mt-5">
                <label className="block text-xs font-bold text-[#3D2B1F] uppercase tracking-wider mb-2">
                  Select Size (UK Standard): <span className="text-[#8B4513] font-extrabold">{selectedSize}</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`px-3 py-2 rounded-lg text-xs font-bold uppercase transition-all ${
                        selectedSize === sz
                          ? 'bg-[#8B4513] text-white shadow-md'
                          : 'bg-[#F5EFE6] text-[#3D2B1F] border border-[#E8E1D5] hover:bg-[#E8E1D5]'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Direct WhatsApp Order CTA */}
            <div className="pt-4 border-t border-[#E8E1D5]">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full bg-[#25D366] hover:bg-[#128C7E] text-white font-bold text-xs uppercase tracking-wider shadow-lg hover:shadow-xl transition-all"
              >
                <MessageSquare className="w-5 h-5 fill-current text-white" />
                <span>Order Now on WhatsApp (₹{product.price.toLocaleString('en-IN')})</span>
              </a>
              <p className="text-[11px] text-center text-stone-500 mt-2">
                Opens WhatsApp with pre-filled product details. No registration or payment required.
              </p>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};
