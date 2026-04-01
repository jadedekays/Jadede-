import React from 'react';
import { motion } from 'motion/react';
import { Quote, Users, Globe, Zap } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div className="pt-24 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-brand-red text-xs font-black uppercase tracking-[0.3em] mb-4 block">Our Story</span>
            <h1 className="text-5xl md:text-8xl font-black tracking-tighter leading-none mb-8">
              IDENTITY <br /> THROUGH <br /> <span className="text-brand-red">DRIP</span>
            </h1>
            <p className="text-lg text-white/60 font-medium tracking-tight mb-8 leading-relaxed">
              Manlike Drip was born in the heart of the city, inspired by the raw energy of street culture and the pursuit of uncompromising quality. We don't just make clothes; we build confidence.
            </p>
            <div className="flex flex-col gap-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white/5 rounded-full text-brand-red"><Globe size={24} /></div>
                <div>
                  <h4 className="font-black uppercase tracking-tighter mb-1">Global Vision</h4>
                  <p className="text-sm text-white/40">Inspired by aesthetics from London to Tokyo, New York to Paris.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white/5 rounded-full text-brand-red"><Zap size={24} /></div>
                <div>
                  <h4 className="font-black uppercase tracking-tighter mb-1">Unmatched Speed</h4>
                  <p className="text-sm text-white/40">From design to drop, we move at the speed of the streets.</p>
                </div>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative aspect-square"
          >
            <img 
              src="https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&q=80&w=1200" 
              alt="About Brand" 
              className="w-full h-full object-cover grayscale"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-8 -left-8 p-8 glass border border-white/10 hidden md:block">
              <Quote size={40} className="text-brand-red mb-4" />
              <p className="text-xl font-black tracking-tighter uppercase max-w-xs">
                "DRIP IS NOT JUST WHAT YOU WEAR, IT'S HOW YOU MOVE."
              </p>
            </div>
          </motion.div>
        </div>

        {/* Values Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-32">
          <div className="text-center">
            <h3 className="text-4xl font-black mb-4 tracking-tighter">QUALITY</h3>
            <p className="text-sm text-white/40 leading-relaxed font-medium">
              We source the finest heavyweight cottons and technical fabrics to ensure every piece feels as premium as it looks.
            </p>
          </div>
          <div className="text-center">
            <h3 className="text-4xl font-black mb-4 tracking-tighter text-brand-red">CONFIDENCE</h3>
            <p className="text-sm text-white/40 leading-relaxed font-medium">
              Our silhouettes are engineered to empower. When you step out in Manlike Drip, you step out with authority.
            </p>
          </div>
          <div className="text-center">
            <h3 className="text-4xl font-black mb-4 tracking-tighter">COMMUNITY</h3>
            <p className="text-sm text-white/40 leading-relaxed font-medium">
              We are more than a brand. We are a collective of individuals who define the future of street aesthetics.
            </p>
          </div>
        </div>

        {/* Team / Culture Visual */}
        <div className="relative h-[60vh] overflow-hidden mb-32">
          <img 
            src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=1920" 
            alt="Culture" 
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center max-w-3xl px-4">
              <h2 className="text-5xl md:text-8xl font-black tracking-tighter uppercase mb-8 leading-none">
                BUILT BY THE STREETS <br /> FOR THE STREETS
              </h2>
              <div className="flex items-center justify-center gap-4">
                <Users size={32} className="text-brand-red" />
                <span className="text-xl font-bold uppercase tracking-widest">EST. 2026</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
