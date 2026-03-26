import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ShoppingBag, User } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location]);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Collections', href: '/collections' },
    { name: 'About', href: '/about' },
    { name: 'Craftsmanship', href: '/craftsmanship' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 w-full z-50 transition-all duration-500 px-6 md:px-12 py-6',
        isScrolled ? 'bg-primary/80 backdrop-blur-xl py-4 border-b border-white/5' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between relative">
        {/* Left: Menu */}
        <div className="flex items-center">
          <button
            className="text-white/70 hover:text-secondary transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <Menu size={24} />
          </button>
        </div>

        {/* Center: Logo */}
        <div className="absolute left-1/2 -translate-x-1/2">
          <Link to="/" className="text-2xl md:text-3xl font-serif text-white tracking-widest uppercase">
            HOROLOGE
          </Link>
        </div>

        {/* Right: Icons */}
        <div className="flex items-center space-x-6">
          <button className="hidden md:block text-white/70 hover:text-secondary transition-colors">
            <User size={20} />
          </button>
          <button className="text-white/70 hover:text-secondary transition-colors relative">
            <ShoppingBag size={20} />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-secondary rounded-full text-[8px] flex items-center justify-center text-primary font-bold">
              0
            </span>
          </button>
        </div>
      </div>

      {/* Off-Canvas Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/90 backdrop-blur-sm z-[60]"
            />
            
            {/* Menu Panel */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 h-full w-full md:w-[450px] bg-primary z-[70] p-12 flex flex-col justify-between border-r border-white/5"
            >
              <div>
                <div className="flex justify-between items-center mb-20">
                  <span className="text-2xl font-serif text-white tracking-widest uppercase">HOROLOGE</span>
                  <button 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-white/50 hover:text-secondary transition-colors"
                  >
                    <X size={32} />
                  </button>
                </div>

                <div className="flex flex-col space-y-8">
                  {navLinks.map((link, index) => (
                    <motion.div
                      key={link.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + index * 0.1 }}
                    >
                      <Link
                        to={link.href}
                        className={cn(
                          "text-4xl md:text-5xl font-serif transition-all duration-300 hover:pl-4",
                          location.pathname === link.href ? "text-secondary italic" : "text-white/40 hover:text-white"
                        )}
                      >
                        {link.name}
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="space-y-8">
                <div className="h-[1px] w-full bg-white/5" />
                <div className="grid grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-[10px] uppercase tracking-widest text-white/30 mb-4">Contact</h4>
                    <p className="text-white/60 text-xs font-light">concierge@horologe.ch</p>
                    <p className="text-white/60 text-xs font-light">+41 22 310 12 12</p>
                  </div>
                  <div>
                    <h4 className="text-[10px] uppercase tracking-widest text-white/30 mb-4">Location</h4>
                    <p className="text-white/60 text-xs font-light">Rue du Rhône 12</p>
                    <p className="text-white/60 text-xs font-light">1204 Genève, CH</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
};
