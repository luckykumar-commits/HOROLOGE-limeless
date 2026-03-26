import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, Twitter, Facebook, ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-primary pt-32 pb-12 px-6 md:px-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-32">
          <div className="space-y-8">
            <h3 className="text-2xl font-serif tracking-widest text-secondary text-left">HOROLOGE</h3>
            <p className="text-white/40 text-sm leading-relaxed font-light max-w-xs">
              Defining the standard of luxury horology since 1884. Precision, elegance, and timeless craftsmanship.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-white/40 hover:text-secondary transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="text-white/40 hover:text-secondary transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" className="text-white/40 hover:text-secondary transition-colors">
                <Facebook size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white text-xs uppercase tracking-[0.3em] mb-8 font-medium text-left">Collections</h4>
            <ul className="space-y-4">
              {['Classic Series', 'Sport Series', 'Celestial Series', 'Masterpiece Series'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-white/40 hover:text-secondary text-sm transition-colors font-light">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white text-xs uppercase tracking-[0.3em] mb-8 font-medium text-left">Company</h4>
            <ul className="space-y-4">
              {['Our Story', 'Craftsmanship', 'Boutiques', 'Careers', 'Privacy Policy'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-white/40 hover:text-secondary text-sm transition-colors font-light">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white text-xs uppercase tracking-[0.3em] mb-8 font-medium text-left">Newsletter</h4>
            <p className="text-white/40 text-sm mb-6 font-light">
              Join our exclusive circle for latest releases and private events.
            </p>
            <div className="relative">
              <input
                type="email"
                placeholder="Your Email"
                className="w-full bg-transparent border-b border-white/10 py-3 text-sm focus:border-secondary outline-none transition-colors text-white font-light"
              />
              <button className="absolute right-0 top-1/2 -translate-y-1/2 text-secondary hover:translate-x-1 transition-transform">
                <ArrowUpRight size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-white/5 gap-6">
          <p className="text-white/20 text-[10px] uppercase tracking-widest">
            © 2026 HOROLOGE S.A. ALL RIGHTS RESERVED.
          </p>
          <div className="flex space-x-8">
            <a href="#" className="text-white/20 hover:text-white text-[10px] uppercase tracking-widest transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-white/20 hover:text-white text-[10px] uppercase tracking-widest transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
