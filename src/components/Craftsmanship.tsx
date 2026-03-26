import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const Craftsmanship: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.craft-image', {
        scale: 1.2,
        opacity: 0,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top center',
          end: 'bottom center',
          scrub: true,
        },
      });

      gsap.from('.craft-text', {
        y: 50,
        opacity: 0,
        stagger: 0.3,
        scrollTrigger: {
          trigger: textRef.current,
          start: 'top 80%',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="craftsmanship" ref={sectionRef} className="relative py-32 bg-primary overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative aspect-square lg:aspect-[4/5] overflow-hidden gold-border">
            <img
              src="/images/horologe_2.png"
              alt="Watch Craftsmanship"
              referrerPolicy="no-referrer"
              className="craft-image w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-primary/20" />
          </div>

          <div ref={textRef} className="space-y-12">
            <div className="space-y-6">
              <span className="craft-text block text-secondary text-xs uppercase tracking-[0.4em]">
                The Art of Horology
              </span>
              <h2 className="craft-text text-4xl md:text-6xl text-white font-serif leading-tight">
                Precision in Every <br />
                <span className="italic gold-text">Micro-Movement</span>
              </h2>
            </div>

            <div className="space-y-8">
              <div className="craft-text flex gap-6">
                <span className="text-secondary font-serif text-2xl">01</span>
                <div>
                  <h4 className="text-white font-medium mb-2 uppercase tracking-widest text-xs">
                    Hand-Assembled Movements
                  </h4>
                  <p className="text-white/50 text-sm leading-relaxed font-light">
                    Each component is meticulously hand-finished and assembled by master watchmakers in our Swiss atelier, ensuring a lifetime of accuracy.
                  </p>
                </div>
              </div>

              <div className="craft-text flex gap-6">
                <span className="text-secondary font-serif text-2xl">02</span>
                <div>
                  <h4 className="text-white font-medium mb-2 uppercase tracking-widest text-xs">
                    Premium Materials
                  </h4>
                  <p className="text-white/50 text-sm leading-relaxed font-light">
                    From 904L stainless steel to 18k Everose gold, we use only the most exceptional materials that stand the test of time and elements.
                  </p>
                </div>
              </div>

              <div className="craft-text flex gap-6">
                <span className="text-secondary font-serif text-2xl">03</span>
                <div>
                  <h4 className="text-white font-medium mb-2 uppercase tracking-widest text-xs">
                    Rigorous Testing
                  </h4>
                  <p className="text-white/50 text-sm leading-relaxed font-light">
                    Every timepiece undergoes 15 days of continuous testing across various temperatures and positions to achieve the Superlative Chronometer status.
                  </p>
                </div>
              </div>
            </div>

            <motion.button
              className="craft-text text-xs uppercase tracking-[0.3em] text-secondary border-b border-secondary/30 pb-2 hover:border-secondary transition-colors"
              whileHover={{ x: 10 }}
            >
              Discover Our Story
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
};
