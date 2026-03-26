import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const TESTIMONIALS = [
  {
    name: 'Alexander Vance',
    role: 'Collector',
    text: 'The attention to detail in the Heritage series is simply breathtaking. It is more than a watch; it is a legacy.',
    rating: 5
  },
  {
    name: 'Elena Rossi',
    role: 'Architect',
    text: 'As someone who values structural precision, HOROLOGE represents the perfect intersection of form and function.',
    rating: 5
  },
  {
    name: 'Julian Thorne',
    role: 'Entrepreneur',
    text: 'A timepiece that commands respect without saying a word. The craftsmanship is evident in every tick.',
    rating: 5
  }
];

export const Testimonials: React.FC = () => {
  return (
    <section className="py-32 bg-primary relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-secondary text-xs uppercase tracking-[0.4em] mb-4 block"
          >
            Voices of Excellence
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl text-white font-serif"
          >
            The <span className="italic">Collector's</span> Perspective
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="glass p-10 flex flex-col justify-between group hover:border-secondary/50 transition-colors duration-500"
            >
              <div>
                <div className="flex space-x-1 mb-6">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} size={12} className="fill-secondary text-secondary" />
                  ))}
                </div>
                <p className="text-white/70 text-lg font-serif italic mb-8 leading-relaxed">
                  "{item.text}"
                </p>
              </div>
              <div>
                <h4 className="text-white font-medium uppercase tracking-widest text-[10px] mb-1">
                  {item.name}
                </h4>
                <p className="text-secondary text-[10px] uppercase tracking-widest opacity-60">
                  {item.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
