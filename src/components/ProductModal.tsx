import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Star, ShoppingBag, Truck, ShieldCheck, RefreshCw } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ColorVariant } from '../types';

export const ProductModal: React.FC = () => {
  const { selectedProduct, setSelectedProduct, addToCart } = useApp();
  const [selectedColor, setSelectedColor] = useState<ColorVariant | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>('');

  // Reset local state when product changes
  React.useEffect(() => {
    if (selectedProduct) {
      setSelectedColor(selectedProduct.variants[0]);
      setSelectedSize(selectedProduct.sizes[0]);
    }
  }, [selectedProduct]);

  if (!selectedProduct || !selectedColor) return null;

  return (
    <AnimatePresence>
      {selectedProduct && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProduct(null)}
            className="fixed inset-0 bg-black/90 backdrop-blur-md z-[80]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-5xl md:h-[85vh] bg-brand-black z-[90] border border-white/10 overflow-hidden flex flex-col md:flex-row shadow-2xl"
          >
            {/* Close Button */}
            <button 
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-white/10 rounded-full transition-colors"
            >
              <X size={24} />
            </button>

            {/* Image Section */}
            <div className="w-full md:w-1/2 h-64 md:h-full bg-white/5 relative overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img
                  key={selectedColor.name}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4 }}
                  src={selectedColor.image}
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </AnimatePresence>
              
              {/* Image Thumbnails (Simplified) */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
                {[1, 2, 3].map(i => (
                  <div key={i} className={`w-2 h-2 rounded-full ${i === 1 ? 'bg-white' : 'bg-white/20'}`} />
                ))}
              </div>
            </div>

            {/* Content Section */}
            <div className="flex-1 p-6 md:p-10 overflow-y-auto no-scrollbar flex flex-col">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-[10px] font-black bg-brand-red px-2 py-0.5 uppercase tracking-widest">
                  {selectedProduct.category}
                </span>
                <div className="flex items-center gap-1 ml-auto">
                  <Star size={14} className="fill-brand-gold text-brand-gold" />
                  <span className="text-sm font-bold">4.9</span>
                  <span className="text-xs text-white/40">(128 Reviews)</span>
                </div>
              </div>

              <h2 className="text-3xl md:text-4xl font-black mb-2 leading-none tracking-tighter">
                {selectedProduct.name}
              </h2>

              <div className="flex items-center gap-3 mb-8">
                <span className="text-2xl font-black text-brand-red">${selectedProduct.price}</span>
                {selectedProduct.originalPrice && (
                  <span className="text-lg text-white/30 line-through font-bold">${selectedProduct.originalPrice}</span>
                )}
                <span className="text-xs font-bold text-green-500 uppercase tracking-widest ml-auto">In Stock</span>
              </div>

              <p className="text-white/60 text-sm leading-relaxed mb-8">
                {selectedProduct.description}
              </p>

              {/* Color Selector */}
              <div className="mb-8">
                <span className="block text-[10px] font-black uppercase tracking-[0.2em] mb-4 text-white/40">
                  Select Color: <span className="text-white">{selectedColor.name}</span>
                </span>
                <div className="flex flex-wrap gap-3">
                  {selectedProduct.variants.map(variant => (
                    <button
                      key={variant.name}
                      onClick={() => setSelectedColor(variant)}
                      className={`w-10 h-10 rounded-full border-2 transition-all flex items-center justify-center ${
                        selectedColor.name === variant.name ? 'border-white scale-110' : 'border-transparent opacity-60 hover:opacity-100'
                      }`}
                      style={{ backgroundColor: variant.hex }}
                    >
                      {selectedColor.name === variant.name && (
                        <div className={`w-2 h-2 rounded-full ${variant.hex === '#ffffff' ? 'bg-black' : 'bg-white'}`} />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Selector */}
              <div className="mb-10">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40">
                    Select Size
                  </span>
                  <button className="text-[10px] font-bold uppercase tracking-widest text-brand-red hover:underline">
                    Size Guide
                  </button>
                </div>
                <div className="grid grid-cols-5 gap-2">
                  {selectedProduct.sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`py-3 text-xs font-black transition-all border ${
                        selectedSize === size 
                          ? 'bg-white text-brand-black border-white' 
                          : 'bg-transparent text-white border-white/10 hover:border-white/40'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-4 mb-10">
                <button 
                  onClick={() => {
                    addToCart(selectedProduct, selectedColor, selectedSize);
                    setSelectedProduct(null);
                  }}
                  className="w-full py-5 bg-white text-brand-black font-black uppercase tracking-widest text-sm hover:bg-brand-red hover:text-white transition-all flex items-center justify-center gap-3"
                >
                  <ShoppingBag size={20} />
                  Add to Bag
                </button>
                <button className="w-full py-5 border border-white/10 text-white font-black uppercase tracking-widest text-sm hover:bg-white/5 transition-all">
                  Add to Wishlist
                </button>
              </div>

              {/* Features */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-white/10">
                <div className="flex items-center gap-3">
                  <Truck size={20} className="text-brand-red" />
                  <div className="flex flex-col">
                    <span className="text-[10px] font-black uppercase tracking-tighter">Free Shipping</span>
                    <span className="text-[9px] text-white/40 font-bold">On orders over $150</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <RefreshCw size={20} className="text-brand-red" />
                  <div className="flex flex-col">
                    <span className="text-[10px] font-black uppercase tracking-tighter">Easy Returns</span>
                    <span className="text-[9px] text-white/40 font-bold">30-day window</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <ShieldCheck size={20} className="text-brand-red" />
                  <div className="flex flex-col">
                    <span className="text-[10px] font-black uppercase tracking-tighter">Secure Pay</span>
                    <span className="text-[9px] text-white/40 font-bold">100% encrypted</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
