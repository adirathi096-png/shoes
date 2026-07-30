import React, { useState, useMemo } from 'react';
import { Product, ShoeCategory, StoreConfig } from '../types';
import { ProductCard } from './ProductCard';
import { Search, SlidersHorizontal, Sparkles, Shield, Footprints } from 'lucide-react';

interface ProductGridProps {
  products: Product[];
  config: StoreConfig;
  activeCategory: ShoeCategory;
  onSelectCategory: (cat: ShoeCategory) => void;
  onQuickView: (product: Product) => void;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  config,
  activeCategory,
  onSelectCategory,
  onQuickView
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'rating'>('featured');
  const [maxPrice, setMaxPrice] = useState<number>(10000);

  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        const matchesCategory = activeCategory === 'all' || p.category === activeCategory;
        const matchesSearch =
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.material.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesPrice = p.price <= maxPrice;

        return matchesCategory && matchesSearch && matchesPrice;
      })
      .sort((a, b) => {
        if (sortBy === 'price-low') return a.price - b.price;
        if (sortBy === 'price-high') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        return 0;
      });
  }, [products, activeCategory, searchQuery, sortBy, maxPrice]);

  return (
    <section id="products" className="py-16 bg-[#FDFBF7] border-b border-[#E8E1D5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-[#8B4513] font-bold text-xs tracking-widest uppercase bg-[#F5EFE6] px-3.5 py-1.5 rounded-full border border-[#E8E1D5]">
            Outlet Inventory
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#3D2B1F] mt-3 tracking-tight uppercase">
            Our Shoe Collection
          </h2>
          <p className="text-[#6B5A4B] mt-2 text-sm sm:text-base">
            Click "Order on WhatsApp" under any shoe to confirm size availability and get direct dispatch.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-[#E8E1D5] mb-8 space-y-4">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E8E1D5] pb-4">
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => onSelectCategory('all')}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                  activeCategory === 'all'
                    ? 'bg-[#8B4513] text-white shadow-md'
                    : 'bg-[#F5EFE6] text-[#3D2B1F] hover:bg-[#E8E1D5]'
                }`}
              >
                All Shoes ({products.length})
              </button>

              <button
                onClick={() => onSelectCategory('leather')}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all ${
                  activeCategory === 'leather'
                    ? 'bg-[#8B4513] text-white shadow-md'
                    : 'bg-[#F5EFE6] text-[#3D2B1F] hover:bg-[#E8E1D5]'
                }`}
              >
                <Shield className="w-4 h-4 text-[#D2B48C]" />
                Genuine Leather ({products.filter(p => p.category === 'leather').length})
              </button>

              <button
                onClick={() => onSelectCategory('branded')}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all ${
                  activeCategory === 'branded'
                    ? 'bg-[#8B4513] text-white shadow-md'
                    : 'bg-[#F5EFE6] text-[#3D2B1F] hover:bg-[#E8E1D5]'
                }`}
              >
                <Footprints className="w-4 h-4 text-[#D2B48C]" />
                Branded Shoes ({products.filter(p => p.category === 'branded').length})
              </button>
            </div>

            <div className="text-xs text-[#6B5A4B] font-bold uppercase tracking-wider">
              Showing <span className="font-extrabold text-[#3D2B1F]">{filteredProducts.length}</span> items
            </div>
          </div>

          {/* Search & Sort Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
            
            {/* Search Input */}
            <div className="sm:col-span-7 relative">
              <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-stone-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by shoe name, brand (Nike, Oxford, Loafer...)"
                className="w-full pl-10 pr-4 py-2.5 bg-[#FDFBF7] border border-[#E8E1D5] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#8B4513] text-[#3D2B1F]"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-2.5 text-xs text-stone-400 hover:text-stone-700"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Sort Dropdown */}
            <div className="sm:col-span-5 flex items-center gap-2">
              <span className="text-xs font-bold uppercase text-[#6B5A4B] whitespace-nowrap">Sort By:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full py-2.5 px-3 bg-[#FDFBF7] border border-[#E8E1D5] rounded-xl text-xs sm:text-sm font-bold focus:outline-none focus:ring-2 focus:ring-[#8B4513] text-[#3D2B1F]"
              >
                <option value="featured">Featured Outlet Deals</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated First</option>
              </select>
            </div>

          </div>

        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                config={config}
                onQuickView={onQuickView}
              />
            ))}
          </div>
        ) : (
          <div className="py-16 text-center bg-white rounded-2xl border border-stone-200 p-8">
            <Search className="w-12 h-12 text-stone-300 mx-auto mb-3" />
            <h3 className="font-bold text-lg text-stone-900">No Shoes Found</h3>
            <p className="text-sm text-stone-500 mt-1 max-w-sm mx-auto">
              We couldn't find any shoe matching "{searchQuery}". Try searching for Oxford, Sneakers, Loafers or clear filters.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                onSelectCategory('all');
              }}
              className="mt-4 px-5 py-2.5 bg-amber-900 text-white font-bold text-xs rounded-xl hover:bg-amber-800 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
