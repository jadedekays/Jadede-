import React from 'react';
import { Instagram, Twitter, Facebook, Youtube, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Footer: React.FC = () => {
  const { setCurrentPage } = useApp();

  return (
    <footer className="bg-black border-t border-white/10 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {/* Brand Info */}
          <div className="flex flex-col gap-6">
            <h2 className="text-2xl font-black tracking-tighter uppercase">
              Manlike <span className="text-brand-red">Drip</span>
            </h2>
            <p className="text-sm text-white/40 leading-relaxed max-w-xs">
              Defining the future of streetwear. Premium tracksuits inspired by global aesthetics and street culture.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="p-2 bg-white/5 hover:bg-brand-red transition-colors rounded-full"><Instagram size={18} /></a>
              <a href="#" className="p-2 bg-white/5 hover:bg-brand-red transition-colors rounded-full"><Twitter size={18} /></a>
              <a href="#" className="p-2 bg-white/5 hover:bg-brand-red transition-colors rounded-full"><Facebook size={18} /></a>
              <a href="#" className="p-2 bg-white/5 hover:bg-brand-red transition-colors rounded-full"><Youtube size={18} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-6">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-white/60">Shop</h3>
            <ul className="flex flex-col gap-3">
              <li><button onClick={() => setCurrentPage('shop')} className="text-sm text-white/40 hover:text-white transition-colors">All Products</button></li>
              <li><button onClick={() => setCurrentPage('collections')} className="text-sm text-white/40 hover:text-white transition-colors">New Drops</button></li>
              <li><button onClick={() => setCurrentPage('collections')} className="text-sm text-white/40 hover:text-white transition-colors">Hoodies</button></li>
              <li><button onClick={() => setCurrentPage('collections')} className="text-sm text-white/40 hover:text-white transition-colors">Bottoms</button></li>
            </ul>
          </div>

          {/* Support */}
          <div className="flex flex-col gap-6">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-white/60">Support</h3>
            <ul className="flex flex-col gap-3">
              <li><a href="#" className="text-sm text-white/40 hover:text-white transition-colors">Shipping Policy</a></li>
              <li><a href="#" className="text-sm text-white/40 hover:text-white transition-colors">Returns & Exchanges</a></li>
              <li><a href="#" className="text-sm text-white/40 hover:text-white transition-colors">Size Guide</a></li>
              <li><a href="#" className="text-sm text-white/40 hover:text-white transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="flex flex-col gap-6">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-white/60">Join the Drip</h3>
            <p className="text-sm text-white/40">Subscribe to get early access to drops and exclusive offers.</p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="w-full bg-white/5 border border-white/10 py-4 px-4 text-sm focus:outline-none focus:border-brand-red transition-colors"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-brand-red hover:text-white transition-colors">
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] font-bold text-white/20 uppercase tracking-widest">
            © 2026 Manlike Drip. All Rights Reserved.
          </p>
          <div className="flex items-center gap-6">
            <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-3 opacity-20 grayscale" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-5 opacity-20 grayscale" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-4 opacity-20 grayscale" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_Pay_logo.svg" alt="Apple Pay" className="h-5 opacity-20 grayscale" />
          </div>
        </div>
      </div>
    </footer>
  );
};
