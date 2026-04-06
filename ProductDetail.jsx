import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { base44 } from '@/api/base44Client';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useTheme } from '@/components/ui/ThemeProvider';
import { useLanguage } from '@/components/ui/LanguageProvider';
import { useAuth } from '@/lib/AuthContext';
import ProductCard from '@/components/products/ProductCard';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { 
  Heart, ShoppingBag, Shield, Truck, RotateCcw, Minus, Plus, 
  Star, Check, ChevronLeft, Sparkles, AlertCircle, ImageOff
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// ─── Spec row helper ─────────────────────────────────────────────────────────
function SpecRow({ label, value, colSpan }) {
  if (!value) return null;
  const display = Array.isArray(value) 
    ? value.filter(v => v && v !== 'N/A').join(', ') 
    : String(value);
  if (!display) return null;
  return (
    <div className={colSpan ? 'col-span-2' : undefined}>
      <p className="text-xs uppercase tracking-wider opacity-70 mb-0.5">{label}</p>
      <p className="font-medium text-sm">{display}</p>
    </div>
  );
}

export default function ProductDetail() {
  const { theme } = useTheme();
  const { t, translateProductName, translateMaterial } = useLanguage();
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const [quantity, setQuantity] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState('');
  const [selectedBallSize, setSelectedBallSize] = useState('');
  const [currentImage, setCurrentImage] = useState('');
  const [imgError, setImgError] = useState(false);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);

  const urlParams = new URLSearchParams(window.location.search);
  const productId = urlParams.get('id');

  // ─── Queries ─────────────────────────────────────────────────────────────────
  const { data: product, isLoading, isError } = useQuery({
    queryKey: ['product', productId],
    queryFn: async () => {
      const products = await base44.entities.Product.filter({ id: productId });
      if (!products?.[0]) throw new Error('Product not found');
      return products[0];
    },
    enabled: !!productId,
    staleTime: 60_000,
    retry: 1,
  });

  const { data: relatedProducts = [] } = useQuery({
    queryKey: ['relatedProducts', product?.category],
    queryFn: () => base44.entities.Product.filter({ category: product.category }),
    enabled: !!product?.category,
    staleTime: 60_000,
  });

  const { data: wishlistItems = [] } = useQuery({
    queryKey: ['wishlist', user?.email],
    queryFn: () => base44.entities.WishlistItem.filter({ user_email: user.email }),
    enabled: !!user?.email,
    staleTime: 30_000,
  });

  const wishlistedIds = useMemo(() => wishlistItems.map(item => item.product_id), [wishlistItems]);
  const isWishlisted = wishlistedIds.includes(productId);

  // ─── Build image gallery ──────────────────────────────────────────────────────
  const gallery = useMemo(() => {
    if (!product) return [];
    const images = [];
    if (product.image_url) images.push({ url: product.image_url, label: 'Main' });
    if (product.variants?.length > 0) {
      product.variants.forEach(v => {
        if (v.imageUrl && v.imageUrl !== product.image_url) {
          images.push({ url: v.imageUrl, label: v.name });
        }
      });
    }
    return images;
  }, [product]);

  // ─── Initialize selections ────────────────────────────────────────────────────
  useEffect(() => {
    if (product?.variants?.length > 0) {
      setSelectedVariant(product.variants[0].name);
      setCurrentImage(product.variants[0].imageUrl || product.image_url);
    } else {
      setCurrentImage(product?.image_url || '');
    }
    if (product?.ball_size?.length > 0) setSelectedBallSize(product.ball_size[0]);
    setQuantity(1);
    setImgError(false);
  }, [product]);

  useEffect(() => {
    if (!addedToCart) return;
    const timer = setTimeout(() => setAddedToCart(false), 3000);
    return () => clearTimeout(timer);
  }, [addedToCart]);

  // ─── Handlers ─────────────────────────────────────────────────────────────────
  const handleAddToCart = useCallback(async () => {
    if (!user) { base44.auth.redirectToLogin(); return; }
    setIsAddingToCart(true);
    try {
      const existingItems = await base44.entities.CartItem.filter({
        user_email: user.email,
        product_id: productId,
        variant: selectedVariant,
        ball_size: selectedBallSize || null,
      });

      const cartData = { user_email: user.email, product_id: productId, quantity, variant: selectedVariant };
      if (selectedBallSize) cartData.ball_size = selectedBallSize;

      if (existingItems.length > 0) {
        await base44.entities.CartItem.update(existingItems[0].id, {
          quantity: (existingItems[0].quantity || 1) + quantity,
        });
      } else {
        await base44.entities.CartItem.create(cartData);
      }
      
      queryClient.invalidateQueries(['cart']);
      setAddedToCart(true);
      toast.success(t('product.added_to_bag'), {
        description: `${translateProductName(product)} × ${quantity}`,
      });
    } catch (error) {
      console.error('Error adding to cart:', error);
      toast.error('Failed to add item to bag. Please try again.');
    }
    setIsAddingToCart(false);
  }, [user, productId, selectedVariant, selectedBallSize, quantity, product, queryClient, t, translateProductName]);

  const handleToggleWishlist = useCallback(async () => {
    if (!user) { base44.auth.redirectToLogin(); return; }
    try {
      if (isWishlisted) {
        const items = await base44.entities.WishlistItem.filter({ user_email: user.email, product_id: productId });
        if (items.length > 0) { await base44.entities.WishlistItem.delete(items[0].id); toast.success('Removed from wishlist'); }
      } else {
        await base44.entities.WishlistItem.create({ user_email: user.email, product_id: productId });
        toast.success('Added to wishlist');
      }
      queryClient.invalidateQueries(['wishlist']);
    } catch (error) {
      console.error('Error toggling wishlist:', error);
      toast.error('Failed to update wishlist');
    }
  }, [user, isWishlisted, productId, queryClient]);

  const FALLBACK_IMG = 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800';

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid md:grid-cols-2 gap-12">
          <div className={`aspect-square rounded-2xl shimmer-loading ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-200'}`} />
          <div className="space-y-4">
            {[24, 'w-3/4', 32, 24, 14].map((h, i) => (
              <div key={i} className={`h-${h} w-full rounded shimmer-loading ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-200'}`} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (isError || !product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 text-center">
        <AlertCircle className="w-12 h-12 text-[#D4AF37] mx-auto mb-4 opacity-50" />
        <h1 className="text-2xl font-light mb-4">{t('product.not_found')}</h1>
        <Link to={createPageUrl('Shop')}>
          <Button className="bg-[#D4AF37] text-black hover:bg-[#B8960F]">{t('product.back_to_shop')}</Button>
        </Link>
      </div>
    );
  }

  const filteredRelated = relatedProducts.filter(p => p.id !== productId).slice(0, 4);
  const displayName = translateProductName(product);
  const displayMaterial = translateMaterial(product.material);

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <Link 
          to={createPageUrl('Shop')}
          className={`inline-flex items-center gap-2 mb-8 hover:text-[#D4AF37] transition-colors ${
            theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
          }`}
        >
          <ChevronLeft className="w-4 h-4" /> {t('product.back_to_shop')}
        </Link>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* ─── Image Column ─────────────────────────────────────────────── */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="relative">
            <div className={`aspect-square rounded-2xl overflow-hidden ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'}`}>
              {imgError ? (
                <div className="w-full h-full flex flex-col items-center justify-center opacity-40">
                  <ImageOff className="w-16 h-16 mb-2" />
                  <span className="text-sm">Image unavailable</span>
                </div>
              ) : (
                <img
                  src={currentImage || product.image_url || FALLBACK_IMG}
                  alt={displayName}
                  className="w-full h-full object-cover transition-opacity duration-300"
                  loading="lazy"
                  onError={() => setImgError(true)}
                />
              )}
            </div>

            {gallery.length > 1 && (
              <div className="flex gap-2 mt-3 overflow-x-auto pb-2">
                {gallery.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => { setCurrentImage(img.url); setImgError(false); }}
                    className={`flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                      currentImage === img.url
                        ? 'border-[#D4AF37] ring-1 ring-[#D4AF37]/30'
                        : theme === 'dark' ? 'border-gray-700 hover:border-gray-500' : 'border-gray-200 hover:border-gray-300'
                    }`}
                    aria-label={`View ${img.label}`}
                  >
                    <img src={img.url} alt={img.label} className="w-full h-full object-cover" loading="lazy" />
                  </button>
                ))}
              </div>
            )}

            <div className="absolute top-4 left-4 flex flex-col gap-2">
              {product.featured && (
                <Badge className="bg-[#D4AF37] text-black">
                  <Star className="w-3 h-3 mr-1 fill-current" /> {t('product.featured')}
                </Badge>
              )}
              {product.stock < 10 && product.stock > 0 && (
                <Badge variant="destructive">{t('product.only_left')} {product.stock} {t('product.left')}</Badge>
              )}
              {product.stock === 0 && <Badge variant="destructive">Out of stock</Badge>}
            </div>
          </motion.div>

          {/* ─── Details Column ───────────────────────────────────────────── */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="flex flex-col">
            <div className="mb-2">
              <span className={`text-sm uppercase tracking-wider ${theme === 'dark' ? 'text-[#D4AF37]' : 'text-gray-500'}`}>
                {displayMaterial}
              </span>
            </div>

            <h1 className="text-3xl md:text-4xl font-light mb-4">{displayName}</h1>

            <div className="flex items-center gap-4 mb-6">
              <span className="text-3xl font-semibold">€{product.price?.toFixed(2)}</span>
              {product.hypoallergenic && (
                <Badge variant="outline" className="border-green-500 text-green-500">
                  <Shield className="w-3 h-3 mr-1" /> {t('product.hypoallergenic')}
                </Badge>
              )}
            </div>

            {product.description && (
              <p className={`text-lg mb-8 leading-relaxed ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                {product.description}
              </p>
            )}

            {/* Product Specifications — weight removed */}
            <div className={`grid grid-cols-2 gap-4 mb-8 p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'}`}>
              <SpecRow label="Wire Thickness" value={product.wire_thickness} />
              <SpecRow label="Diameter" value={product.diameter} />
              <SpecRow label="Length" value={product.length} />
              {product.closure_type && product.closure_type !== 'N/A' && (
                <SpecRow label="Closure Type" value={product.closure_type} />
              )}
              {product.stone_type && product.stone_type !== 'None' && (
                <SpecRow label="Stone Type" value={product.stone_type} />
              )}
              <SpecRow label="Piercing Locations" value={product.piercing_location} colSpan />
              <SpecRow label="Body Locations" value={product.location} colSpan />
            </div>

            {/* Variants */}
            {product.variants?.length > 0 && (
              <div className="mb-8">
                <label className="block text-sm font-medium mb-3">
                  {t('product.select_variant')}: <span className="text-[#D4AF37]">{selectedVariant}</span>
                </label>
                <div className="flex flex-wrap gap-3">
                  {product.variants.map((variant) => (
                    <button
                      key={variant.name}
                      onClick={() => {
                        setSelectedVariant(variant.name);
                        if (variant.imageUrl) { setCurrentImage(variant.imageUrl); setImgError(false); }
                      }}
                      className={`px-4 py-2 rounded-lg border-2 transition-all ${
                        selectedVariant === variant.name
                          ? 'border-[#D4AF37] bg-[#D4AF37]/10'
                          : theme === 'dark' ? 'border-gray-700 hover:border-gray-500' : 'border-gray-200 hover:border-gray-300'
                      }`}
                      aria-pressed={selectedVariant === variant.name}
                    >
                      {variant.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Ball Size */}
            {product.ball_size?.length > 0 && (
              <div className="mb-8">
                <label className="block text-sm font-medium mb-3">
                  {t('product.select_ball_size')}: <span className="text-[#D4AF37]">{selectedBallSize}</span>
                </label>
                <div className="flex flex-wrap gap-3">
                  {product.ball_size.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedBallSize(size)}
                      className={`px-4 py-2 rounded-lg border-2 transition-all ${
                        selectedBallSize === size
                          ? 'border-[#D4AF37] bg-[#D4AF37]/10'
                          : theme === 'dark' ? 'border-gray-700 hover:border-gray-500' : 'border-gray-200 hover:border-gray-300'
                      }`}
                      aria-pressed={selectedBallSize === size}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="mb-8">
              <label className="block text-sm font-medium mb-3">{t('product.quantity')}</label>
              <div className="flex items-center gap-4">
                <div className={`flex items-center border rounded-lg ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
                  <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="p-3 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors" aria-label="Decrease quantity">
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-6 py-3 font-medium min-w-[3rem] text-center">{quantity}</span>
                  <button onClick={() => setQuantity(q => Math.min(product.stock || 99, q + 1))} className="p-3 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors" aria-label="Increase quantity">
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <span className={`text-sm ${theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}`}>
                  {product.stock} {t('product.available')}
                </span>
              </div>
            </div>

            {/* Actions — desktop */}
            <div className="hidden md:flex gap-4 mb-8">
              <Button
                onClick={handleAddToCart}
                disabled={isAddingToCart || product.stock === 0}
                className={`flex-1 py-6 text-base uppercase tracking-wider transition-all duration-300 ${
                  addedToCart ? 'bg-green-600 hover:bg-green-700 text-white' : 'bg-[#D4AF37] text-black hover:bg-[#B8960F]'
                }`}
              >
                <AnimatePresence mode="wait">
                  {addedToCart ? (
                    <motion.span key="added" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="flex items-center">
                      <Check className="w-5 h-5 mr-2" /> {t('product.added_to_bag')}
                    </motion.span>
                  ) : (
                    <motion.span key="add" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="flex items-center">
                      <ShoppingBag className="w-5 h-5 mr-2" /> {t('product.add_to_bag')}
                    </motion.span>
                  )}
                </AnimatePresence>
              </Button>
              <Button
                onClick={handleToggleWishlist}
                variant="outline"
                className={`px-6 py-6 ${isWishlisted ? 'border-red-500 text-red-500 hover:bg-red-500/10' : 'border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37]/10'}`}
                aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
              </Button>
            </div>

            {/* Trust badges */}
            <div className={`space-y-3 p-6 rounded-xl ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'}`}>
              <div className="flex items-center gap-3">
                <Truck className="w-5 h-5 text-[#D4AF37] flex-shrink-0" />
                <span className="text-sm">{t('product.free_shipping')}</span>
              </div>
              <div className="flex items-center gap-3">
                <RotateCcw className="w-5 h-5 text-[#D4AF37] flex-shrink-0" />
                <span className="text-sm">{t('product.returns')}</span>
              </div>
              <div className="flex items-center gap-3">
                <Shield className="w-5 h-5 text-[#D4AF37] flex-shrink-0" />
                <span className="text-sm">{t('product.guarantee')}</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Sticky mobile bar */}
        <div className={`fixed bottom-0 left-0 right-0 z-40 md:hidden border-t backdrop-blur-xl ${
          theme === 'dark' ? 'bg-black/90 border-gray-800' : 'bg-white/90 border-gray-200'
        }`}>
          <div className="flex items-center gap-3 px-4 py-3 max-w-lg mx-auto">
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm truncate">{displayName}</p>
              <p className="text-[#D4AF37] font-semibold">€{product.price?.toFixed(2)}</p>
            </div>
            <Button
              onClick={handleToggleWishlist}
              variant="outline"
              size="icon"
              className={`flex-shrink-0 ${isWishlisted ? 'border-red-500 text-red-500' : 'border-[#D4AF37] text-[#D4AF37]'}`}
              aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            >
              <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
            </Button>
            <Button
              onClick={handleAddToCart}
              disabled={isAddingToCart || product.stock === 0}
              className={`flex-shrink-0 px-6 ${addedToCart ? 'bg-green-600 text-white' : 'bg-[#D4AF37] text-black hover:bg-[#B8960F]'}`}
            >
              {addedToCart ? <><Check className="w-4 h-4 mr-1" /> Added</> : <><ShoppingBag className="w-4 h-4 mr-1" /> Add</>}
            </Button>
          </div>
        </div>

        {/* Upsell */}
        {product.category !== 'Care' && (
          <div className={`mt-12 p-8 rounded-2xl ${
            theme === 'dark' ? 'bg-gradient-to-r from-[#D4AF37]/10 to-gray-900' : 'bg-gradient-to-r from-[#D4AF37]/5 to-gray-50'
          }`}>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <Sparkles className="w-6 h-6 text-[#D4AF37] flex-shrink-0" />
              <div className="flex-1">
                <p className="font-medium">{t('product.complete_purchase')}</p>
                <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>{t('product.care_desc')}</p>
              </div>
              <Link to={createPageUrl('Shop') + '?category=Care'} className="flex-shrink-0">
                <Button variant="outline" className="border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37]/10">
                  {t('product.view_care')}
                </Button>
              </Link>
            </div>
          </div>
        )}

        {/* Related Products */}
        {filteredRelated.length > 0 && (
          <section className="mt-20 mb-24 md:mb-8">
            <h2 className="text-2xl font-light mb-8">{t('product.may_also_like')}</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {filteredRelated.map((p) => (
                <ProductCard key={p.id} product={p} user={user} isWishlisted={wishlistedIds.includes(p.id)} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
