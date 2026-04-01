import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Collections: React.FC = () => {
  const { setCurrentPage } = useApp();

  const collections = [
    {
      id: 'hoodies',
      title: 'Premium Hoodies',
      description: 'Heavyweight cotton, oversized fits, and essential streetwear silhouettes.',
      image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=1200',
      count: 12
    },
    {
      id: 'bottoms',
      title: 'Utility Bottoms',
      description: 'Cargo joggers, tech-fleece pants, and tapered streetwear essentials.',
      image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&q=80&w=1200',
      count: 8
    },
    {
      id: 'sets',
      title: 'Full Tracksuits',
      description: 'The complete look. Engineered for maximum impact and comfort.',
      image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=1200',
      count: 5
    },
    {
      id: 'limited',
      title: 'Limited Drops',
      description: 'Exclusive releases and high-hype collaborations. Once they\'re gone, they\'re gone.',
      image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=80&w=1200',
      count: 3
    }
  ];

  return (
    <div className="pt-24 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="mb-16 text-center">
          <span className="text-brand-red text-xs font-black uppercase tracking-[0.3em] mb-4 block">Curated Drops</span>
          <h1 className="text-5xl md:text-8xl font-black tracking-tighter leading-none mb-6">
            COLLECTIONS
          </h1>
          <p className="text-white/40 font-medium tracking-tight max-w-2xl mx-auto">
            Explore our specialized categories, each designed with a unique focus on street culture and premium quality.
          </p>
        </div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {collections.map((col, idx) => (
            <motion.div
              key={col.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              onClick={() => setCurrentPage('shop')}
              className="group relative aspect-[16/9] overflow-hidden cursor-pointer"
            >
              <img 
                src={col.image} 
                alt={col.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-80"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/20 to-transparent" />
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[10px] font-black bg-brand-red px-2 py-0.5 uppercase tracking-widest">
                    {col.count} Items
                  </span>
                </div>
                <h2 className="text-3xl md:text-4xl font-black mb-2 tracking-tighter uppercase leading-none">
                  {col.title}
                </h2>
                <p className="text-sm text-white/60 max-w-md mb-6 font-medium tracking-tight opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {col.description}
                </p>
                <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest group-hover:text-brand-red transition-colors">
                  Shop Collection <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
