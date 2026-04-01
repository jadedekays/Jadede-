import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Zap, TrendingUp, Award } from 'lucide-react';
import { Hero } from '../components/Hero';
import { ProductCard } from '../components/ProductCard';
import { PRODUCTS } from '../data';
import { useApp } from '../context/AppContext';

export const Home: React.FC = () => {
  const { setCurrentPage } = useApp();
  const featuredProducts = PRODUCTS.filter(p => p.isNew || p.isBestSeller).slice(0, 4);

  return (
    <div className="flex flex-col">
      <Hero />

      {/* Stats/Features Bar */}
      <section className="py-12 bg-white/5 border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex items-center gap-4 justify-center md:justify-start">
            <Zap size={32} className="text-brand-red" />
            <div>
              <h4 className="text-sm font-black uppercase tracking-tighter">Fast Drops</h4>
              <p className="text-xs text-white/40 font-bold uppercase tracking-widest">Limited stock weekly</p>
            </div>
          </div>
          <div className="flex items-center gap-4 justify-center">
            <TrendingUp size={32} className="text-brand-red" />
            <div>
              <h4 className="text-sm font-black uppercase tracking-tighter">Hype Culture</h4>
              <p className="text-xs text-white/40 font-bold uppercase tracking-widest">Global street aesthetic</p>
            </div>
          </div>
          <div className="flex items-center gap-4 justify-center md:justify-end">
            <Award size={32} className="text-brand-red" />
            <div>
              <h4 className="text-sm font-black uppercase tracking-tighter">Premium Fit</h4>
              <p className="text-xs text-white/40 font-bold uppercase tracking-widest">Engineered for comfort</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 max-w-7xl mx-auto px-4 w-full">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
          <div>
            <span className="text-brand-red text-xs font-black uppercase tracking-[0.3em] mb-2 block">Curated Selection</span>
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter leading-none">
              LATEST <br /> RELEASES
            </h2>
          </div>
          <button 
            onClick={() => setCurrentPage('shop')}
            className="flex items-center gap-2 text-sm font-black uppercase tracking-widest hover:text-brand-red transition-colors group"
          >
            View All Products
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Banner / Promotion */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=1920" 
            alt="Promo Banner" 
            className="w-full h-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-black via-brand-black/80 to-transparent" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <div className="max-w-xl">
            <h2 className="text-5xl md:text-7xl font-black mb-6 leading-[0.9] tracking-tighter">
              THE <br /> FULL SET <br /> EXPERIENCE
            </h2>
            <p className="text-lg text-white/60 mb-10 font-medium tracking-tight">
              Bundle your favorite hoodie with matching bottoms and save 20%. The ultimate drip, simplified.
            </p>
            <button 
              onClick={() => setCurrentPage('collections')}
              className="px-10 py-5 bg-brand-red text-white font-black uppercase tracking-widest text-sm hover:bg-white hover:text-brand-black transition-all duration-300"
            >
              Shop Tracksuit Sets
            </button>
          </div>
        </div>
      </section>

      {/* Social Proof / Influencers */}
      <section className="py-24 max-w-7xl mx-auto px-4 w-full">
        <div className="text-center mb-16">
          <span className="text-brand-red text-xs font-black uppercase tracking-[0.3em] mb-2 block">Community</span>
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter leading-none">
            DRIP IN THE WILD
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className="aspect-square bg-white/5 overflow-hidden group relative">
              <img 
                src={`https://images.unsplash.com/photo-${1500000000000 + i * 100000}?auto=format&fit=crop&q=80&w=400`} 
                alt={`Social ${i}`} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-brand-red/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-[10px] font-black uppercase tracking-widest">@manlikedrip</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
