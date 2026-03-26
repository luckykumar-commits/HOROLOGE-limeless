import React from 'react';
import { motion } from 'framer-motion';

const LIFESTYLE_IMAGES = [
  '/images/horologe_5.png',
  '/images/horologe_7.png',
  '/images/horologe_12.jpg'
];

export const LifestyleShowcase: React.FC = () => {
  return (
    <section className="py-32 bg-primary px-6 md:px-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {LIFESTYLE_IMAGES.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="relative aspect-[3/4] overflow-hidden gold-border group"
            >
              <img
                src={image}
                alt={`Lifestyle ${index + 1}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-primary/20 group-hover:bg-primary/40 transition-colors duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
