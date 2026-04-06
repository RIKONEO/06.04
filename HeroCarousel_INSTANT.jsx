import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';

// Prefetch logic
const prefetchedPages = new Set();
const prefetchPage = (path) => {
  if (prefetchedPages.has(path)) return;
  prefetchedPages.add(path);
  const link = document.createElement('link');
  link.rel = 'prefetch';
  link.href = path;
  document.head.appendChild(link);
};

const slides = [
  {
    title: 'GOLD COLLECTION',
    subtitle: 'Luxurious & Elegant',
    cta: 'SHOP NOW',
  },
  {
    title: 'PREMIUM TITANIUM',
    subtitle: 'Hypoallergenic & Durable',
    cta: 'DISCOVER MORE',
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
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  // Auto-advance slides
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  // Auto-advance videos
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % videoIds.length);
      setIsVideoLoaded(false); // Reset load state for new video
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  // Preload next video URL in background (link preload, not iframe)
  useEffect(() => {
    const nextIndex = (activeIndex + 1) % videoIds.length;
    const nextVideoId = videoIds[nextIndex];
    
    // Preconnect to Cloudflare Stream
    const preconnect = document.createElement('link');
    preconnect.rel = 'preconnect';
    preconnect.href = 'https://customer-aojp05t3bsfytczm.cloudflarestream.com';
    document.head.appendChild(preconnect);
    
    // DNS prefetch for next video
    const dnsPrefetch = document.createElement('link');
    dnsPrefetch.rel = 'dns-prefetch';
    dnsPrefetch.href = 'https://customer-aojp05t3bsfytczm.cloudflarestream.com';
    document.head.appendChild(dnsPrefetch);

    return () => {
      preconnect.remove();
      dnsPrefetch.remove();
    };
  }, [activeIndex]);

  // Fallback poster images (first frame thumbnails from Cloudflare Stream)
  const getPosterUrl = (videoId) => {
    return `https://customer-aojp05t3bsfytczm.cloudflarestream.com/${videoId}/thumbnails/thumbnail.jpg?time=0s&height=1080`;
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black -mt-[140px] sm:-mt-[160px] md:-mt-[180px]">
      {/* SINGLE ACTIVE VIDEO - Much faster! */}
      <div className="absolute inset-0 z-0">
        {/* Background poster image - loads instantly */}
        <div 
          className="absolute inset-0 bg-cover bg-center transition-opacity duration-500"
          style={{
            backgroundImage: `url(${getPosterUrl(videoIds[activeIndex])})`,
            opacity: isVideoLoaded ? 0 : 1,
          }}
        />

        {/* Active video iframe - only ONE at a time */}
        <iframe
          key={activeIndex} // Force remount on video change
          src={`https://customer-aojp05t3bsfytczm.cloudflarestream.com/${videoIds[activeIndex]}/iframe?autoplay=true&muted=true&loop=true&controls=false&preload=auto&defaultTextTrack=false`}
          className="hero-video"
          style={{
            opacity: isVideoLoaded ? 1 : 0,
            transition: 'opacity 0.5s ease-in-out',
          }}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          loading="eager"
          onLoad={() => {
            // Give iframe time to actually start playing
            setTimeout(() => setIsVideoLoaded(true), 500);
          }}
          title={`Hero video ${activeIndex + 1}`}
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/60 z-20 pointer-events-none" />
      </div>

      {/* Content Overlay */}
      <div className="absolute inset-0 flex items-center justify-center z-30 pt-[140px] sm:pt-[160px] md:pt-[180px]">
        <div className="text-center text-white max-w-6xl px-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={`slide-${current}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6 }}
            >
              {/* Title */}
              <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-light tracking-wider leading-tight mb-6 drop-shadow-2xl">
                {slides[current].title}
              </h2>

              {/* Subtitle */}
              <p className="text-lg sm:text-2xl md:text-3xl lg:text-4xl text-gray-100 font-light tracking-wide mb-10 drop-shadow-lg">
                {slides[current].subtitle}
              </p>

              {/* CTA Button */}
              <Link
                to="/Shop"
                onMouseEnter={() => prefetchPage('/Shop')}
                onFocus={() => prefetchPage('/Shop')}
                className="inline-flex items-center gap-2 bg-[#D4AF37] text-black px-8 sm:px-12 py-3 sm:py-4 font-medium uppercase tracking-wider text-sm sm:text-base hover:bg-[#B8960F] transition-colors duration-300 shadow-2xl"
              >
                <span>{slides[current].cta}</span>
                <span>→</span>
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation Dots */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-40 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === current 
                ? 'bg-[#D4AF37] w-12' 
                : 'bg-white/40 hover:bg-white/60 w-2'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* CSS for perfect video scaling */}
      <style jsx>{`
        .hero-video {
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          border: none;
          pointer-events: none;
          width: 100vw;
          height: calc(100vh + 180px);
          min-width: 100%;
          min-height: calc(100vh + 180px);
          /* Prevent blur */
          image-rendering: -webkit-optimize-contrast;
          image-rendering: crisp-edges;
          backface-visibility: hidden;
          -webkit-font-smoothing: subpixel-antialiased;
          /* Force hardware acceleration */
          will-change: opacity;
          transform: translateX(-50%) translateZ(0);
        }

        /* Portrait/vertical screens */
        @media (max-aspect-ratio: 16/9) {
          .hero-video {
            height: calc(100vh + 180px);
            width: auto;
            min-width: 177.78vh;
          }
        }

        /* Landscape/horizontal screens */
        @media (min-aspect-ratio: 16/9) {
          .hero-video {
            width: 100vw;
            height: auto;
            min-height: calc(56.25vw + 180px);
          }
        }

        /* Mobile portrait */
        @media (max-width: 768px) and (orientation: portrait) {
          .hero-video {
            height: calc(100vh + 140px);
            transform: translateX(-50%) scale(1.15) translateZ(0);
            image-rendering: -webkit-optimize-contrast;
          }
        }

        /* Mobile landscape */
        @media (max-width: 768px) and (orientation: landscape) {
          .hero-video {
            height: calc(100vh + 140px);
            transform: translateX(-50%) scale(1.05) translateZ(0);
          }
        }

        /* Tablet */
        @media (min-width: 769px) and (max-width: 1024px) {
          .hero-video {
            height: calc(100vh + 160px);
            transform: translateX(-50%) scale(1.02) translateZ(0);
          }
        }

        /* Ultra-wide (21:9) */
        @media (min-aspect-ratio: 21/9) {
          .hero-video {
            height: calc(100vh + 180px);
            width: auto;
            min-width: 235vh;
          }
        }

        /* Super ultra-wide (32:9) */
        @media (min-aspect-ratio: 32/9) {
          .hero-video {
            height: calc(100vh + 180px);
            width: auto;
            min-width: 355vh;
          }
        }

        /* Very tall screens */
        @media (max-aspect-ratio: 9/16) {
          .hero-video {
            height: calc(100vh + 180px);
            width: auto;
            min-width: 200vh;
            transform: translateX(-50%) scale(1.3) translateZ(0);
          }
        }
      `}</style>
    </div>
  );
}
