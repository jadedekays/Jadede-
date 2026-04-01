import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Hero: React.FC = () => {
  const { setCurrentPage } = useApp();

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden pt-16">
      {/* Background Image with Parallax/Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&q=80&w=1920" 
          alt="Streetwear Hero" 
          className="w-full h-full object-cover object-center opacity-40 scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-brand-black/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="inline-block px-4 py-1 bg-brand-red text-white text-[10px] font-black uppercase tracking-[0.3em] mb-6 animate-pulse">
            New Drop: Spring '26
          </span>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black mb-6 leading-[0.85] tracking-tighter">
            STEP INTO <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white/80 to-white/50">
              REAL DRIP
            </span>
          </h1>
          <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-10 font-medium tracking-tight">
            Premium tracksuits engineered for the streets. Inspired by global aesthetics, built for everyday flex.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={() => setCurrentPage('shop')}
              className="w-full sm:w-auto px-10 py-5 bg-white text-brand-black font-black uppercase tracking-widest text-sm hover:bg-brand-red hover:text-white transition-all duration-300 flex items-center justify-center gap-2 group"
            >
              Shop Collection
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={() => setCurrentPage('collections')}
              className="w-full sm:w-auto px-10 py-5 border border-white/20 hover:border-white/50 text-white font-black uppercase tracking-widest text-sm transition-all duration-300"
            >
              View Lookbook
            </button>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/30">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-white/30 to-transparent" />
      </motion.div>
    </section>
  );
};
