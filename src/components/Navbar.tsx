import React from 'react';
import { ShoppingBag, Menu, X, Search, User } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';

export const Navbar: React.FC = () => {
  const { cart, setIsCartOpen, setCurrentPage, currentPage } = useApp();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'Shop', id: 'shop' },
    { name: 'Collections', id: 'collections' },
    { name: 'About', id: 'about' },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 glass border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Mobile Menu Toggle */}
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden p-2 hover:bg-white/10 rounded-full transition-colors"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Logo */}
        <button 
          onClick={() => setCurrentPage('home')}
          className="text-xl font-black tracking-tighter uppercase flex items-center gap-1"
        >
          Manlike <span className="text-brand-red">Drip</span>
        </button>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map(link => (
            <button
              key={link.id}
              onClick={() => setCurrentPage(link.id as any)}
              className={`text-sm font-medium uppercase tracking-widest transition-colors hover:text-brand-red ${
                currentPage === link.id ? 'text-brand-red' : 'text-white/70'
              }`}
            >
              {link.name}
            </button>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 lg:gap-4">
          <button className="p-2 hover:bg-white/10 rounded-full transition-colors hidden sm:block">
            <Search size={20} />
          </button>
          <button className="p-2 hover:bg-white/10 rounded-full transition-colors hidden sm:block">
            <User size={20} />
          </button>
          <button 
            onClick={() => setIsCartOpen(true)}
            className="p-2 hover:bg-white/10 rounded-full transition-colors relative"
          >
            <ShoppingBag size={20} />
            {cartCount > 0 && (
              <span className="absolute top-1 right-1 bg-brand-red text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden absolute top-16 left-0 w-full glass border-b border-white/10 py-8 px-4 flex flex-col gap-6"
          >
            {navLinks.map(link => (
              <button
                key={link.id}
                onClick={() => {
                  setCurrentPage(link.id as any);
                  setIsMenuOpen(false);
                }}
                className={`text-2xl font-black uppercase tracking-tighter text-left ${
                  currentPage === link.id ? 'text-brand-red' : 'text-white'
                }`}
              >
                {link.name}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
