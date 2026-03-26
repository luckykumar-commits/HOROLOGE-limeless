import React from 'react';
import { motion } from 'framer-motion';
import { BOUTIQUES } from '@/src/constants';
import { MapPin, Phone, ArrowRight } from 'lucide-react';

export const BoutiqueLocator: React.FC = () => {
  return (
    <section className="py-32 bg-primary px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
          <div className="max-w-xl">
            <span className="text-secondary text-xs uppercase tracking-[0.5em] mb-4 block">Global Presence</span>
            <h2 className="text-4xl md:text-6xl text-white font-serif">Visit Our <span className="italic">Boutiques</span></h2>
            <p className="mt-8 text-white/50 text-lg font-light leading-relaxed">
              Experience the world of HOROLOGE in person. Our boutiques offer a private, curated environment to explore our collections.
            </p>
          </div>
          <motion.button
            whileHover={{ x: 10 }}
            className="flex items-center space-x-4 text-secondary text-xs uppercase tracking-widest border-b border-secondary/30 pb-2"
          >
            <span>View All Locations</span>
            <ArrowRight size={16} />
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {BOUTIQUES.map((boutique, index) => (
            <motion.div
              key={boutique.city}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass p-10 group hover:border-secondary/50 transition-all duration-500"
            >
              <h3 className="text-2xl font-serif text-white mb-6 group-hover:text-secondary transition-colors">{boutique.city}</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4 text-white/40 text-sm font-light leading-relaxed">
                  <MapPin size={16} className="text-secondary mt-1 shrink-0" />
                  <span>{boutique.address}</span>
                </div>
                <div className="flex items-center gap-4 text-white/40 text-sm font-light">
                  <Phone size={16} className="text-secondary shrink-0" />
                  <span>{boutique.phone}</span>
                </div>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="mt-8 w-full py-3 border border-white/10 text-[10px] uppercase tracking-widest text-white/60 hover:border-secondary hover:text-secondary transition-all"
              >
                Book Appointment
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
