import React, { useState } from 'react';
import { Product, StoreConfig } from '../types';
import { MessageSquare, Star, ShieldCheck, Eye, Check } from 'lucide-react';
import { buildWhatsAppOrderUrl } from '../utils/whatsapp';

interface ProductCardProps {
  product: Product;
  config: StoreConfig;
  onQuickView: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  config,
  onQuickView
}) => {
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
    <div className="bg-[#FDFBF7] rounded-2xl border border-[#E8E1D5] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden group">
      
      {/* Top Image Box */}
      <div className="relative aspect-[4/3] bg-[#F5EFE6] overflow-hidden cursor-pointer" onClick={() => onQuickView(product)}>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 items-center">
          {product.isLeather && (
            <span className="bg-[#8B4513] text-white text-[10px] uppercase tracking-wider font-bold px-2.5 py-1 rounded-full shadow-md flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-[#D2B48C]" />
              Genuine Leather
            </span>
          )}
          {discountPercent > 0 && (
            <span className="bg-[#8B4513] text-white text-[10px] uppercase font-extrabold px-2 py-1 rounded-full shadow-md border border-[#D2B48C]/40">
              {discountPercent}% OFF
            </span>
          )}
        </div>

        {/* Quick View Floating Eye Icon */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onQuickView(product);
          }}
          className="absolute bottom-3 right-3 p-2 bg-[#FDFBF7] hover:bg-white text-[#3D2B1F] rounded-full shadow-md hover:scale-110 transition-all border border-[#E8E1D5]"
          title="Quick View Details"
        >
          <Eye className="w-4 h-4" />
        </button>
      </div>

      {/* Card Details */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          {/* Brand & Category */}
          <div className="flex items-center justify-between text-xs font-semibold text-stone-500 mb-1">
            <span className="uppercase tracking-wider text-[#8B4513] font-extrabold">{product.brand}</span>
            <div className="flex items-center gap-1 text-[#8B4513]">
              <Star className="w-3.5 h-3.5 fill-[#8B4513] text-[#8B4513]" />
              <span className="text-[#3D2B1F] font-bold">{product.rating}</span>
              <span className="text-stone-400 font-normal">({product.reviewCount})</span>
            </div>
          </div>

          {/* Product Name */}
          <h3
            onClick={() => onQuickView(product)}
            className="font-heading font-bold text-base text-[#3D2B1F] line-clamp-1 hover:text-[#8B4513] transition-colors cursor-pointer uppercase"
          >
            {product.name}
          </h3>

          {/* Price Tag */}
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-extrabold text-xl text-[#3D2B1F]">
              ₹{product.price.toLocaleString('en-IN')}
            </span>
            {product.originalPrice > product.price && (
              <span className="text-xs text-stone-400 line-through">
                ₹{product.originalPrice.toLocaleString('en-IN')}
              </span>
            )}
            {product.discountBadge && (
              <span className="text-[10px] text-[#8B4513] bg-[#F5EFE6] border border-[#E8E1D5] px-2 py-0.5 rounded font-bold uppercase tracking-wider">
                {product.discountBadge}
              </span>
            )}
          </div>

          {/* Quick Size Pills */}
          <div className="mt-3">
            <label className="block text-[11px] font-bold text-[#6B5A4B] uppercase tracking-wider mb-1.5">
              Select Size: <span className="font-bold text-[#3D2B1F]">{selectedSize}</span>
            </label>
            <div className="flex flex-wrap gap-1.5">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`px-2.5 py-1 rounded-md text-xs font-bold uppercase transition-all ${
                    selectedSize === size
                      ? 'bg-[#8B4513] text-white shadow-sm'
                      : 'bg-[#F5EFE6] text-[#3D2B1F] border border-[#E8E1D5] hover:bg-[#E8E1D5]'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* WhatsApp Order Button under product */}
        <div className="pt-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-[#25D366] hover:bg-[#128C7E] text-white font-bold text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition-all"
          >
            <MessageSquare className="w-4 h-4 fill-current text-white" />
            <span>Order on WhatsApp</span>
          </a>
        </div>

      </div>
    </div>
  );
};
