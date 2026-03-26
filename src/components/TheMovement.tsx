import React from 'react';
import { motion } from 'framer-motion';

export const TheMovement: React.FC = () => {
  return (
    <section className="py-32 bg-primary px-6 md:px-12 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="order-2 lg:order-1 space-y-12">
            <div className="space-y-6">
              <span className="text-secondary text-xs uppercase tracking-[0.4em]">The Heartbeat</span>
              <h2 className="text-4xl md:text-6xl text-white font-serif leading-tight">
                Mechanical <br />
                <span className="italic gold-text">Soul</span>
              </h2>
            </div>
            <p className="text-white/50 text-lg font-light leading-relaxed max-w-lg">
              Our movements are the result of centuries of Swiss watchmaking tradition combined with cutting-edge materials. Each gear, spring, and screw is a testament to our pursuit of absolute precision.
            </p>
            <div className="grid grid-cols-2 gap-12">
              <div className="space-y-2">
                <span className="text-3xl font-serif text-secondary block">28,800</span>
                <span className="text-[10px] uppercase tracking-widest text-white/40">Vibrations per hour</span>
              </div>
              <div className="space-y-2">
                <span className="text-3xl font-serif text-secondary block">72H</span>
                <span className="text-[10px] uppercase tracking-widest text-white/40">Power Reserve</span>
              </div>
              <div className="space-y-2">
                <span className="text-3xl font-serif text-secondary block">31</span>
                <span className="text-[10px] uppercase tracking-widest text-white/40">Jewels</span>
              </div>
              <div className="space-y-2">
                <span className="text-3xl font-serif text-secondary block">COSC</span>
                <span className="text-[10px] uppercase tracking-widest text-white/40">Certified Chronometer</span>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 relative aspect-square">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 border border-secondary/10 rounded-full flex items-center justify-center"
            >
              <div className="w-3/4 h-3/4 border border-secondary/5 rounded-full flex items-center justify-center">
                <div className="w-1/2 h-1/2 border border-secondary/5 rounded-full" />
              </div>
            </motion.div>
            <motion.img
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              src="/images/horologe_9.png"
              alt="Watch Movement"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain relative z-10 drop-shadow-[0_0_50px_rgba(198,169,98,0.2)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
