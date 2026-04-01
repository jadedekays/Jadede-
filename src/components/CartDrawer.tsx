import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const CartDrawer: React.FC = () => {
  const { cart, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, setCurrentPage } = useApp();

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const shipping = subtotal > 150 ? 0 : 15;
  const total = subtotal + shipping;

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[60]"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-brand-black z-[70] border-l border-white/10 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="p-6 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ShoppingBag size={24} className="text-brand-red" />
                <h2 className="text-xl font-black uppercase tracking-tighter">Your Bag</h2>
                <span className="text-xs font-bold bg-white/10 px-2 py-1 rounded-full text-white/60">
                  {cart.length} Items
                </span>
              </div>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="p-2 hover:bg-white/10 rounded-full transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {/* Items List */}
            <div className="flex-1 overflow-y-auto p-6 no-scrollbar">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center gap-6">
                  <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center">
                    <ShoppingBag size={40} className="text-white/20" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold mb-2">Your bag is empty</h3>
                    <p className="text-sm text-white/40 mb-8">Looks like you haven't added any drip yet.</p>
                    <button 
                      onClick={() => {
                        setIsCartOpen(false);
                        setCurrentPage('shop');
                      }}
                      className="px-8 py-4 bg-white text-brand-black font-black uppercase tracking-widest text-xs hover:bg-brand-red hover:text-white transition-all"
                    >
                      Start Shopping
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-6">
                  {cart.map((item, idx) => (
                    <motion.div 
                      key={`${item.id}-${item.selectedColor.name}-${item.selectedSize}`}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="flex gap-4 group"
                    >
                      <div className="w-24 h-32 bg-white/5 overflow-hidden flex-shrink-0">
                        <img 
                          src={item.selectedColor.image} 
                          alt={item.name} 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="flex-1 flex flex-col justify-between py-1">
                        <div>
                          <div className="flex justify-between items-start mb-1">
                            <h4 className="text-sm font-bold uppercase tracking-tight leading-tight pr-4">
                              {item.name}
                            </h4>
                            <button 
                              onClick={() => removeFromCart(item.id, item.selectedColor.name, item.selectedSize)}
                              className="text-white/20 hover:text-brand-red transition-colors"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white/40">
                            <span>{item.selectedColor.name}</span>
                            <span className="w-1 h-1 bg-white/20 rounded-full" />
                            <span>Size: {item.selectedSize}</span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3 bg-white/5 px-2 py-1 rounded-sm">
                            <button 
                              onClick={() => updateQuantity(item.id, item.selectedColor.name, item.selectedSize, -1)}
                              className="p-1 hover:text-brand-red transition-colors"
                            >
                              <Minus size={14} />
                            </button>
                            <span className="text-xs font-black w-4 text-center">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.id, item.selectedColor.name, item.selectedSize, 1)}
                              className="p-1 hover:text-brand-red transition-colors"
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                          <span className="text-sm font-black">${item.price * item.quantity}</span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-white/10 bg-white/5">
                <div className="flex flex-col gap-3 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-white/40 font-medium">Subtotal</span>
                    <span className="font-bold">${subtotal}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-white/40 font-medium">Shipping</span>
                    <span className="font-bold">{shipping === 0 ? 'FREE' : `$${shipping}`}</span>
                  </div>
                  {shipping > 0 && (
                    <div className="text-[10px] text-brand-red font-bold uppercase tracking-widest">
                      Add ${150 - subtotal} more for free shipping
                    </div>
                  )}
                  <div className="flex justify-between text-lg pt-3 border-t border-white/5">
                    <span className="font-black uppercase tracking-tighter">Total</span>
                    <span className="font-black text-brand-red">${total}</span>
                  </div>
                </div>

                <button 
                  onClick={() => {
                    setIsCartOpen(false);
                    setCurrentPage('checkout');
                  }}
                  className="w-full py-5 bg-white text-brand-black font-black uppercase tracking-widest text-sm hover:bg-brand-red hover:text-white transition-all flex items-center justify-center gap-3 group"
                >
                  Proceed to Checkout
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
