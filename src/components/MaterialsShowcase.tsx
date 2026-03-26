import React from 'react';
import { motion } from 'framer-motion';

const MATERIALS = [
  {
    name: '18k Everose Gold',
    description: 'A unique pink gold alloy that retains its beauty over time.',
    image: '/images/horologe_8.png'
  },
  {
    name: 'Grade 5 Titanium',
    description: 'Lightweight, durable, and resistant to corrosion.',
    image: '/images/horologe_9.png'
  },
  {
    name: 'Sapphire Crystal',
    description: 'Scratch-resistant and treated with anti-reflective coating.',
    image: '/images/horologe_2.png'
  }
];

export const MaterialsShowcase: React.FC = () => {
  return (
    <section className="py-32 bg-primary px-6 md:px-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <span className="text-secondary text-xs uppercase tracking-[0.5em] mb-4 block">The Elements</span>
          <h2 className="text-4xl md:text-6xl text-white font-serif">Exceptional <span className="italic">Materials</span></h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {MATERIALS.map((material, index) => (
            <motion.div
              key={material.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative aspect-[4/5] overflow-hidden gold-border"
            >
              <img
                src={material.image}
                alt={material.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-primary/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-10">
                <h3 className="text-2xl font-serif text-white mb-4">{material.name}</h3>
                <p className="text-white/60 text-sm font-light leading-relaxed">{material.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
