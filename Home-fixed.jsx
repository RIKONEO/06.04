import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { useTheme } from '@/components/ui/ThemeProvider';
import { useLanguage } from '@/components/ui/LanguageProvider';
import ProductCard from '@/components/products/ProductCard';
import HeroCarousel from '@/components/layout/HeroCarousel';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles, Shield, Gem, Crown, Star, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';



const categories = [
  { name: 'Nose Piercings', slug: 'Nose Screw', image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/698234b86174d40f10a9e619/4b1e7ed66_profilebeautifulgirl-scaled.png' },
  { name: 'Belly Piercings', slug: 'Belly', image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/698234b86174d40f10a9e619/21d9b77c0_portrait-shy-blonde-girl-posing-studio2000-2.jpg' },
  { name: 'Labret', slug: 'Labret', image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/698234b86174d40f10a9e619/088f9e302_fotor_creation_2026-02-081.jpg' },
  { name: 'Click Rings', slug: 'Click Ring', image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/698234b86174d40f10a9e619/bef544cc0_conchhelixpiercingsclose.jpg' },
];

export default function Home() {
  const { theme } = useTheme();
  const { t, translateCategory } = useLanguage();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loadUser = async () => {
      try {
        const currentUser = await base44.auth.me();
        setUser(currentUser);
      } catch (e) {}
    };
    loadUser();
  }, []);

  const { data: products = [] } = useQuery({
    queryKey: ['products'],
    queryFn: () => base44.entities.Product.list(),
  });

  const { data: wishlistItems = [] } = useQuery({
    queryKey: ['wishlist', user?.email],
    queryFn: () => user ? base44.entities.WishlistItem.filter({ user_email: user.email }) : [],
    enabled: !!user,
  });

  const wishlistedIds = wishlistItems.map(item => item.product_id);
  const featuredProducts = products.filter(p => p.featured).slice(0, 8);
  const newArrivals = products.slice(0, 4);

  return (
    <div className="overflow-hidden">
      {/* Hero Carousel */}
      <HeroCarousel />

      {/* Categories Section - Solid background, no padding-top hack */}
      <section className={`py-24 ${theme === 'dark' ? 'bg-black' : 'bg-white'}`}>
        <div className="w-full px-4 sm:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-light mb-6">{t('home.shop_by_category')}</h2>
            <p className={`text-lg md:text-xl ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              {t('home.find_perfect')}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {categories.map((cat, index) => (
              <motion.div
                key={cat.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link to={createPageUrl('Shop') + `?category=${encodeURIComponent(cat.slug)}`}>
                  <div className="group relative aspect-[3/4] rounded-xl overflow-hidden">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                      <h3 className="text-white text-2xl md:text-3xl font-medium">{translateCategory(cat.name)}</h3>
                      <span className="text-[#D4AF37] text-base md:text-lg flex items-center gap-2 mt-2 group-hover:gap-3 transition-all">
                        {t('home.explore')} <ArrowRight className="w-5 h-5" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section - Solid background */}
      <section className={`py-28 px-4 sm:px-8 ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              user={user}
              isWishlisted={wishlistedIds.includes(product.id)}
            />
          ))}
        </div>
      </section>

      {/* USP Section - Solid background */}
      <section className={`py-28 ${theme === 'dark' ? 'bg-black' : 'bg-white'}`}>
        <div className="w-full px-4 sm:px-8">
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center p-12">
              <div className="w-24 h-24 mx-auto mb-8 rounded-full bg-[#D4AF37]/10 flex items-center justify-center">
                <Shield className="w-12 h-12 text-[#D4AF37]" />
              </div>
              <h3 className="text-2xl font-medium mb-4">{t('home.100_hypo')}</h3>
              <p className={`text-lg ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                {t('home.hypo_desc')}
              </p>
            </div>
            <div className="text-center p-12">
              <div className="w-24 h-24 mx-auto mb-8 rounded-full bg-[#D4AF37]/10 flex items-center justify-center">
                <Gem className="w-12 h-12 text-[#D4AF37]" />
              </div>
              <h3 className="text-2xl font-medium mb-4">{t('home.premium_quality')}</h3>
              <p className={`text-lg ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                {t('home.quality_desc')}
              </p>
            </div>
            <div className="text-center p-12">
              <div className="w-24 h-24 mx-auto mb-8 rounded-full bg-[#D4AF37]/10 flex items-center justify-center">
                <Crown className="w-12 h-12 text-[#D4AF37]" />
              </div>
              <h3 className="text-2xl font-medium mb-4">{t('home.black_membership')}</h3>
              <p className={`text-lg ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                {t('home.membership_desc')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Google Reviews - Solid background */}
      <section className={`py-32 ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <div className="w-full px-4 sm:px-8">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-light mb-6">{t('home.what_customers_say')}</h2>
            <p className={`text-lg md:text-xl mb-8 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              {t('home.real_reviews')}
            </p>
            <div className="flex items-center justify-center gap-4 mb-8">
              <div className="flex gap-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-7 h-7 fill-[#D4AF37] text-[#D4AF37]" />
                ))}
              </div>
              <span className="text-2xl font-medium">5.0</span>
              <span className={`text-lg ${theme === 'dark' ? 'text-gray-500' : 'text-gray-600'}`}>
                (11 {t('home.reviews')})
              </span>
            </div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`p-6 rounded-xl ${theme === 'dark' ? 'bg-black' : 'bg-white'}`}
            >
              <div className="flex gap-2 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#D4AF37] text-[#D4AF37]" />
                ))}
              </div>
              <p className="mb-6 text-base leading-relaxed">
                Ich bin absolut begeistert von diesem Piercing-Onlineshop! Die Auswahl an Schmuckstücken ist riesig und von höchster Qualität.
              </p>
              <p className="font-medium text-base">Sina Schlüter</p>
              <p className={`text-sm ${theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}`}>2025.01.27</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className={`p-6 rounded-xl ${theme === 'dark' ? 'bg-black' : 'bg-white'}`}
            >
              <div className="flex gap-2 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#D4AF37] text-[#D4AF37]" />
                ))}
              </div>
              <p className="mb-6 text-base leading-relaxed">
                This supplier is fantastic! The quality of their piercing jewelry is unmatched, and their fast shipping is a huge plus. 5 stars from here!! 🤘🏻
              </p>
              <p className="font-medium text-base">Dennis Rasmussen</p>
              <p className={`text-sm ${theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}`}>2025.01.27</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className={`p-6 rounded-xl ${theme === 'dark' ? 'bg-black' : 'bg-white'}`}
            >
              <div className="flex gap-2 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#D4AF37] text-[#D4AF37]" />
                ))}
              </div>
              <p className="mb-6 text-base leading-relaxed">
                Ich habe zum ersten Mal Schmuck bei „I Got Piercings" bestellt und bin wirklich begeistert! Die Qualität des Schmucks ist top.
              </p>
              <p className="font-medium text-base">Vanessa Louis</p>
              <p className={`text-sm ${theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}`}>2025.01.27</p>
            </motion.div>
          </div>

          <div className="text-center">
            <a
              href="https://www.trustindex.io/reviews/www.igotpiercings.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-lg border-2 border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37]/10 transition-colors text-base font-medium"
            >
              {t('home.view_all_reviews')}
              <ExternalLink className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* CTA Section - Solid background */}
      <section className={`py-32 ${theme === 'dark' ? 'bg-black' : 'bg-white'}`}>
        <div className="w-full px-4 sm:px-8">
          <div className={`relative overflow-hidden rounded-3xl p-16 md:p-32 ${
            theme === 'dark' ? 'bg-gradient-to-br from-[#D4AF37]/20 to-gray-900' : 'bg-gradient-to-br from-[#D4AF37]/10 to-gray-100'
          }`}>
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4AF37]/20 rounded-full blur-3xl" />
            <div className="relative z-10 text-center max-w-3xl mx-auto">
              <Crown className="w-16 h-16 mx-auto mb-8 text-[#D4AF37]" />
              <h2 className="text-4xl md:text-6xl font-light mb-8">
                {t('home.join_black')} <span className="text-[#D4AF37] font-medium">{t('home.black')}</span> {t('home.circle')}
              </h2>
              <p className={`text-xl md:text-2xl mb-12 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                {t('home.black_desc')}
              </p>
              <Link to={createPageUrl('BlackMembership')}>
                <Button className="bg-[#D4AF37] text-black hover:bg-[#B8960F] px-16 py-7 text-lg uppercase tracking-wider">
                  {t('home.become_member')} <ArrowRight className="w-6 h-6 ml-3" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
