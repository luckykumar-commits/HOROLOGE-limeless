import React from 'react';
import { motion } from 'framer-motion';
import { TheMovement } from '@/src/components/TheMovement';
import { MaterialsShowcase } from '@/src/components/MaterialsShowcase';

export const CraftsmanshipPage: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 bg-primary min-h-screen"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 text-center">
        <span className="text-secondary text-xs uppercase tracking-[0.5em] mb-4 block">The Art of Horology</span>
        <h1 className="text-5xl md:text-8xl font-serif text-white mb-8 tracking-tight leading-none">
          Precision in <span className="italic gold-text">Every Detail</span>
        </h1>
        <p className="text-white/50 max-w-2xl mx-auto text-lg font-light tracking-wide">
          Our master watchmakers combine centuries of Swiss tradition with cutting-edge materials and technology to create timepieces of unparalleled precision.
        </p>
      </div>

      <TheMovement />
      <MaterialsShowcase />

      {/* Additional Craftsmanship Content */}
      <section className="py-32 bg-primary px-6 md:px-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl font-serif text-white">The <span className="italic">Atelier</span></h2>
              <p className="text-white/50 text-lg font-light leading-relaxed">
                Our atelier in La Chaux-de-Fonds is where the magic happens. Here, our master watchmakers hand-finish and assemble every component of our movements, ensuring that each timepiece is a masterpiece of horological art.
              </p>
              <button className="text-xs uppercase tracking-[0.3em] text-secondary border-b border-secondary/30 pb-2 hover:border-secondary transition-colors">
                Explore Our Atelier
              </button>
            </div>
            <div className="aspect-square gold-border overflow-hidden">
              <img
                src="/images/horologe_9.png"
                alt="The Atelier"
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
