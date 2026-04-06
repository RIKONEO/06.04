import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const slides = [
  {
    title: 'GOLD COLLECTION',
    subtitle: 'Luxurious & Elegant',
    cta: 'SHOP NOW',
  },
  {
    title: 'PREMIUM TITANIUM',
    subtitle: 'Hypoallergenic & Durable',
    cta: 'SHOP NOW',
  },
];

const videoIds = [
  '090828721fb35cd01447d3bb6cb56667',
  'e4479145ebb2342644eb24496217bf25',
  'f7bd446277517c234e5704f7c66e3bac',
  'e50f1498d0a326ad6fcce5e65a9c74ca',
];

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % videoIds.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    // Using min-h-screen ensures it covers at least full viewport
    <div className="relative w-full min-h-screen h-screen overflow-hidden">
      {/* VIDEO BACKGROUNDS - ALL ALWAYS RENDERED */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {videoIds.map((id, index) => {
          const isActive = index === activeIndex;
          
          return (
            <div
              key={id}
              className="absolute inset-0 overflow-hidden"
              style={{
                zIndex: isActive ? 10 : 0,
                opacity: isActive ? 1 : 0,
                transition: 'opacity 1.5s ease-in-out',
              }}
            >
              {/* Wrapper to ensure perfect coverage */}
              <div className="absolute inset-0 flex items-center justify-center bg-black">
                <iframe
                  src={`https://customer-aojp05t3bsfytczm.cloudflarestream.com/${id}/iframe?autoplay=true&muted=true&loop=true&controls=false&preload=auto`}
                  className="absolute border-none"
                  style={{
                    // Critical mobile fix: use larger dimensions to ensure coverage
                    width: '100vw',
                    height: '100vh',
                    minWidth: '100%',
                    minHeight: '100%',
                    // Increased scale for better mobile coverage
                    transform: 'scale(1.2)',
                    transformOrigin: 'center center',
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    marginLeft: '-50vw',
                    marginTop: '-50vh',
                    pointerEvents: 'none',
                  }}
                  allow="autoplay; fullscreen; encrypted-media"
                  title={`Hero video ${index + 1}`}
                />
              </div>
            </div>
          );
        })}
        
        {/* Darkening overlay for better text readability */}
        <div className="absolute inset-0 bg-black/30 z-20 pointer-events-none" />
      </div>

      {/* Content Overlay */}
      <div className="absolute inset-0 flex items-center justify-center z-30 px-4">
        <div className="text-center text-white w-full max-w-4xl">
          <AnimatePresence mode="wait">
            <motion.h2
              key={`title-${current}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6 }}
              className="text-4xl sm:text-6xl md:text-8xl font-light mb-4 md:mb-6 tracking-wider leading-tight"
            >
              {slides[current].title}
            </motion.h2>

            <motion.p
              key={`subtitle-${current}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-lg sm:text-2xl md:text-4xl mb-8 md:mb-10 text-gray-100 font-light"
            >
              {slides[current].subtitle}
            </motion.p>

            <motion.div
              key={`cta-${current}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Link
                to="/Shop"
                className="inline-block bg-[#D4AF37] text-black px-8 sm:px-12 py-3 sm:py-4 font-medium uppercase tracking-wider text-base sm:text-lg hover:bg-[#B8960F] transition-colors"
              >
                {slides[current].cta} →
              </Link>
            </motion.div>
          </AnimatePresence>

          {/* Video indicators */}
          <div className="flex justify-center gap-2 mt-8 md:mt-12">
            {videoIds.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === activeIndex 
                    ? 'bg-[#D4AF37] w-8' 
                    : 'bg-white/50 hover:bg-white/75'
                }`}
                aria-label={`Go to video ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
