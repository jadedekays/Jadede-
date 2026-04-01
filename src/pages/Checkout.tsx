import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, CreditCard, Truck, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Checkout: React.FC = () => {
  const { cart, setCurrentPage } = useApp();
  const [isSuccess, setIsSuccess] = useState(false);

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const shipping = subtotal > 150 ? 0 : 15;
  const total = subtotal + shipping;

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSuccess(true);
  };

  if (isSuccess) {
    return (
      <div className="pt-40 pb-24 min-h-screen flex items-center justify-center px-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full glass p-10 text-center border border-white/10"
        >
          <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 size={48} className="text-green-500" />
          </div>
          <h2 className="text-3xl font-black uppercase tracking-tighter mb-4">Order Confirmed</h2>
          <p className="text-white/40 mb-10 font-medium">
            Your drip is on the way. We've sent a confirmation email to your inbox.
          </p>
          <button 
            onClick={() => setCurrentPage('home')}
            className="w-full py-5 bg-white text-brand-black font-black uppercase tracking-widest text-sm hover:bg-brand-red hover:text-white transition-all"
          >
            Back to Home
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        <button 
          onClick={() => setCurrentPage('shop')}
          className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-white/40 hover:text-white mb-12 transition-colors"
        >
          <ArrowLeft size={16} /> Back to Shop
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Form Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="text-4xl font-black tracking-tighter uppercase mb-10">Checkout</h1>
            
            <form onSubmit={handleCheckout} className="flex flex-col gap-8">
              {/* Contact Info */}
              <div>
                <h3 className="text-xs font-black uppercase tracking-[0.2em] text-white/40 mb-4">Contact Information</h3>
                <input 
                  required
                  type="email" 
                  placeholder="Email Address" 
                  className="w-full bg-white/5 border border-white/10 py-4 px-4 text-sm focus:outline-none focus:border-brand-red transition-colors"
                />
              </div>

              {/* Shipping Info */}
              <div>
                <h3 className="text-xs font-black uppercase tracking-[0.2em] text-white/40 mb-4">Shipping Address</h3>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <input required type="text" placeholder="First Name" className="w-full bg-white/5 border border-white/10 py-4 px-4 text-sm focus:outline-none focus:border-brand-red transition-colors" />
                  <input required type="text" placeholder="Last Name" className="w-full bg-white/5 border border-white/10 py-4 px-4 text-sm focus:outline-none focus:border-brand-red transition-colors" />
                </div>
                <input required type="text" placeholder="Address" className="w-full bg-white/5 border border-white/10 py-4 px-4 text-sm mb-4 focus:outline-none focus:border-brand-red transition-colors" />
                <div className="grid grid-cols-3 gap-4">
                  <input required type="text" placeholder="City" className="w-full bg-white/5 border border-white/10 py-4 px-4 text-sm focus:outline-none focus:border-brand-red transition-colors" />
                  <input required type="text" placeholder="State" className="w-full bg-white/5 border border-white/10 py-4 px-4 text-sm focus:outline-none focus:border-brand-red transition-colors" />
                  <input required type="text" placeholder="ZIP" className="w-full bg-white/5 border border-white/10 py-4 px-4 text-sm focus:outline-none focus:border-brand-red transition-colors" />
                </div>
              </div>

              {/* Payment Info */}
              <div>
                <h3 className="text-xs font-black uppercase tracking-[0.2em] text-white/40 mb-4">Payment Method</h3>
                <div className="glass border border-white/10 p-6 flex flex-col gap-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <CreditCard size={20} className="text-brand-red" />
                      <span className="text-sm font-bold uppercase tracking-tight">Credit Card</span>
                    </div>
                    <div className="flex gap-2">
                      <div className="w-8 h-5 bg-white/10 rounded-sm" />
                      <div className="w-8 h-5 bg-white/10 rounded-sm" />
                    </div>
                  </div>
                  <input required type="text" placeholder="Card Number" className="w-full bg-white/5 border border-white/10 py-4 px-4 text-sm focus:outline-none focus:border-brand-red transition-colors" />
                  <div className="grid grid-cols-2 gap-4">
                    <input required type="text" placeholder="MM / YY" className="w-full bg-white/5 border border-white/10 py-4 px-4 text-sm focus:outline-none focus:border-brand-red transition-colors" />
                    <input required type="text" placeholder="CVV" className="w-full bg-white/5 border border-white/10 py-4 px-4 text-sm focus:outline-none focus:border-brand-red transition-colors" />
                  </div>
                </div>
              </div>

              <button 
                type="submit"
                className="w-full py-6 bg-white text-brand-black font-black uppercase tracking-widest text-sm hover:bg-brand-red hover:text-white transition-all flex items-center justify-center gap-3 group"
              >
                Complete Purchase
                <ShieldCheck size={20} />
              </button>
            </form>
          </motion.div>

          {/* Summary Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="glass border border-white/10 p-8 sticky top-24">
              <h2 className="text-xl font-black uppercase tracking-tighter mb-8">Order Summary</h2>
              
              <div className="flex flex-col gap-6 mb-8 max-h-96 overflow-y-auto no-scrollbar">
                {cart.map(item => (
                  <div key={`${item.id}-${item.selectedColor.name}-${item.selectedSize}`} className="flex gap-4">
                    <div className="w-16 h-20 bg-white/5 flex-shrink-0">
                      <img src={item.selectedColor.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-xs font-bold uppercase tracking-tight mb-1">{item.name}</h4>
                      <div className="text-[10px] text-white/40 font-bold uppercase tracking-widest">
                        {item.selectedColor.name} / {item.selectedSize} / Qty: {item.quantity}
                      </div>
                    </div>
                    <span className="text-sm font-black">${item.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-3 pt-6 border-t border-white/10">
                <div className="flex justify-between text-sm">
                  <span className="text-white/40 font-medium">Subtotal</span>
                  <span className="font-bold">${subtotal}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-white/40 font-medium">Shipping</span>
                  <span className="font-bold">{shipping === 0 ? 'FREE' : `$${shipping}`}</span>
                </div>
                <div className="flex justify-between text-xl pt-4 border-t border-white/10">
                  <span className="font-black uppercase tracking-tighter">Total</span>
                  <span className="font-black text-brand-red">${total}</span>
                </div>
              </div>

              <div className="mt-8 flex items-center gap-3 p-4 bg-white/5 rounded-sm">
                <Truck size={20} className="text-brand-red" />
                <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest leading-relaxed">
                  Estimated Delivery: <span className="text-white">3-5 Business Days</span>
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
