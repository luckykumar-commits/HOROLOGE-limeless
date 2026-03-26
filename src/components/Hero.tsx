import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { RippleButton } from './RippleButton';

gsap.registerPlugin(ScrollTrigger);

const WorkingClock = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const seconds = time.getSeconds();
  const minutes = time.getMinutes();
  const hours = time.getHours();

  const secondDegrees = (seconds / 60) * 360;
  const minuteDegrees = (minutes / 60) * 360 + (seconds / 60) * 6;
  const hourDegrees = (hours / 12) * 360 + (minutes / 60) * 30;

  return (
    <div className="relative inline-flex w-[0.72em] h-[0.72em] border-[1.5px] md:border-[2.5px] border-secondary/40 rounded-full mx-[0.05em] align-middle translate-y-[0.02em]">
      {/* Hour Hand */}
      <div 
        className="absolute bottom-1/2 left-1/2 w-[1.5px] h-[22%] bg-white/90 origin-bottom"
        style={{ transform: `translateX(-50%) rotate(${hourDegrees}deg)` }}
      />
      {/* Minute Hand */}
      <div 
        className="absolute bottom-1/2 left-1/2 w-[1px] h-[32%] bg-white/70 origin-bottom"
        style={{ transform: `translateX(-50%) rotate(${minuteDegrees}deg)` }}
      />
      {/* Second Hand */}
      <div 
        className="absolute bottom-1/2 left-1/2 w-[0.5px] h-[38%] bg-secondary origin-bottom"
        style={{ transform: `translateX(-50%) rotate(${secondDegrees}deg)` }}
      />
      {/* Center Dot */}
      <div className="absolute top-1/2 left-1/2 w-[3px] h-[3px] bg-secondary rounded-full -translate-x-1/2 -translate-y-1/2 z-10" />
      
      {/* Hour Markers */}
      {[...Array(12)].map((_, i) => (
        <div 
          key={i}
          className="absolute inset-0 flex justify-center"
          style={{ transform: `rotate(${i * 30}deg)` }}
        >
          <div className="w-[1px] h-[12%] bg-white/20" />
        </div>
      ))}
    </div>
  );
};

export const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 1000], [0, 200]);
  const bgScale = useTransform(scrollY, [0, 1000], [1, 1.1]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Initial state
      gsap.set('.hero-text-reveal', { y: 100, opacity: 0 });

      const tl = gsap.timeline();

      tl.to('.hero-text-reveal', {
        y: 0,
        opacity: 1,
        duration: 1.2,
        stagger: 0.15,
        ease: 'expo.out',
      });

      // Parallax effect on mouse move
      const handleMouseMove = (e: MouseEvent) => {
        const { clientX, clientY } = e;
        const xPos = (clientX / window.innerWidth - 0.5) * 20;
        const yPos = (clientY / window.innerHeight - 0.5) * 20;

        gsap.to('.parallax-bg', {
          x: xPos,
          y: yPos,
          duration: 1,
          ease: 'power2.out'
        });
      };

      window.addEventListener('mousemove', handleMouseMove);
      return () => window.removeEventListener('mousemove', handleMouseMove);
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-black"
    >
      {/* Background Image with Parallax and Zoom */}
      <motion.div 
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 z-0"
      >
        <img 
          src="/images/horologe_11.jpg" 
          alt="Background" 
          className="w-full h-full object-cover opacity-30 blur-[2px]"
          referrerPolicy="no-referrer"
        />
        {/* Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
        <div className="absolute inset-0 bg-black/60" />
      </motion.div>

      {/* Parallax Background Layer (Light Effect) */}
      <div className="parallax-bg absolute inset-0 pointer-events-none opacity-40 z-[1]">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,_rgba(198,169,98,0.1),transparent_70%)]" />
      </div>

      {/* Central Content */}
      <div className="relative z-10 text-center px-6 max-w-7xl w-full h-full flex flex-col items-center justify-center">
        <div className="overflow-hidden mb-6">
          <span className="hero-text-reveal block text-xs md:text-sm uppercase tracking-[0.6em] text-secondary font-semibold">
            LUXURY WATCH
          </span>
        </div>
        
        <div className="relative">
          <h1 className="hero-text-reveal text-5xl md:text-9xl font-serif text-white tracking-tight leading-[0.85] z-0">
            <span className="inline-flex items-center justify-center">
              <WorkingClock />
              <span className="ml-[0.05em]">NE</span>
              <span className="ml-[0.2em]">SECOND</span>
            </span>
            <br />
            <span className="inline-flex items-baseline">
              <span className="italic lowercase text-4xl md:text-7xl font-serif mr-4 text-white/40">at a</span>
              <span>TIME</span>
            </span>
          </h1>
        </div>

        {/* Bottom Content */}
        <div className="absolute bottom-12 left-6 md:left-12 right-6 md:right-12 flex flex-col md:flex-row items-end justify-between gap-8">
          <div className="max-w-md text-left overflow-hidden">
            <p className="hero-text-reveal text-white/90 text-sm md:text-base font-light leading-relaxed tracking-wide drop-shadow-md">
              Experience time like never before, with each second revealing a new chapter in the story of precision, craftsmanship, and elegance.
            </p>
          </div>

          <div className="hero-text-reveal">
            <RippleButton className="px-12 py-5 font-bold shadow-2xl">
              Shop Collection
            </RippleButton>
          </div>
        </div>
      </div>

      {/* Subtle Background Lighting */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-[2]">
        <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-30" 
          style={{ background: 'radial-gradient(circle, rgba(198,169,98,0.05) 0%, transparent 70%)' }}
        />
      </div>
    </section>
  );
};
