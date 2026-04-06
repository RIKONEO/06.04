import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useTheme } from '../ui/ThemeProvider';
import { useLanguage } from '../ui/LanguageProvider';
import { X, Sparkles, ArrowRight, Crown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';

const piercingTypes = (t) => [
  { id: 'Nose Piercings', name: t('quiz.nose'), icon: '👃' },
  { id: 'Belly Rings', name: t('quiz.belly'), icon: '💫' },
  { id: 'Labrets', name: t('quiz.lip'), icon: '💋' },
  { id: 'Ear Piercings', name: t('quiz.ear'), icon: '👂' },
];

const materials = (t) => [
  { id: 'Titanium', name: t('quiz.titanium'), desc: t('quiz.titanium_desc') },
  { id: 'Gold', name: t('quiz.gold'), desc: t('quiz.gold_desc') },
  { id: 'Surgical Steel', name: t('quiz.steel'), desc: t('quiz.steel_desc') },
  { id: 'PTFE', name: t('quiz.ptfe'), desc: t('quiz.ptfe_desc') },
];

// Floating particles component
const FloatingParticles = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-[#D4AF37] rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0, 0.5, 0],
            scale: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 2 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}
    </div>
  );
};

export default function QuizModal({ isOpen, onClose, user }) {
  const { theme, toggleTheme } = useTheme();
  const { t } = useLanguage();
  
  const [selectedPiercing, setSelectedPiercing] = useState(null);

  const handleComplete = () => {
    onClose();
    
    // Mark that user is being redirected from quiz
    sessionStorage.setItem('from_quiz_redirect', 'true');
    
    // Redirect to personalized shop
    if (selectedPiercing) {
      window.location.href = `/Shop?category=${encodeURIComponent(selectedPiercing)}`;
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          {/* Enhanced backdrop with blur */}
          <div className="absolute inset-0 bg-black/60 backdrop-blur-md" />
          
          {/* Animated glow effects in background */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.div
              className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#D4AF37]/20 rounded-full blur-3xl"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.2, 0.3, 0.2],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
              }}
            />
            <motion.div
              className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#D4AF37]/20 rounded-full blur-3xl"
              animate={{
                scale: [1.2, 1, 1.2],
                opacity: [0.3, 0.2, 0.3],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
              }}
            />
          </div>

          <motion.div
            className={`relative w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl ${
              theme === 'dark' 
                ? 'shadow-[#D4AF37]/20' 
                : 'shadow-black/20'
            }`}
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Glassmorphism container with gradient border */}
            <div className={`relative p-8 ${
              theme === 'dark'
                ? 'bg-black/40 backdrop-blur-xl border border-[#D4AF37]/30'
                : 'bg-white/40 backdrop-blur-xl border border-[#D4AF37]/30'
            }`}
            style={{
              boxShadow: theme === 'dark' 
                ? '0 8px 32px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(212, 175, 55, 0.1)'
                : '0 8px 32px rgba(0, 0, 0, 0.1), inset 0 1px 0 rgba(212, 175, 55, 0.2)',
            }}
            >
              {/* Floating particles */}
              <FloatingParticles />

              {/* Top decorative glow */}
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-50" />

              {/* Close button with enhanced styling */}
              <motion.button
                onClick={onClose}
                className={`absolute top-4 right-4 p-2 rounded-full transition-all duration-300 ${
                  theme === 'dark'
                    ? 'bg-white/5 hover:bg-[#D4AF37]/20 text-gray-400 hover:text-[#D4AF37]'
                    : 'bg-black/5 hover:bg-[#D4AF37]/20 text-gray-600 hover:text-[#D4AF37]'
                } backdrop-blur-sm`}
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
              >
                <X className="w-5 h-5" />
              </motion.button>

              {/* Header with enhanced styling */}
              <div className="text-center mb-8 relative">
                {/* Decorative crown icon */}
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.2, type: "spring" }}
                  className="inline-block mb-4"
                >
                  <Crown className="w-8 h-8 text-[#D4AF37] mx-auto" />
                </motion.div>

                {/* Animated sparkles badge */}
                <motion.div 
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#D4AF37]/10 backdrop-blur-sm border border-[#D4AF37]/20 mb-4"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                  <span className="text-[#D4AF37] text-sm uppercase tracking-wider font-medium">
                    {t('quiz.personalize')}
                  </span>
                  <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                </motion.div>

                {/* Title with gradient text */}
                <motion.h2 
                  className="text-3xl font-light bg-gradient-to-r from-[#D4AF37] via-[#F4E4A4] to-[#D4AF37] bg-clip-text text-transparent"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  style={{
                    backgroundSize: '200% auto',
                  }}
                >
                  {t('quiz.piercing_q')}
                </motion.h2>

                {/* Decorative line */}
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '80px' }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                  className="h-0.5 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mt-4"
                />
              </div>

              {/* Piercing type buttons with enhanced animations */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                {piercingTypes(t).map((type, index) => (
                  <motion.button
                    key={type.id}
                    onClick={() => setSelectedPiercing(type.id)}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 + index * 0.1 }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className={`relative p-6 rounded-xl border-2 transition-all duration-300 ${
                      selectedPiercing === type.id
                        ? 'border-[#D4AF37] bg-[#D4AF37]/20 shadow-lg shadow-[#D4AF37]/20'
                        : theme === 'dark'
                          ? 'border-white/10 bg-white/5 hover:border-[#D4AF37]/50 hover:bg-[#D4AF37]/10'
                          : 'border-black/10 bg-black/5 hover:border-[#D4AF37]/50 hover:bg-[#D4AF37]/10'
                    } backdrop-blur-sm overflow-hidden group`}
                  >
                    {/* Button glow effect on hover */}
                    {selectedPiercing === type.id && (
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-[#D4AF37]/0 via-[#D4AF37]/20 to-[#D4AF37]/0"
                        animate={{
                          x: ['-100%', '100%'],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                      />
                    )}
                    
                    <motion.span 
                      className="text-4xl mb-2 block"
                      animate={selectedPiercing === type.id ? {
                        scale: [1, 1.2, 1],
                      } : {}}
                      transition={{
                        duration: 0.5,
                      }}
                    >
                      {type.icon}
                    </motion.span>
                    <span className={`font-medium relative z-10 ${
                      selectedPiercing === type.id ? 'text-[#D4AF37]' : ''
                    }`}>
                      {type.name}
                    </span>

                    {/* Selection checkmark */}
                    {selectedPiercing === type.id && (
                      <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        className="absolute top-2 right-2 w-6 h-6 bg-[#D4AF37] rounded-full flex items-center justify-center"
                      >
                        <svg className="w-4 h-4 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </motion.div>
                    )}
                  </motion.button>
                ))}
              </div>

              {/* Action buttons */}
              <motion.div 
                className="flex justify-end"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
              >
                <motion.div
                  whileHover={{ scale: selectedPiercing ? 1.05 : 1 }}
                  whileTap={{ scale: selectedPiercing ? 0.95 : 1 }}
                >
                  <Button
                    onClick={handleComplete}
                    disabled={!selectedPiercing}
                    className={`bg-[#D4AF37] text-black hover:bg-[#B8960F] disabled:opacity-50 shadow-lg ${
                      selectedPiercing ? 'shadow-[#D4AF37]/50' : ''
                    } transition-all duration-300`}
                  >
                    {t('quiz.show_picks')} 
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </motion.div>
              </motion.div>

              {/* Skip button */}
              <motion.button
                onClick={onClose}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
                whileHover={{ scale: 1.05 }}
                className={`block mx-auto mt-4 text-sm ${
                  theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
                } hover:text-[#D4AF37] transition-colors`}
              >
                {t('quiz.skip')}
              </motion.button>

              {/* Bottom decorative glow */}
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-50" />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
