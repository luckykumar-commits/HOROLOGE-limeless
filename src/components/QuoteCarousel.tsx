import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const quotes = [
  "Time is the ultimate luxury. We simply provide the instrument to measure its magnificence.",
  "A watch is not just a tool for time; it's a legacy you wear on your wrist.",
  "Precision is the soul of elegance. Every second is a masterpiece in the making."
];

export const QuoteCarousel: React.FC = () => {
  const [index, setIndex] = useState(0);
  const textRef = useRef<HTMLHeadingElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      const tl = gsap.timeline({
        repeat: -1,
        onRepeat: () => {
          setIndex((prev) => (prev + 1) % quotes.length);
        }
      });

      tl.fromTo(textRef.current, 
        { opacity: 0, y: 20 }, 
        { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
      )
      .to({}, { duration: 3 }) // Hold
      .to(textRef.current, 
        { opacity: 0, y: -20, duration: 1, ease: "power3.in" }
      );
    }, textRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="py-40 bg-primary text-center relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6">
        <h2
          ref={textRef}
          className="text-3xl md:text-5xl text-white font-serif leading-relaxed italic h-[150px] md:h-[200px] flex items-center justify-center"
        >
          "{quotes[index]}"
        </h2>
        <div
          ref={lineRef}
          className="h-px bg-secondary mx-auto mt-12 w-[100px]"
        />
      </div>
    </section>
  );
};
