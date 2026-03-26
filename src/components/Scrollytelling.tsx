import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

export const Scrollytelling: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const watchRef = useRef<HTMLDivElement>(null);
  const detailRef = useRef<HTMLDivElement>(null);
  const lifestyleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=300%',
          scrub: 1,
          pin: true,
        },
      });

      // Phase 1: Watch to Detail
      tl.to(watchRef.current, {
        scale: 2.5,
        opacity: 0,
        y: -100,
        ease: 'power2.inOut',
      }, 0);

      tl.fromTo(detailRef.current, 
        { scale: 0.8, opacity: 0, y: 100 },
        { scale: 1, opacity: 1, y: 0, ease: 'power2.inOut' },
        0.2
      );

      // Phase 2: Detail to Lifestyle
      tl.to(detailRef.current, {
        scale: 1.5,
        opacity: 0,
        x: -200,
        ease: 'power2.inOut',
      }, 1);

      tl.fromTo(lifestyleRef.current, 
        { scale: 0.8, opacity: 0, x: 200 },
        { scale: 1, opacity: 1, x: 0, ease: 'power2.inOut' },
        1.2
      );

      // Text animations
      gsap.utils.toArray('.scroll-text').forEach((text: any, i) => {
        gsap.fromTo(text, 
          { opacity: 0, y: 50 },
          { 
            opacity: 1, 
            y: 0, 
            scrollTrigger: {
              trigger: containerRef.current,
              start: `top+=${i * 100}% top`,
              end: `top+=${(i + 1) * 100}% top`,
              scrub: true,
            }
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative h-screen w-full bg-primary overflow-hidden">
      {/* Background Lighting */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-secondary/5 rounded-full blur-[200px]" />
      </div>

      <div className="relative h-full w-full flex items-center justify-center">
        {/* Watch Image */}
        <div ref={watchRef} className="absolute w-[300px] md:w-[500px] aspect-square">
          <img
            src="/images/horologe_12.jpg"
            alt="Watch"
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain drop-shadow-[0_0_50px_rgba(198,169,98,0.2)]"
          />
        </div>

        {/* Detail Image */}
        <div ref={detailRef} className="absolute w-[400px] md:w-[600px] aspect-square opacity-0">
          <img
            src="/images/horologe_9.png"
            alt="Detail"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover rounded-full border border-secondary/20"
          />
        </div>

        {/* Lifestyle Image */}
        <div ref={lifestyleRef} className="absolute w-full h-full opacity-0">
          <img
            src="/images/horologe_1.png"
            alt="Lifestyle"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary/40" />
        </div>

        {/* Narrative Text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 z-20 pointer-events-none">
          <div className="scroll-text mb-4">
            <span className="text-secondary text-xs uppercase tracking-[0.5em]">The Beginning</span>
            <h2 className="text-4xl md:text-7xl font-serif text-white mt-4">Timeless Design</h2>
          </div>
          <div className="scroll-text mb-4 opacity-0">
            <span className="text-secondary text-xs uppercase tracking-[0.5em]">The Detail</span>
            <h2 className="text-4xl md:text-7xl font-serif text-white mt-4">Unmatched Precision</h2>
          </div>
          <div className="scroll-text mb-4 opacity-0">
            <span className="text-secondary text-xs uppercase tracking-[0.5em]">The Lifestyle</span>
            <h2 className="text-4xl md:text-7xl font-serif text-white mt-4">A Legacy Owned</h2>
          </div>
        </div>
      </div>
    </section>
  );
};
