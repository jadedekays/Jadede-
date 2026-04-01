import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Filter, ChevronDown, SlidersHorizontal, Search } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { PRODUCTS } from '../data';
import { Category } from '../types';

export const Shop: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<Category | 'all'>('all');
  const [sortBy, setSortBy] = useState<'newest' | 'price-low' | 'price-high'>('newest');
  const [searchQuery, setSearchQuery] = useState('');

  const categories: { name: string; id: Category | 'all' }[] = [
    { name: 'All Drip', id: 'all' },
    { name: 'Hoodies', id: 'hoodies' },
    { name: 'Bottoms', id: 'bottoms' },
    { name: 'Full Sets', id: 'sets' },
    { name: 'Limited Drops', id: 'limited' },
  ];

  const filteredProducts = useMemo(() => {
    let result = PRODUCTS;

    if (activeCategory !== 'all') {
      result = result.filter(p => p.category === activeCategory);
    }

    if (searchQuery) {
      result = result.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (sortBy === 'price-low') {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result = [...result].sort((a, b) => b.price - a.price);
    }

    return result;
  }, [activeCategory, sortBy, searchQuery]);

  return (
    <div className="pt-24 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-none mb-4">
            THE SHOP
          </h1>
          <p className="text-white/40 font-medium tracking-tight">
            Browse our full collection of premium streetwear essentials.
          </p>
        </div>

        {/* Filters Bar */}
        <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between mb-12 sticky top-16 z-30 bg-brand-black/80 backdrop-blur-md py-4 border-b border-white/5">
          {/* Categories */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar w-full lg:w-auto pb-2 lg:pb-0">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-6 py-2 text-[10px] font-black uppercase tracking-widest whitespace-nowrap transition-all border ${
                  activeCategory === cat.id 
                    ? 'bg-white text-brand-black border-white' 
                    : 'bg-transparent text-white/60 border-white/10 hover:border-white/40'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Search & Sort */}
          <div className="flex items-center gap-4 w-full lg:w-auto">
            <div className="relative flex-1 lg:w-64">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
              <input 
                type="text" 
                placeholder="Search drip..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/5 border border-white/10 py-2 pl-10 pr-4 text-xs focus:outline-none focus:border-brand-red transition-colors"
              />
            </div>
            <div className="relative group">
              <button className="flex items-center gap-2 px-4 py-2 border border-white/10 text-[10px] font-black uppercase tracking-widest hover:border-white/40 transition-all">
                Sort By <ChevronDown size={14} />
              </button>
              <div className="absolute right-0 top-full mt-2 w-48 glass border border-white/10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                <button onClick={() => setSortBy('newest')} className="w-full text-left px-4 py-3 text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-colors">Newest</button>
                <button onClick={() => setSortBy('price-low')} className="w-full text-left px-4 py-3 text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-colors">Price: Low to High</button>
                <button onClick={() => setSortBy('price-high')} className="w-full text-left px-4 py-3 text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-colors">Price: High to Low</button>
              </div>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <AnimatePresence mode="popLayout">
          {filteredProducts.length > 0 ? (
            <motion.div 
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </motion.div>
          ) : (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-40 text-center"
            >
              <h3 className="text-2xl font-black uppercase tracking-tighter mb-4">No drip found</h3>
              <p className="text-white/40 mb-8">Try adjusting your filters or search query.</p>
              <button 
                onClick={() => {
                  setActiveCategory('all');
                  setSearchQuery('');
                }}
                className="px-8 py-4 bg-white text-brand-black font-black uppercase tracking-widest text-xs hover:bg-brand-red hover:text-white transition-all"
              >
                Clear All Filters
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
