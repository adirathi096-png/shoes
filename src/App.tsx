import React, { useState, useEffect } from 'react';
import { StoreConfig, Product, ShoeCategory } from './types';
import { INITIAL_STORE_CONFIG, SAMPLE_PRODUCTS } from './data/products';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Categories } from './components/Categories';
import { ProductGrid } from './components/ProductGrid';
import { ProductDetailModal } from './components/ProductDetailModal';
import { AboutSection } from './components/AboutSection';
import { Testimonials } from './components/Testimonials';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { StoreSettingsModal } from './components/StoreSettingsModal';
import { FloatingWhatsAppBtn } from './components/FloatingWhatsAppBtn';

export default function App() {
  const [storeConfig, setStoreConfig] = useState<StoreConfig>(() => {
    try {
      const saved = localStorage.getItem('solecraft_store_config');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Failed to load store config', e);
    }
    return INITIAL_STORE_CONFIG;
  });

  const [activeCategory, setActiveCategory] = useState<ShoeCategory>('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const handleSaveConfig = (newConfig: StoreConfig) => {
    setStoreConfig(newConfig);
    try {
      localStorage.setItem('solecraft_store_config', JSON.stringify(newConfig));
    } catch (e) {
      console.error('Failed to save store config', e);
    }
  };

  const handleCategorySelect = (category: ShoeCategory) => {
    setActiveCategory(category);
    // Smooth scroll to products section
    const el = document.getElementById('products');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 flex flex-col font-sans">
      
      {/* Header */}
      <Header
        config={storeConfig}
        onOpenSettings={() => setSettingsOpen(true)}
        activeCategory={activeCategory}
        onSelectCategory={handleCategorySelect}
      />

      <main className="flex-1">
        {/* Hero Banner */}
        <Hero
          config={storeConfig}
          onExploreClick={() => handleCategorySelect('all')}
          onLeatherClick={() => handleCategorySelect('leather')}
        />

        {/* Categories Showcase */}
        <Categories
          activeCategory={activeCategory}
          onSelectCategory={handleCategorySelect}
        />

        {/* Product Grid */}
        <ProductGrid
          products={SAMPLE_PRODUCTS}
          config={storeConfig}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          onQuickView={(p) => setSelectedProduct(p)}
        />

        {/* About Section */}
        <AboutSection config={storeConfig} />

        {/* Testimonials */}
        <Testimonials />

        {/* Location & Contact Section */}
        <ContactSection config={storeConfig} />
      </main>

      {/* Footer */}
      <Footer
        config={storeConfig}
        onOpenSettings={() => setSettingsOpen(true)}
        onSelectCategory={handleCategorySelect}
      />

      {/* Floating Action WhatsApp Button */}
      <FloatingWhatsAppBtn config={storeConfig} />

      {/* Product Quick View Modal */}
      <ProductDetailModal
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
        config={storeConfig}
      />

      {/* Store & Phone Configuration Modal */}
      <StoreSettingsModal
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        config={storeConfig}
        onSave={handleSaveConfig}
      />

    </div>
  );
}
