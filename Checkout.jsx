import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { base44 } from '@/api/base44Client';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useTheme } from '@/components/ui/ThemeProvider';
import { useLanguage } from '@/components/ui/LanguageProvider';
import { useAuth } from '@/lib/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { 
  CreditCard, Shield, Truck, Lock, ChevronLeft, Tag, Check, AlertCircle,
  ShoppingBag, Package
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const EUROPEAN_COUNTRIES = [
  { code: 'AUT', name: 'Austria' }, { code: 'BEL', name: 'Belgium' },
  { code: 'BGR', name: 'Bulgaria' }, { code: 'HRV', name: 'Croatia' },
  { code: 'CYP', name: 'Cyprus' }, { code: 'CZE', name: 'Czech Republic' },
  { code: 'DNK', name: 'Denmark' }, { code: 'EST', name: 'Estonia' },
  { code: 'FIN', name: 'Finland' }, { code: 'FRA', name: 'France' },
  { code: 'DEU', name: 'Germany' }, { code: 'GRC', name: 'Greece' },
  { code: 'HUN', name: 'Hungary' }, { code: 'ISL', name: 'Iceland' },
  { code: 'IRL', name: 'Ireland' }, { code: 'ITA', name: 'Italy' },
  { code: 'LVA', name: 'Latvia' }, { code: 'LIE', name: 'Liechtenstein' },
  { code: 'LTU', name: 'Lithuania' }, { code: 'LUX', name: 'Luxembourg' },
  { code: 'MLT', name: 'Malta' }, { code: 'NLD', name: 'Netherlands' },
  { code: 'NOR', name: 'Norway' }, { code: 'POL', name: 'Poland' },
  { code: 'PRT', name: 'Portugal' }, { code: 'ROU', name: 'Romania' },
  { code: 'SVK', name: 'Slovakia' }, { code: 'SVN', name: 'Slovenia' },
  { code: 'ESP', name: 'Spain' }, { code: 'SWE', name: 'Sweden' },
  { code: 'CHE', name: 'Switzerland' }, { code: 'GBR', name: 'United Kingdom' },
];

const SHIPPING_THRESHOLD = 50;
const SHIPPING_COST = 4.99;

function isValidEmail(e) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e); }
function isValidPostal(p) { return /^[A-Za-z0-9\s\-]{3,10}$/.test(p); }
function validateForm(f) {
  const e = {};
  if (!f.name.trim())    e.name    = 'Full name is required';
  if (!f.email.trim())   e.email   = 'Email is required';
  else if (!isValidEmail(f.email)) e.email = 'Please enter a valid email';
  if (!f.address.trim()) e.address = 'Address is required';
  if (!f.city.trim())    e.city    = 'City is required';
  if (!f.postal.trim())  e.postal  = 'Postal code is required';
  else if (!isValidPostal(f.postal)) e.postal = 'Invalid postal code format';
  return e;
}

function CheckoutSteps({ currentStep, theme }) {
  const steps = [
    { num: 1, label: 'Cart',    icon: ShoppingBag },
    { num: 2, label: 'Shipping', icon: Truck },
    { num: 3, label: 'Payment', icon: CreditCard },
  ];
  return (
    <div className="flex items-center justify-center gap-0 mb-10">
      {steps.map((step, i) => {
        const Icon = step.icon;
        const active = currentStep >= step.num;
        const done   = currentStep > step.num;
        return (
          <React.Fragment key={step.num}>
            {i > 0 && <div className={`h-px w-12 sm:w-20 transition-colors duration-500 ${active ? 'bg-[#D4AF37]' : theme === 'dark' ? 'bg-gray-700' : 'bg-gray-300'}`} />}
            <div className="flex flex-col items-center gap-1.5">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 ${done ? 'bg-[#D4AF37] text-black' : active ? 'bg-[#D4AF37]/20 text-[#D4AF37] ring-2 ring-[#D4AF37]' : theme === 'dark' ? 'bg-gray-800 text-gray-500' : 'bg-gray-200 text-gray-400'}`}>
                {done ? <Check className="w-5 h-5" /> : <Icon className="w-4 h-4" />}
              </div>
              <span className={`text-xs font-medium hidden sm:block ${active ? 'text-[#D4AF37]' : theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}`}>{step.label}</span>
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
}

function FormField({ label, id, name, type = 'text', value, onChange, onBlur, error, theme, required, colSpan }) {
  return (
    <div className={colSpan ? 'md:col-span-2' : ''}>
      <Label htmlFor={id} className={error ? 'text-red-500' : ''}>{label} {required && '*'}</Label>
      <Input id={id} name={name} type={type} value={value} onChange={onChange} onBlur={onBlur}
        className={`${theme === 'dark' ? 'bg-gray-900 border-gray-700' : ''} ${error ? 'border-red-500' : ''}`}
        required={required} aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} />
      <AnimatePresence>
        {error && (
          <motion.p id={`${id}-error`} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="text-red-500 text-xs mt-1">
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

function LoadingScreen({ theme }) {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
        <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          className="w-16 h-16 mx-auto mb-6 border-4 border-[#D4AF37]/20 border-t-[#D4AF37] rounded-full" />
        <h2 className="text-2xl font-light mb-2">Processing your order...</h2>
        <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Please wait while we confirm your payment</p>
      </motion.div>
    </div>
  );
}

export default function Checkout() {
  const { theme }   = useTheme();
  const { t }       = useLanguage();
  const { user }    = useAuth();
  const location    = useLocation();
  const queryClient = useQueryClient();

  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError]               = useState('');
  const [fieldErrors, setFieldErrors]   = useState({});
  const [touched, setTouched]           = useState({});
  const [successState, setSuccessState] = useState({ isLoading: false, isSuccess: false, orderData: null, countdown: 5 });
  const [formData, setFormData]         = useState({ name: '', email: '', address: '', city: '', postal: '', country: 'DEU' });

  const searchParams     = useMemo(() => new URLSearchParams(location.search), [location.search]);
  const hasSuccessParam  = searchParams.get('success') === 'true';
  const orderIdFromUrl   = searchParams.get('order_id') || '';
  const hasCanceledParam = searchParams.get('canceled') === 'true';

  useEffect(() => {
    if (user) setFormData(prev => ({ ...prev, name: prev.name || user.full_name || '', email: prev.email || user.email || '' }));
  }, [user]);

  useEffect(() => {
    if (user === null) { const t = setTimeout(() => base44.auth.redirectToLogin(), 500); return () => clearTimeout(t); }
  }, [user]);

  // ─── Handle Stripe success redirect ───────────────────────────────────────
  useEffect(() => {
    if (!hasSuccessParam || !orderIdFromUrl) return;
    if (successState.isLoading || successState.isSuccess) return;
    setSuccessState(prev => ({ ...prev, isLoading: true }));

    (async () => {
      try {
        await new Promise(r => setTimeout(r, 1000));

        // ✅ No asServiceRole in frontend — RLS allows user to read own order
        const order = await base44.entities.Order.get(orderIdFromUrl);

        if (user?.email && order.user_email !== user.email) throw new Error('Order mismatch');

        if (user?.email) {
          const cartItems = await base44.entities.CartItem.filter({ user_email: user.email });
          await Promise.allSettled(cartItems.map(i => base44.entities.CartItem.delete(i.id)));
          queryClient.invalidateQueries(['cart']);
        }

        window.history.replaceState({}, '', createPageUrl('Checkout'));
        setSuccessState({ isLoading: false, isSuccess: true, orderData: order, countdown: 5 });

      } catch (err) {
        console.error('[Checkout] Success error:', err);
        toast.error('Order confirmed but there was an issue. Check your Orders page.');
        setTimeout(() => { window.location.href = createPageUrl('Orders'); }, 2000);
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasSuccessParam, orderIdFromUrl]);

  useEffect(() => {
    if (!hasCanceledParam) return;
    toast.error('Payment canceled. Your cart is still saved.');
    window.history.replaceState({}, '', createPageUrl('Checkout'));
  }, [hasCanceledParam]);

  useEffect(() => {
    if (!successState.isSuccess || successState.countdown <= 0) return;
    const timer = setInterval(() => {
      setSuccessState(prev => {
        const next = prev.countdown - 1;
        if (next <= 0) { clearInterval(timer); window.location.href = createPageUrl('Orders'); }
        return { ...prev, countdown: next };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [successState.isSuccess, successState.countdown]);

  const { data: cartItems = [] } = useQuery({
    queryKey: ['cart', user?.email],
    queryFn:  () => base44.entities.CartItem.filter({ user_email: user.email }),
    enabled:  !!user?.email && !hasSuccessParam,
    staleTime: 30_000,
  });

  const { data: products = [] } = useQuery({
    queryKey: ['products'],
    queryFn: async () => {
      const prods = await base44.entities.Product.list();
      return prods.map(p => ({ ...p, variants: Array.isArray(p.variants) ? p.variants : [] }));
    },
    enabled: !hasSuccessParam,
    staleTime: 60_000,
  });

  const cartWithProducts = useMemo(() =>
    cartItems.map(item => ({ ...item, product: products.find(p => p.id === item.product_id) })).filter(i => i.product),
    [cartItems, products]
  );

  const subtotal     = useMemo(() => cartWithProducts.reduce((s, i) => s + (i.product.price * (i.quantity || 1)), 0), [cartWithProducts]);
  const freeShipping = subtotal >= SHIPPING_THRESHOLD;
  const shipping     = freeShipping ? 0 : SHIPPING_COST;
  const discount     = user?.is_black_member ? subtotal * 0.1 : 0;
  const total        = subtotal - discount + shipping;
  const itemCount    = cartWithProducts.reduce((s, i) => s + (i.quantity || 1), 0);

  const handleInputChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setFieldErrors(prev => { const n = { ...prev }; delete n[name]; return n; });
  }, []);

  const handleBlur = useCallback((e) => {
    const { name } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    const errs = validateForm(formData);
    if (errs[name]) setFieldErrors(prev => ({ ...prev, [name]: errs[name] }));
  }, [formData]);

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();
    setError('');
    const errors = validateForm(formData);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setTouched({ name: true, email: true, address: true, city: true, postal: true });
      document.getElementById(Object.keys(errors)[0])?.focus();
      return;
    }

    setIsProcessing(true);
    try {
      const orderItems = cartWithProducts.map(item => ({
        product_id:   item.product.id,
        product_name: item.product.name,
        quantity:     item.quantity || 1,
        price:        item.product.price,
        variant:      String(item.variant || '').trim() || null,
      }));

      // ✅ KEY FIX: No invoice_number — warehouse generates it via generateInvoice
      // ✅ KEY FIX: No package_size — warehouse sets it via setPackageSize
      // ✅ KEY FIX: No weight_grams — field removed from Product entity
      const order = await base44.entities.Order.create({
        user_email:       user.email,
        items:            orderItems,
        total,
        status:           'Pending',
        shipping_name:    formData.name.trim(),
        shipping_address: formData.address.trim(),
        shipping_city:    formData.city.trim(),
        shipping_postal:  formData.postal.trim(),
        shipping_country: formData.country,
        shipping_cost:    shipping,
        discount_amount:  discount,
        is_black_member:  user?.is_black_member || false,
      });

      // Fire-and-forget
      base44.entities.WarehouseActivityLog.create({
        action_type: 'order_created',
        description: `New order — ${orderItems.length} items, €${total.toFixed(2)}`,
        user_email:  user.email,
        order_id:    order.id,
      }).catch(() => {});

      const response = await base44.functions.invoke('createStripeCheckout', { order_id: order.id });

      if (response.data?.url) {
        window.location.href = response.data.url;
      } else {
        throw new Error('Failed to create checkout session');
      }
    } catch (err) {
      console.error('[Checkout] Submit error:', err);
      setError(err.message || 'An error occurred. Please try again.');
      toast.error('Checkout failed. Please try again.');
      setIsProcessing(false);
    }
  }, [formData, cartWithProducts, user, total, shipping, discount]);

  // ─── Early returns ─────────────────────────────────────────────────────────
  if (hasSuccessParam && !successState.isSuccess) return <LoadingScreen theme={theme} />;
  if (successState.isLoading)                      return <LoadingScreen theme={theme} />;

  if (successState.isSuccess && successState.orderData) {
    const od = successState.orderData;
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          className={`max-w-lg w-full p-8 rounded-2xl text-center ${theme === 'dark' ? 'bg-gray-900' : 'bg-white shadow-xl'}`}>
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: 'spring', stiffness: 300 }}
            className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-500/10 flex items-center justify-center">
            <Check className="w-10 h-10 text-green-500" />
          </motion.div>

          <h1 className="text-3xl font-light mb-3">Order Confirmed!</h1>

          {/*
            ✅ invoice_number NOT shown here at checkout time — it doesn't exist yet.
            Warehouse generates it when they accept the order.
            Customer sees the final invoice_number in their Orders page.
          */}
          <p className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
            Order reference: <span className="font-mono font-bold">{od.id.slice(-8).toUpperCase()}</span>
          </p>

          <p className={`text-sm mb-8 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
            Confirmation sent to <strong>{user?.email}</strong>
          </p>

          <div className={`p-4 rounded-lg mb-8 ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-50'}`}>
            <div className="flex justify-between mb-2">
              <span className="text-sm">Items:</span>
              <span className="text-sm font-medium">{od.items?.length || 0} products</span>
            </div>
            <div className="flex justify-between mb-2">
              <span className="text-sm">Total Paid:</span>
              <span className="text-lg font-bold text-[#D4AF37]">€{od.total?.toFixed(2)}</span>
            </div>
            {od.shipping_name && (
              <div className={`flex justify-between text-sm mt-3 pt-3 border-t ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
                <span>Shipping to:</span>
                <span className="font-medium">{od.shipping_name}</span>
              </div>
            )}
          </div>

          <div className="space-y-3">
            <Link to={createPageUrl('Orders')}>
              <Button className="w-full bg-[#D4AF37] text-black hover:bg-[#B8960F] py-6 text-base">View My Orders</Button>
            </Link>
            <Link to={createPageUrl('Shop')}>
              <Button variant="outline" className="w-full border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37]/10 py-6">Continue Shopping</Button>
            </Link>
          </div>
          <p className={`text-xs mt-6 ${theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}`}>Redirecting to orders in {successState.countdown}s…</p>
        </motion.div>
      </div>
    );
  }

  if (user && cartWithProducts.length === 0 && !isProcessing) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-20 text-center">
        <Package className="w-16 h-16 mx-auto mb-4 text-[#D4AF37] opacity-40" />
        <h1 className="text-2xl font-light mb-4">{t('checkout.cart_empty')}</h1>
        <Link to={createPageUrl('Shop')}><Button className="bg-[#D4AF37] text-black hover:bg-[#B8960F]">{t('cart.start_shopping')}</Button></Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <Link to={createPageUrl('Cart')} className={`inline-flex items-center gap-2 mb-8 hover:text-[#D4AF37] transition-colors ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
          <ChevronLeft className="w-4 h-4" /> {t('checkout.back_to_cart')}
        </Link>
        <CheckoutSteps currentStep={2} theme={theme} />
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h1 className="text-3xl font-light mb-8">{t('checkout.title')}</h1>
            <form onSubmit={handleSubmit} className="space-y-8" noValidate>
              <div>
                <h2 className="text-lg font-medium mb-4 flex items-center gap-2"><Truck className="w-5 h-5 text-[#D4AF37]" /> {t('checkout.shipping_info')}</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  <FormField label={t('checkout.full_name')} id="name"    name="name"    value={formData.name}    onChange={handleInputChange} onBlur={handleBlur} error={touched.name    && fieldErrors.name}    theme={theme} required colSpan />
                  <FormField label={t('checkout.email')}      id="email"   name="email"   type="email" value={formData.email}   onChange={handleInputChange} onBlur={handleBlur} error={touched.email   && fieldErrors.email}   theme={theme} required colSpan />
                  <FormField label={t('checkout.address')}    id="address" name="address" value={formData.address} onChange={handleInputChange} onBlur={handleBlur} error={touched.address && fieldErrors.address} theme={theme} required colSpan />
                  <FormField label={t('checkout.city')}       id="city"    name="city"    value={formData.city}    onChange={handleInputChange} onBlur={handleBlur} error={touched.city    && fieldErrors.city}    theme={theme} required />
                  <FormField label={t('checkout.postal')}     id="postal"  name="postal"  value={formData.postal}  onChange={handleInputChange} onBlur={handleBlur} error={touched.postal  && fieldErrors.postal}  theme={theme} required />
                  <div className="md:col-span-2">
                    <Label htmlFor="country">{t('checkout.country')} *</Label>
                    <Select value={formData.country} onValueChange={v => setFormData(prev => ({ ...prev, country: v }))}>
                      <SelectTrigger className={theme === 'dark' ? 'bg-gray-900 border-gray-700' : ''}><SelectValue placeholder="Select country" /></SelectTrigger>
                      <SelectContent>{EUROPEAN_COUNTRIES.map(c => <SelectItem key={c.code} value={c.code}>{c.name}</SelectItem>)}</SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-lg font-medium mb-4 flex items-center gap-2"><CreditCard className="w-5 h-5 text-[#D4AF37]" /> {t('checkout.payment_details')}</h2>
                <div className={`p-6 rounded-xl ${theme === 'dark' ? 'bg-gray-900 border border-gray-700' : 'bg-gray-50 border border-gray-200'}`}>
                  <div className="flex items-center justify-center gap-3 mb-4"><Lock className="w-5 h-5 text-[#D4AF37]" /><p className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>Secure payment powered by Stripe</p></div>
                  <p className={`text-xs text-center ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>You'll be redirected to Stripe's secure checkout. Card, PayPal, or SEPA accepted.</p>
                  <div className="flex items-center justify-center gap-3 mt-4 opacity-50">{['VISA','MC','PayPal','SEPA'].map(m => <span key={m} className="text-xs font-bold tracking-wider">{m}</span>)}</div>
                </div>
              </div>

              <AnimatePresence>
                {error && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="p-4 rounded-lg bg-red-500/10 border border-red-500/30 flex items-center gap-3 text-red-500">
                    <AlertCircle className="w-5 h-5 flex-shrink-0" /><span className="text-sm">{error}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <Button type="submit" disabled={isProcessing} className="w-full bg-[#D4AF37] text-black hover:bg-[#B8960F] py-6 text-base uppercase tracking-wider font-semibold disabled:opacity-50">
                {isProcessing ? (
                  <span className="flex items-center gap-2"><div className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin" />{t('checkout.processing')}</span>
                ) : `Continue to Payment · €${total.toFixed(2)}`}
              </Button>
              <div className="flex items-center justify-center gap-2 text-sm opacity-50"><Shield className="w-4 h-4" /><span>{t('checkout.secure_encryption')}</span></div>
            </form>
          </div>

          <div>
            <div className={`sticky top-24 p-6 rounded-2xl ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'}`}>
              <h2 className="text-xl font-medium mb-6 flex items-center gap-2">
                {t('cart.order_summary')} <span className={`text-sm font-normal ${theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}`}>({itemCount} {t('cart.items')})</span>
              </h2>
              <div className="space-y-4 mb-6 max-h-80 overflow-y-auto">
                {cartWithProducts.map(item => (
                  <motion.div key={item.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex gap-4">
                    <img src={item.product.image_url || 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=200'} alt={item.product.name} className="w-16 h-16 object-cover rounded-lg flex-shrink-0" loading="lazy" />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm truncate">{item.product.name}</p>
                      <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Qty: {item.quantity || 1}{item.variant && ` · ${item.variant}`}</p>
                    </div>
                    <p className="font-medium flex-shrink-0">€{(item.product.price * (item.quantity || 1)).toFixed(2)}</p>
                  </motion.div>
                ))}
              </div>
              <div className={`border-t pt-4 space-y-3 ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
                <div className="flex justify-between"><span className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>{t('cart.subtotal')}</span><span>€{subtotal.toFixed(2)}</span></div>
                {discount > 0 && (
                  <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="flex justify-between text-[#D4AF37]">
                    <span className="flex items-center gap-2"><Tag className="w-4 h-4" /> {t('cart.black_discount')}</span>
                    <span>-€{discount.toFixed(2)}</span>
                  </motion.div>
                )}
                <div className="flex justify-between"><span className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>{t('cart.shipping')}</span><span className={freeShipping ? 'text-green-500 font-medium' : ''}>{freeShipping ? t('cart.free') : `€${shipping.toFixed(2)}`}</span></div>
                <div className={`border-t pt-3 ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
                  <div className="flex justify-between text-xl font-semibold"><span>{t('cart.total')}</span><span>€{total.toFixed(2)}</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
