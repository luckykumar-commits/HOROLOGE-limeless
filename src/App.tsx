import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CollectionGrid } from './components/CollectionGrid';
import { Scrollytelling } from './components/Scrollytelling';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';
import { CustomCursor } from './components/CustomCursor';
import { Preloader } from './components/Preloader';
import { RippleButton } from './components/RippleButton';
import { QuoteCarousel } from './components/QuoteCarousel';
import { CollectionsPage } from './pages/CollectionsPage';
import { AboutPage } from './pages/AboutPage';
import { CraftsmanshipPage } from './pages/CraftsmanshipPage';
import { ContactPage } from './pages/ContactPage';

const HomePage = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
  >
    <Hero />
    
    <QuoteCarousel />

    <CollectionGrid />

    {/* Heritage Preview Section */}
    <section className="py-32 bg-primary px-6 md:px-12 border-y border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
        <div className="flex-1 space-y-8">
          <span className="text-secondary text-xs uppercase tracking-[0.5em]">Our Legacy</span>
          <h2 className="text-5xl md:text-7xl font-serif text-white text-left">A Century of <br /><span className="italic gold-text">Excellence</span></h2>
          <p className="text-white/50 text-lg font-light leading-relaxed">
            Since 1924, HOROLOGE has been at the forefront of Swiss watchmaking. Our heritage is built on a foundation of uncompromising quality and a passion for horological art.
          </p>
          <RippleButton variant="outline">Discover Our Story</RippleButton>
        </div>
        <div className="flex-1 grid grid-cols-2 gap-4">
          <div className="space-y-4 pt-12">
            <img src="/images/horologe_2.png" alt="Vintage Watch" className="gold-border aspect-[3/4] object-cover" referrerPolicy="no-referrer" />
            <img src="/images/horologe_5.png" alt="Watchmaking" className="gold-border aspect-square object-cover" referrerPolicy="no-referrer" />
          </div>
          <div className="space-y-4">
            <img src="/images/horologe_7.png" alt="Detail" className="gold-border aspect-square object-cover" referrerPolicy="no-referrer" />
            <img src="/images/horologe_9.png" alt="Atelier" className="gold-border aspect-[3/4] object-cover" referrerPolicy="no-referrer" />
          </div>
        </div>
      </div>
    </section>
    
    {/* Scrollytelling Narrative Section */}
    <Scrollytelling />

    {/* Mixed Media / Detail Section */}
    <section className="py-32 bg-primary px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative group">
            <div className="absolute -inset-4 bg-secondary/5 rounded-full blur-3xl group-hover:bg-secondary/10 transition-colors duration-700" />
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className="relative aspect-square gold-border overflow-hidden"
            >
              <img
                src="/images/horologe_8.png"
                alt="Watch Detail"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              {/* Animated SVG Overlay */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100">
                <motion.circle
                  cx="50" cy="50" r="45"
                  fill="none"
                  stroke="rgba(198, 169, 98, 0.2)"
                  strokeWidth="0.1"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  transition={{ duration: 2, ease: "easeInOut" }}
                />
              </svg>
            </motion.div>
          </div>
          
          <div className="space-y-8 text-left">
            <span className="text-secondary text-xs uppercase tracking-[0.4em]">The Masterpiece</span>
            <h2 className="text-4xl md:text-6xl text-white font-serif leading-tight">
              Where Engineering <br /> Meets <span className="italic gold-text">Artistry</span>
            </h2>
            <p className="text-white/50 text-lg font-light leading-relaxed">
              Every HOROLOGE timepiece is a symphony of hundreds of microscopic parts, each hand-finished to perfection. Our artisans spend months on a single movement, ensuring that what you wear is not just a watch, but a piece of history.
            </p>
            <RippleButton variant="outline">Learn More</RippleButton>
          </div>
        </div>
      </div>
    </section>

    <Testimonials />

    {/* Final CTA Section */}
    <section className="py-40 bg-primary relative overflow-hidden border-t border-white/5">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-secondary/5 rounded-full blur-[150px]" />
      </div>
      
      <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
        <span className="text-secondary text-xs uppercase tracking-[0.5em] mb-8 block">
          Your Legacy Awaits
        </span>
        <h2 className="text-5xl md:text-8xl font-serif text-white mb-12 tracking-tight">
          Own Your <span className="italic gold-text">Time</span>
        </h2>
        <RippleButton className="px-16 py-6 font-bold">
          Book a Private Viewing
        </RippleButton>
      </div>
    </section>
  </motion.div>
);

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const location = useLocation();

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative bg-primary min-h-screen selection:bg-secondary selection:text-primary overflow-x-hidden">
      <CustomCursor />
      
      <AnimatePresence>
        {isLoading && <Preloader />}
      </AnimatePresence>

      {!isLoading && (
        <>
          <Navbar />
          <main>
            <AnimatePresence mode="wait">
              <Routes location={location}>
                <Route path="/" element={<HomePage />} />
                <Route path="/collections" element={<CollectionsPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/craftsmanship" element={<CraftsmanshipPage />} />
                <Route path="/contact" element={<ContactPage />} />
              </Routes>
            </AnimatePresence>
          </main>
          <Footer />
        </>
      )}
    </div>
  );
}
