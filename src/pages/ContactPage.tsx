import React from 'react';
import { motion } from 'framer-motion';
import { BoutiqueLocator } from '@/src/components/BoutiqueLocator';
import { RippleButton } from '@/src/components/RippleButton';

export const ContactPage: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 bg-primary min-h-screen"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 text-center">
        <span className="text-secondary text-xs uppercase tracking-[0.5em] mb-4 block">Contact Us</span>
        <h1 className="text-5xl md:text-8xl font-serif text-white mb-8 tracking-tight leading-none">
          Get in <span className="italic gold-text">Touch</span>
        </h1>
        <p className="text-white/50 max-w-2xl mx-auto text-lg font-light tracking-wide">
          Our team is here to assist you with any enquiries you may have about our collections or services.
        </p>
      </div>

      <section className="py-32 bg-primary px-6 md:px-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-start">
            <div className="space-y-12">
              <h2 className="text-4xl font-serif text-white">Enquiry <span className="italic">Form</span></h2>
              <form className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-white/40">First Name</label>
                    <input
                      type="text"
                      className="w-full bg-transparent border-b border-white/10 py-3 text-sm focus:border-secondary outline-none transition-colors text-white font-light"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-white/40">Last Name</label>
                    <input
                      type="text"
                      className="w-full bg-transparent border-b border-white/10 py-3 text-sm focus:border-secondary outline-none transition-colors text-white font-light"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/40">Email Address</label>
                  <input
                    type="email"
                    className="w-full bg-transparent border-b border-white/10 py-3 text-sm focus:border-secondary outline-none transition-colors text-white font-light"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/40">Message</label>
                  <textarea
                    rows={4}
                    className="w-full bg-transparent border-b border-white/10 py-3 text-sm focus:border-secondary outline-none transition-colors text-white font-light resize-none"
                  />
                </div>
                <RippleButton className="w-full py-5 font-bold">
                  Send Enquiry
                </RippleButton>
              </form>
            </div>
            <div className="space-y-12">
              <h2 className="text-4xl font-serif text-white">General <span className="italic">Enquiries</span></h2>
              <div className="space-y-8">
                <div className="space-y-2">
                  <span className="text-[10px] uppercase tracking-widest text-white/40 block">Email</span>
                  <p className="text-white/60 text-lg font-light">enquiries@horologe.com</p>
                </div>
                <div className="space-y-2">
                  <span className="text-[10px] uppercase tracking-widest text-white/40 block">Phone</span>
                  <p className="text-white/60 text-lg font-light">+41 22 310 12 12</p>
                </div>
                <div className="space-y-2">
                  <span className="text-[10px] uppercase tracking-widest text-white/40 block">Headquarters</span>
                  <p className="text-white/60 text-lg font-light">Rue du Rhône 12, 1204 Genève, Switzerland</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BoutiqueLocator />
    </motion.div>
  );
};
