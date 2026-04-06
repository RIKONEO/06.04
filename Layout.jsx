import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { ThemeProvider, useTheme } from '@/components/ui/ThemeProvider';
import { LanguageProvider } from '@/components/ui/LanguageProvider';
import { useAuth } from '@/lib/AuthContext';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import PromoBar from '@/components/layout/PromoBar';
import QuizModal from '@/components/modals/QuizModal';

import ScrollToTop from '@/components/ScrollToTop';
import { Toaster } from 'sonner';
import { useLocation } from 'react-router-dom';

function LayoutContent({ children, currentPageName }) {
  const { theme } = useTheme();
  const location = useLocation();
  const { user, isAuthenticated } = useAuth();
  const [showQuiz, setShowQuiz] = useState(false);

  
  const isWarehouseDashboard = location.pathname.toLowerCase().includes('warehouse');
  const isHomePage = location.pathname === '/' || location.pathname === '/home';
  const hideLayout = isWarehouseDashboard;



  // Quiz logic - shows on first visit of session (but not after quiz redirect)
  useEffect(() => {
    const hasSeenQuiz = sessionStorage.getItem('quiz_shown');
    const fromQuizRedirect = sessionStorage.getItem('from_quiz_redirect');
    
    if (hasSeenQuiz || isWarehouseDashboard || fromQuizRedirect) {
      // Clear the redirect flag after checking
      if (fromQuizRedirect) {
        sessionStorage.removeItem('from_quiz_redirect');
      }
      return;
    }

    const timer = setTimeout(() => {
      setShowQuiz(true);
      sessionStorage.setItem('quiz_shown', 'true');
    }, 2000);
    return () => clearTimeout(timer);
  }, [isWarehouseDashboard, location.pathname]);



  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-500 ${
      theme === 'dark' 
        ? 'bg-black text-white' 
        : 'bg-white text-gray-900'
    }`}>
    <ScrollToTop />
    <style>{`
        :root {
          --gold: #D4AF37;
          --gold-dark: #B8960F;
          --titanium: #A9A9A9;
        }

        .dark {
          --background: 0 0% 0%;
          --foreground: 0 0% 100%;
        }

        .light {
          --background: 0 0% 100%;
          --foreground: 0 0% 9%;
        }

        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }

        .shimmer {
          background: linear-gradient(90deg, transparent, rgba(212, 175, 55, 0.1), transparent);
          background-size: 200% 100%;
          animation: shimmer 2s infinite;
        }

        .gold-gradient {
          background: linear-gradient(135deg, #D4AF37 0%, #F4E4A4 50%, #D4AF37 100%);
        }

        * {
          scrollbar-width: thin;
          scrollbar-color: #D4AF37 transparent;
        }

        ::-webkit-scrollbar {
          width: 6px;
        }

        ::-webkit-scrollbar-track {
          background: transparent;
        }

        ::-webkit-scrollbar-thumb {
          background: #D4AF37;
          border-radius: 3px;
        }

        /* Smooth page transitions */
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        main {
          animation: fadeIn 0.2s ease-in;
        }
      `}</style>

      {/* Conditionally position header absolutely on home page */}
      {!hideLayout && (
        <div className={isHomePage ? 'fixed top-0 left-0 right-0 z-50' : ''}>
          <PromoBar isHomePage={isHomePage} />
          <Header user={user} isHomePage={isHomePage} />
        </div>
      )}

      <main className={`flex-grow ${isHomePage ? '' : ''}`}>
        {children}
      </main>

      {!hideLayout && <Footer />}
      
      <QuizModal 
        isOpen={showQuiz} 
        onClose={() => setShowQuiz(false)} 
        user={user}
      />

      
      <Toaster 
        position="bottom-right"
        theme={theme}
        richColors
      />
    </div>
  );
}

export default function Layout({ children }) {
  return (
    <LanguageProvider>
      <ThemeProvider>
        <LayoutContent>{children}</LayoutContent>
      </ThemeProvider>
    </LanguageProvider>
  );
}
