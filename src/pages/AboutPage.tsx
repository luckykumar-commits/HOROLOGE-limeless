import React from 'react';
import { motion } from 'framer-motion';
import { HeritageTimeline } from '@/src/components/HeritageTimeline';
import { BoutiqueLocator } from '@/src/components/BoutiqueLocator';

export const AboutPage: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 bg-primary min-h-screen"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 text-left">
        <span className="text-secondary text-xs uppercase tracking-[0.5em] mb-4 block">Our Story</span>
        <h1 className="text-5xl md:text-8xl font-serif text-white mb-8 tracking-tight leading-none text-left">
          A Century of <span className="italic gold-text">Horology</span>
        </h1>
        <p className="text-white/50 max-w-2xl text-lg font-light tracking-wide">
          Since 1884, HOROLOGE has been at the forefront of Swiss watchmaking, combining tradition with innovation to create timepieces of unparalleled precision.
        </p>
      </div>

      <section className="py-32 bg-primary px-6 md:px-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
            <div className="aspect-[4/5] gold-border overflow-hidden">
              <img
                src="/images/horologe_5.png"
                alt="Brand Story"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-8">
              <h2 className="text-4xl font-serif text-white">Our <span className="italic">Mission</span></h2>
              <p className="text-white/50 text-lg font-light leading-relaxed">
                Our mission is to create timepieces that are not just instruments of time, but legacies of craftsmanship. We believe in the pursuit of perfection, the value of every second, and the beauty of mechanical art.
              </p>
              <div className="grid grid-cols-2 gap-12 pt-12">
                <div className="space-y-2">
                  <span className="text-4xl font-serif text-secondary block">140+</span>
                  <span className="text-[10px] uppercase tracking-widest text-white/40">Years of History</span>
                </div>
                <div className="space-y-2">
                  <span className="text-4xl font-serif text-secondary block">500+</span>
                  <span className="text-[10px] uppercase tracking-widest text-white/40">Master Watchmakers</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <HeritageTimeline />
      <BoutiqueLocator />
    </motion.div>
  );
};
