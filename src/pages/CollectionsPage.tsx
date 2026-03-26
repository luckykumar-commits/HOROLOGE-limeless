import React from 'react';
import { motion } from 'framer-motion';
import { PRODUCTS } from '@/src/constants';
import { CollectionGrid } from '@/src/components/CollectionGrid';

export const CollectionsPage: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 bg-primary min-h-screen"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 text-center">
        <span className="text-secondary text-xs uppercase tracking-[0.5em] mb-4 block">The Collections</span>
        <h1 className="text-5xl md:text-8xl font-serif text-white mb-8 tracking-tight leading-none">
          Explore <span className="italic gold-text">Timelessness</span>
        </h1>
        <p className="text-white/50 max-w-2xl mx-auto text-lg font-light tracking-wide">
          Our collections represent the pinnacle of Swiss watchmaking, from the depths of the ocean to the heights of celestial elegance.
        </p>
      </div>
      
      <CollectionGrid />
      
      {/* Additional Collections Content */}
      <section className="py-32 bg-primary px-6 md:px-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl font-serif text-white">Bespoke <span className="italic">Service</span></h2>
              <p className="text-white/50 text-lg font-light leading-relaxed">
                For those seeking a truly unique timepiece, our bespoke service allows you to customize every detail of your watch, from the dial to the movement finishing.
              </p>
              <button className="text-xs uppercase tracking-[0.3em] text-secondary border-b border-secondary/30 pb-2 hover:border-secondary transition-colors">
                Enquire Now
              </button>
            </div>
            <div className="aspect-square gold-border overflow-hidden">
              <img
                src="/images/horologe_11.jpg"
                alt="Bespoke Service"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};
