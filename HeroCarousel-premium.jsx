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

// Floating particles for extra visual interest
const FloatingParticles = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-25">
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-[#D4AF37] rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0, 0.6, 0],
            scale: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}
    </div>
  );
};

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
    <div className="relative w-full h-screen overflow-hidden bg-black">
      {/* VIDEO BACKGROUNDS */}
      <div className="absolute inset-0 z-0">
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
              <div className="absolute inset-0 w-full h-full">
                <iframe
                  src={`https://customer-aojp05t3bsfytczm.cloudflarestream.com/${id}/iframe?autoplay=true&muted=true&loop=true&controls=false&preload=auto`}
                  className="absolute border-none"
                  style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    width: 'max(100vw, 177.78vh)',
                    height: 'max(100vh, 56.25vw)',
                    minWidth: '100vw',
                    minHeight: '100vh',
                    transform: 'translate(-50%, -50%) scale(1.05)',
                    pointerEvents: 'none',
                  }}
                  allow="autoplay; fullscreen; encrypted-media"
                  title={`Hero video ${index + 1}`}
                />
              </div>
            </div>
          );
        })}
        
        {/* Multi-layer gradient for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/70 z-20 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/20 z-20 pointer-events-none" />
        
        {/* Vignette effect */}
        <div className="absolute inset-0 z-20 pointer-events-none" 
          style={{
            boxShadow: 'inset 0 0 100px rgba(0,0,0,0.5)',
          }}
        />
      </div>

      {/* Floating particles for premium feel */}
      <FloatingParticles />

      {/* Content Overlay */}
      <div className="absolute inset-0 flex items-center justify-center z-30 px-4 py-8">
        <div className="text-center text-white w-full max-w-4xl">
          <AnimatePresence mode="wait">
            {/* Decorative line above title */}
            <motion.div
              key={`line-top-${current}`}
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: '80px', opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="h-0.5 bg-[#D4AF37] mx-auto mb-6"
            />

            <motion.h2
              key={`title-${current}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6 }}
              className="text-4xl xs:text-5xl sm:text-6xl md:text-8xl font-light mb-3 sm:mb-4 md:mb-6 tracking-wider leading-tight"
              style={{
                textShadow: '0 2px 20px rgba(0,0,0,0.7), 0 4px 40px rgba(0,0,0,0.5), 0 0 80px rgba(212,175,55,0.3)',
              }}
            >
              {slides[current].title}
            </motion.h2>

            {/* Decorative line below title */}
            <motion.div
              key={`line-bottom-${current}`}
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: '120px', opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="h-0.5 bg-[#D4AF37] mx-auto mb-4 sm:mb-6"
            />

            <motion.p
              key={`subtitle-${current}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="text-base xs:text-lg sm:text-2xl md:text-4xl mb-6 sm:mb-8 md:mb-10 text-gray-100 font-light"
              style={{
                textShadow: '0 2px 15px rgba(0,0,0,0.6)',
              }}
            >
              {slides[current].subtitle}
            </motion.p>

            <motion.div
              key={`cta-${current}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-8 sm:mb-0"
            >
              <Link
                to="/Shop"
                className="inline-block bg-[#D4AF37] text-black px-8 xs:px-10 sm:px-12 py-3 xs:py-3.5 sm:py-4 font-medium uppercase tracking-wider text-sm xs:text-base sm:text-lg hover:bg-[#B8960F] transition-all duration-300 shadow-2xl hover:shadow-[#D4AF37]/50 hover:scale-105"
              >
                {slides[current].cta} →
              </Link>
            </motion.div>
          </AnimatePresence>

          {/* Video indicators */}
          <div className="flex justify-center gap-2 mt-6 sm:mt-8 md:mt-12">
            {videoIds.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === activeIndex 
                    ? 'bg-[#D4AF37] w-8 shadow-lg shadow-[#D4AF37]/50' 
                    : 'bg-white/50 hover:bg-white/75 w-2'
                }`}
                aria-label={`Go to video ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Animated scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 1, repeat: Infinity, repeatType: "reverse" }}
      >
        <div className="flex flex-col items-center gap-2 text-white/60">
          <span className="text-xs uppercase tracking-widest hidden sm:block font-light">Scroll</span>
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
            <motion.div
              className="w-1 h-2 bg-[#D4AF37] rounded-full"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
