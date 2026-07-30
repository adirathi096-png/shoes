import React from 'react';
import { ShoeCategory } from '../types';
import { ArrowRight, Sparkles, Shield, Footprints } from 'lucide-react';

interface CategoriesProps {
  onSelectCategory: (cat: ShoeCategory) => void;
  activeCategory: ShoeCategory;
}

export const Categories: React.FC<CategoriesProps> = ({ onSelectCategory, activeCategory }) => {
  const categories = [
    {
      id: 'leather' as ShoeCategory,
      title: 'Genuine Leather Shoes',
      subtitle: 'Handcrafted Full-Grain & Crust Leather Collection',
      tag: '100% Genuine Guarantee',
      startingPrice: '₹2,499',
      image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80',
      description: 'Oxfords, Brogues, Chelsea Boots, Monk Straps & Loafers engineered with Goodyear welted leather soles.',
      bgGradient: 'from-amber-950/80 via-stone-900/60 to-transparent',
      badgeColor: 'bg-amber-800 text-amber-100',
      icon: Shield
    },
    {
      id: 'branded' as ShoeCategory,
      title: 'Branded Shoes Outlet',
      subtitle: 'Original Sneakers, Running & Casual Athletics',
      tag: 'Clearance Discount Stock',
      startingPrice: '₹2,199',
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
      description: 'Nike, Adidas, Puma, New Balance & Urban Streetwear sneakers direct from authorized outlet inventory.',
      bgGradient: 'from-stone-950/80 via-stone-900/60 to-transparent',
      badgeColor: 'bg-emerald-800 text-emerald-100',
      icon: Footprints
    }
  ];

  return (
    <section id="categories" className="py-16 bg-[#FDFBF7] border-b border-[#E8E1D5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[#8B4513] font-bold text-xs tracking-widest uppercase bg-[#F5EFE6] px-3.5 py-1.5 rounded-full border border-[#E8E1D5]">
            Featured Collections
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#3D2B1F] mt-3 tracking-tight uppercase">
            Explore Shoe Categories
          </h2>
          <p className="text-[#6B5A4B] mt-2 text-sm sm:text-base">
            Handcrafted genuine leather originals or high-performance branded footwear clearance stock.
          </p>
        </div>

        {/* 2-Category Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isSelected = activeCategory === cat.id;

            return (
              <div
                key={cat.id}
                className={`group relative rounded-2xl overflow-hidden shadow-sm border transition-all duration-300 hover:shadow-xl ${
                  isSelected ? 'border-[#8B4513] ring-2 ring-[#8B4513]/30' : 'border-[#E8E1D5] hover:border-[#8B4513]'
                }`}
              >
                {/* Background Image Container */}
                <div className="relative h-[340px] sm:h-[380px] w-full overflow-hidden">
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  {/* Dark Gradient Overlay for legible typography */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-[#1A1A1A]/60 to-transparent" />

                  {/* Top Badge */}
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-md bg-[#8B4513] text-white">
                      <Icon className="w-3.5 h-3.5" />
                      {cat.tag}
                    </span>
                  </div>

                  {/* Price Tag */}
                  <div className="absolute top-4 right-4 bg-[#FDFBF7] border border-[#E8E1D5] px-3 py-1 rounded-xl shadow-md text-[#3D2B1F] text-xs font-bold uppercase tracking-wider">
                    From {cat.startingPrice}
                  </div>

                  {/* Card Content Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 text-white space-y-3">
                    <p className="text-xs font-bold text-[#D2B48C] uppercase tracking-widest">
                      {cat.subtitle}
                    </p>
                    <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-white tracking-tight uppercase">
                      {cat.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#E8E1D5] line-clamp-2 leading-relaxed">
                      {cat.description}
                    </p>

                    <div className="pt-2">
                      <a
                        href="#products"
                        onClick={() => onSelectCategory(cat.id)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FDFBF7] text-[#3D2B1F] hover:bg-[#8B4513] hover:text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md group-hover:px-6"
                      >
                        <span>Browse {cat.title}</span>
                        <ArrowRight className="w-4 h-4 text-[#8B4513] group-hover:text-white group-hover:translate-x-1 transition-all" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
