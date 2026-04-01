import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart, Eye, Star } from 'lucide-react';
import { Product, ColorVariant } from '../types';
import { useApp } from '../context/AppContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, setSelectedProduct } = useApp();
  const [selectedColor, setSelectedColor] = useState<ColorVariant>(product.variants[0]);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative bg-white/5 border border-white/5 overflow-hidden"
    >
      {/* Badges */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-2">
        {product.isNew && (
          <span className="px-2 py-0.5 bg-brand-red text-white text-[9px] font-black uppercase tracking-wider">
            New
          </span>
        )}
        {product.isBestSeller && (
          <span className="px-2 py-0.5 bg-brand-gold text-brand-black text-[9px] font-black uppercase tracking-wider">
            Best Seller
          </span>
        )}
      </div>

      {/* Image Container */}
      <div className="relative aspect-[3/4] overflow-hidden bg-white/5">
        <AnimatePresence mode="wait">
          <motion.img
            key={selectedColor.name}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4 }}
            src={selectedColor.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            referrerPolicy="no-referrer"
          />
        </AnimatePresence>

        {/* Quick Actions Overlay */}
        <div className={`absolute inset-0 bg-brand-black/40 flex items-center justify-center gap-3 transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
          <button 
            onClick={() => setSelectedProduct(product)}
            className="p-3 bg-white text-brand-black rounded-full hover:bg-brand-red hover:text-white transition-colors"
          >
            <Eye size={20} />
          </button>
          <button 
            onClick={() => addToCart(product, selectedColor, product.sizes[0])}
            className="p-3 bg-white text-brand-black rounded-full hover:bg-brand-red hover:text-white transition-colors"
          >
            <ShoppingCart size={20} />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">{product.category}</span>
          <div className="flex items-center gap-1">
            <Star size={10} className="fill-brand-gold text-brand-gold" />
            <span className="text-[10px] font-bold text-white/60">4.9</span>
          </div>
        </div>
        
        <h3 className="text-sm font-bold mb-1 group-hover:text-brand-red transition-colors truncate">
          {product.name}
        </h3>
        
        <div className="flex items-center gap-2 mb-4">
          <span className="text-lg font-black">${product.price}</span>
          {product.originalPrice && (
            <span className="text-xs text-white/30 line-through">${product.originalPrice}</span>
          )}
        </div>

        {/* Color Switcher */}
        <div className="flex items-center gap-2">
          {product.variants.map(variant => (
            <button
              key={variant.name}
              onClick={() => setSelectedColor(variant)}
              className={`w-6 h-6 rounded-full border-2 transition-all ${
                selectedColor.name === variant.name ? 'border-white scale-110' : 'border-transparent opacity-60 hover:opacity-100'
              }`}
              style={{ backgroundColor: variant.hex }}
              title={variant.name}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
};
