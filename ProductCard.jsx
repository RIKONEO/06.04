import React, { useState } from 'react';
import { createPageUrl } from '@/utils';
import { base44 } from '@/api/base44Client';
import { useTheme } from '../ui/ThemeProvider';
import { useLanguage } from '../ui/LanguageProvider';
import { Heart, ShoppingBag, Eye, Star } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

// ─── Material badge config ─────────────────────────────────────────────────
const MATERIAL_CONFIG = {
  'Surgical Steel': {
    label: '⚙ Surgical Steel',
    light: 'bg-slate-100 text-slate-600 border border-slate-300',
    dark:  'bg-slate-800 text-slate-300 border border-slate-600',
  },
  'Titanium': {
    label: '◈ Titanium',
    light: 'bg-blue-50 text-blue-600 border border-blue-200',
    dark:  'bg-blue-950 text-blue-300 border border-blue-700',
  },
  'Gold': {
    label: '✦ Gold',
    light: 'bg-yellow-50 text-yellow-700 border border-[#D4AF37]/50',
    dark:  'bg-yellow-950 text-yellow-300 border border-yellow-700',
  },
};

function MaterialBadges({ materials, theme }) {
  if (!Array.isArray(materials) || materials.length === 0) return null;
  const toShow = materials.filter(m => MATERIAL_CONFIG[m]);
  if (toShow.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-1 mt-2">
      {toShow.map(m => (
        <span
          key={m}
          className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
            theme === 'dark' ? MATERIAL_CONFIG[m].dark : MATERIAL_CONFIG[m].light
          }`}
        >
          {MATERIAL_CONFIG[m].label}
        </span>
      ))}
    </div>
  );
}

// ─── Main Component ────────────────────────────────────────────────────────
export default function ProductCard({ product, user, isWishlisted }) {
  const { theme } = useTheme();
  const { t, translateProductName } = useLanguage();
  const [isHovered, setIsHovered] = useState(false);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [isTogglingWishlist, setIsTogglingWishlist] = useState(false);
  const queryClient = useQueryClient();

  const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) { base44.auth.redirectToLogin(); return; }

    setIsAddingToCart(true);
    try {
      // ✅ list() + find() — filter() doesn't work on custom fields in base44 SDK
      const allItems = await base44.entities.CartItem.list();
      const existingItem = allItems.find(
        i => i.user_email === user.email && i.product_id === product.id
      );

      if (existingItem) {
        await base44.entities.CartItem.update(existingItem.id, {
          quantity: (existingItem.quantity || 1) + 1,
        });
      } else {
        const firstVariantValue = product.variants?.[0]?.values?.[0] || '';
        await base44.entities.CartItem.create({
          user_email: user.email,
          product_id: product.id,
          quantity:   1,
          variant:    firstVariantValue,
        });
      }
      queryClient.invalidateQueries(['cart']);
      toast.success('Added to bag', { description: product.name });
    } catch (error) {
      console.error('Error adding to cart:', error);
      toast.error('Failed to add to bag');
    }
    setIsAddingToCart(false);
  };

  const handleToggleWishlist = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) { base44.auth.redirectToLogin(); return; }

    setIsTogglingWishlist(true);
    try {
      if (isWishlisted) {
        // ✅ list() + find()
        const allItems = await base44.entities.WishlistItem.list();
        const item = allItems.find(
          i => i.user_email === user.email && i.product_id === product.id
        );
        if (item) await base44.entities.WishlistItem.delete(item.id);
      } else {
        await base44.entities.WishlistItem.create({
          user_email: user.email,
          product_id: product.id,
        });
      }
      queryClient.invalidateQueries(['wishlist']);
    } catch (error) {
      console.error('Error toggling wishlist:', error);
    }
    setIsTogglingWishlist(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <a href={createPageUrl('ProductDetail') + `?id=${product.id}`}>
        <div className={`relative overflow-hidden rounded-xl ${
          theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'
        } transition-all duration-500`}>

          {/* Image */}
          <div className="relative aspect-[4/5] overflow-hidden">
            <img
              src={product.image_url || 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800'}
              alt={product.name}
              className={`w-full h-full object-contain transition-transform duration-700 ${
                isHovered ? 'scale-110' : 'scale-100'
              }`}
            />

            {/* Hover overlay */}
            <div className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${
              isHovered ? 'opacity-100' : 'opacity-0'
            }`}>
              <div className="absolute inset-0 flex items-center justify-center gap-3">
                <motion.button
                  initial={{ scale: 0 }}
                  animate={{ scale: isHovered ? 1 : 0 }}
                  transition={{ delay: 0.1 }}
                  onClick={handleAddToCart}
                  disabled={isAddingToCart}
                  className="p-3 bg-[#D4AF37] text-black rounded-full hover:bg-[#B8960F] transition-colors"
                >
                  <ShoppingBag className="w-5 h-5" />
                </motion.button>
                <motion.button
                  initial={{ scale: 0 }}
                  animate={{ scale: isHovered ? 1 : 0 }}
                  transition={{ delay: 0.2 }}
                  className="p-3 bg-white text-black rounded-full hover:bg-gray-100 transition-colors"
                >
                  <Eye className="w-5 h-5" />
                </motion.button>
              </div>
            </div>

            {/* Wishlist button */}
            <button
              onClick={handleToggleWishlist}
              disabled={isTogglingWishlist}
              className={`absolute top-3 right-3 p-2 rounded-full transition-all duration-300 ${
                isWishlisted
                  ? 'bg-red-500 text-white'
                  : theme === 'dark'
                    ? 'bg-gray-800/80 text-white hover:bg-[#D4AF37] hover:text-black'
                    : 'bg-white/80 text-gray-700 hover:bg-[#D4AF37] hover:text-black'
              }`}
            >
              <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
            </button>

            {/* Top-left badges */}
            <div className="absolute top-3 left-3 flex flex-col gap-2">
              {product.featured && (
                <Badge className="bg-[#D4AF37] text-black">
                  <Star className="w-5 h-5 mr-1 fill-current" /> {t('product.featured')}
                </Badge>
              )}
              {product.stock < 10 && product.stock > 0 && (
                <Badge variant="destructive">
                  {t('product.only_left')} {product.stock} {t('product.left')}
                </Badge>
              )}
              {product.hypoallergenic && (
                <Badge variant="outline" className={`text-xs ${
                  theme === 'dark' ? 'border-green-500/50 text-green-400' : 'border-green-500 text-green-600'
                }`}>
                  {t('product.hypoallergenic')}
                </Badge>
              )}
            </div>
          </div>

          {/* Card content */}
          <div className="p-4">
            <h3 className="font-large mb-2 line-clamp-1 group-hover:text-[#D4AF37] transition-colors">
              {translateProductName(product.name)}
            </h3>

            <div className="flex items-center justify-between">
              <span className="text-2xl font-semibold">
                €{product.price?.toFixed(2)}
              </span>

              {/* Variant color dots */}
              {product.variants?.length > 0 && (
                <div className="flex gap-1 items-center">
                  {product.variants.slice(0, 3).map((v, i) => (
                    <span
                      key={i}
                      className={`w-3 h-3 rounded-full border ${
                        theme === 'dark' ? 'border-gray-600' : 'border-gray-300'
                      }`}
                      style={{
                        background:
                          v.name?.toLowerCase().includes('gold')     ? '#D4AF37' :
                          v.name?.toLowerCase().includes('rose')     ? '#B76E79' :
                          v.name?.toLowerCase().includes('silver') || v.name?.toLowerCase().includes('titanium') ? '#A9A9A9' :
                          v.name?.toLowerCase().includes('black')    ? '#000' :
                          v.name?.toLowerCase().includes('glossy')   ? '#E8E8E8' :
                          v.name?.toLowerCase().includes('aqua')     ? '#00CED1' :
                          v.name?.toLowerCase().includes('blue')     ? '#0000FF' :
                          v.name?.toLowerCase().includes('green')    ? '#00FF00' :
                          v.name?.toLowerCase().includes('pink') || v.name?.toLowerCase().includes('rosa') ? '#FFC0CB' :
                          v.name?.toLowerCase().includes('purple')   ? '#800080' :
                          v.name?.toLowerCase().includes('red')      ? '#FF0000' :
                          v.name?.toLowerCase().includes('yellow')   ? '#FFD700' :
                          v.name?.toLowerCase().includes('clear') || v.name?.toLowerCase().includes('klar') ? 'transparent' :
                          '#888'
                      }}
                      title={v.name}
                    />
                  ))}
                  {product.variants.length > 3 && (
                    <span className="text-xs text-gray-500">+{product.variants.length - 3}</span>
                  )}
                </div>
              )}
            </div>

            {/* ✅ Material badges — Surgical Steel, Titanium, Gold only */}
            <MaterialBadges materials={product.material} theme={theme} />
          </div>
        </div>
      </a>
    </motion.div>
  );
}
