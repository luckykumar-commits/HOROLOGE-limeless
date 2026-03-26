import React from 'react';
import { motion } from 'framer-motion';
import { TIMELINE } from '@/src/constants';

export const HeritageTimeline: React.FC = () => {
  return (
    <section className="py-32 bg-primary px-6 md:px-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="text-left mb-24">
          <span className="text-secondary text-xs uppercase tracking-[0.5em] mb-4 block">Our Legacy</span>
          <h2 className="text-4xl md:text-6xl text-white font-serif text-left">A Century of <span className="italic">Excellence</span></h2>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-secondary/20 -translate-x-1/2 hidden md:block" />

          <div className="space-y-24">
            {TIMELINE.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`flex flex-col md:flex-row items-center gap-8 md:gap-0 ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                <div className="w-full md:w-1/2 flex justify-center md:justify-start px-12">
                  <div className={`${index % 2 === 0 ? 'md:text-left' : 'md:text-right'} text-center w-full`}>
                    <span className="text-4xl md:text-6xl font-serif text-secondary mb-4 block">{item.year}</span>
                    <p className="text-white/60 text-lg font-light leading-relaxed max-w-md mx-auto md:mx-0">
                      {item.event}
                    </p>
                  </div>
                </div>
                
                {/* Dot */}
                <div className="relative z-10 w-4 h-4 bg-secondary rounded-full shadow-[0_0_15px_rgba(198,169,98,0.5)] hidden md:block" />

                <div className="w-full md:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
