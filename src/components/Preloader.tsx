import React from 'react';
import { motion } from 'framer-motion';
import Lottie from 'lottie-react';

// A simple watch-like animation data (simulated since I can't fetch external JSON easily, I'll use a CSS-based one but structure it for Lottie if I had the data)
// For now, I'll stick to a high-end CSS/Motion animation as it's more reliable in this environment.

export const Preloader: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1, ease: [0.19, 1, 0.22, 1] }}
      className="fixed inset-0 z-[100] bg-primary flex items-center justify-center"
    >
      <div className="relative flex flex-col items-center">
        {/* Rotating Watch Dial */}
        <div className="w-32 h-32 border border-secondary/10 rounded-full flex items-center justify-center mb-12 relative">
          {/* Ticking Seconds */}
          {[...Array(60)].map((_, i) => (
            <div
              key={i}
              className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-2 bg-secondary/20 origin-bottom"
              style={{
                height: i % 5 === 0 ? '6px' : '3px',
                opacity: i % 5 === 0 ? 0.5 : 0.2,
                transform: `rotate(${i * 6}deg) translateY(0px)`,
                transformOrigin: '0 64px'
              }}
            />
          ))}
          
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
            className="w-full h-full relative"
          >
            {/* Hour Hand */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full w-[3px] h-8 bg-secondary origin-bottom rounded-full" 
            />
            {/* Minute Hand */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full w-[1.5px] h-12 bg-secondary/60 origin-bottom rounded-full"
            />
          </motion.div>
          
          {/* Center Pin */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-secondary rounded-full shadow-[0_0_10px_rgba(198,169,98,0.5)]" />
        </div>
        
        <div className="overflow-hidden">
          <motion.h2
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 1, ease: [0.19, 1, 0.22, 1] }}
            className="text-secondary text-sm uppercase tracking-[1em] font-light"
          >
            HOROLOGE
          </motion.h2>
        </div>
        
        <div className="mt-8 w-48 h-[1px] bg-white/5 relative overflow-hidden">
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-0 bg-gradient-to-r from-transparent via-secondary/50 to-transparent"
          />
        </div>
      </div>
    </motion.div>
  );
};
