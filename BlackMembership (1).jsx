import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { useTheme } from '@/components/ui/ThemeProvider';
import { useLanguage } from '@/components/ui/LanguageProvider';
import { Button } from '@/components/ui/button';
import { Crown, Check, Sparkles, Gift, Truck, Tag, Star, Zap, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const benefits = (t) => [
  { icon: Tag,      title: t('black.off_everything'),  description: t('black.off_desc') },
  { icon: Truck,    title: t('black.express_shipping'), description: t('black.shipping_desc') },
  { icon: Gift,     title: t('black.birthday'),         description: t('black.birthday_desc') },
  { icon: Star,     title: t('black.early_access'),     description: t('black.early_desc') },
  { icon: Sparkles, title: t('black.exclusive_pieces'), description: t('black.pieces_desc') },
  { icon: Zap,      title: t('black.priority_support'), description: t('black.support_desc') },
];

// ─── PRICING — zmień tutaj ceny po uzgodnieniu z klientem ─────────────────
const PLANS = {
  monthly: {
    label:    'Monthly',
    price:    '€9.99',
    period:   '/ month',
    saving:   null,
    badge:    null,
  },
  yearly: {
    label:    'Yearly',
    price:    '€89.99',
    period:   '/ year',
    saving:   'Save 25%',
    badge:    'BEST VALUE',
  },
};

function PlanSelector({ selected, onChange, theme }) {
  return (
    <div className="flex gap-4 justify-center mb-8">
      {Object.entries(PLANS).map(([key, plan]) => (
        <button
          key={key}
          onClick={() => onChange(key)}
          className={`relative px-8 py-5 rounded-2xl border-2 transition-all duration-200 text-left min-w-[160px] ${
            selected === key
              ? 'border-[#D4AF37] bg-[#D4AF37]/10'
              : theme === 'dark'
              ? 'border-gray-700 bg-gray-900 hover:border-gray-500'
              : 'border-gray-300 bg-white hover:border-gray-400'
          }`}
        >
          {plan.badge && (
            <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#D4AF37] text-black text-xs font-bold px-3 py-1 rounded-full">
              {plan.badge}
            </span>
          )}
          <div className={`text-sm font-semibold mb-1 ${selected === key ? 'text-[#D4AF37]' : ''}`}>
            {plan.label}
          </div>
          <div className="text-2xl font-bold">{plan.price}</div>
          <div className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
            {plan.period}
          </div>
          {plan.saving && (
            <div className="mt-2 text-xs font-semibold text-green-400">{plan.saving}</div>
          )}
          {selected === key && (
            <div className="absolute top-3 right-3">
              <Check className="w-4 h-4 text-[#D4AF37]" />
            </div>
          )}
        </button>
      ))}
    </div>
  );
}

export default function BlackMembership() {
  const { theme }   = useTheme();
  const { t }       = useLanguage();
  const [user, setUser]           = useState(null);
  const [selectedPlan, setSelectedPlan] = useState('yearly');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError]         = useState('');

  const params          = new URLSearchParams(window.location.search);
  const paymentSuccess  = params.get('success') === 'true';
  const paymentCanceled = params.get('canceled') === 'true';
  const successPlan     = params.get('plan');

  useEffect(() => {
    if (paymentSuccess || paymentCanceled) {
      window.history.replaceState({}, '', window.location.pathname);
    }
    const loadUser = async () => {
      try {
        const currentUser = await base44.auth.me();
        setUser(currentUser);
      } catch (e) {}
    };
    loadUser();
  }, []);

  // Re-fetch after payment — webhook may take a moment
  useEffect(() => {
    if (!paymentSuccess) return;
    const refresh = async () => {
      try { setUser(await base44.auth.me()); } catch (e) {}
    };
    setTimeout(refresh, 2000);
    setTimeout(refresh, 5000);
  }, [paymentSuccess]);

  const handleJoin = async () => {
    if (!user) { base44.auth.redirectToLogin(); return; }
    setIsLoading(true);
    setError('');
    try {
      const response = await base44.functions.invoke('createBlackMembershipCheckout', {
        plan: selectedPlan,
      });
      if (response?.data?.url) {
        window.location.href = response.data.url;
      } else {
        throw new Error('No checkout URL returned');
      }
    } catch (err) {
      console.error('BlackMembership checkout error:', err);
      setError('Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const isMember = user?.is_black_member;

  return (
    <div className="min-h-screen">

      {/* Hero */}
      <section className={`relative py-20 md:py-32 overflow-hidden ${
        theme === 'dark' ? 'bg-black' : 'bg-gray-900'
      }`}>
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#D4AF37]/20 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center text-white">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 text-[#D4AF37] mb-6">
              <Crown className="w-6 h-6" />
              <span className="text-sm uppercase tracking-[0.3em]">{t('black_page.exclusive')}</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-light mb-6">
              {t('black_page.the_black_circle')}
            </h1>

            <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
              {t('black_page.hero_desc')}
            </p>

            {/* Payment canceled */}
            {paymentCanceled && !isMember && (
              <motion.div
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="inline-flex items-center gap-3 mb-8 px-6 py-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400"
              >
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <span>Payment canceled — your card was not charged.</span>
              </motion.div>
            )}

            {/* Payment success */}
            {paymentSuccess && !isMember && (
              <motion.div
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="inline-flex items-center gap-3 mb-8 px-6 py-3 rounded-xl bg-green-500/10 border border-green-500/30 text-green-400"
              >
                <Check className="w-5 h-5 flex-shrink-0" />
                <span>Payment confirmed! Your BLACK membership is being activated…</span>
              </motion.div>
            )}

            {/* Already a member */}
            {isMember ? (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                className={`inline-flex flex-col items-center gap-3 px-8 py-6 rounded-2xl ${
                  theme === 'dark' ? 'bg-[#D4AF37]/20' : 'bg-[#D4AF37]/30'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Check className="w-6 h-6 text-[#D4AF37]" />
                  <span className="text-xl text-[#D4AF37]">{t('black.youre_member')}</span>
                </div>
                <p className="text-sm text-gray-400">
                  Your subscription is active. Manage it at{' '}
                  <a
                    href="https://billing.stripe.com/p/login/test_xxx"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline text-[#D4AF37] hover:text-[#B8960F]"
                  >
                    Stripe Customer Portal
                  </a>
                </p>
              </motion.div>
            ) : (
              /* Plan selector + CTA */
              <div className="flex flex-col items-center gap-4">
                <PlanSelector
                  selected={selectedPlan}
                  onChange={setSelectedPlan}
                  theme={theme}
                />
                {error && <p className="text-red-400 text-sm">{error}</p>}
                <Button
                  onClick={handleJoin}
                  disabled={isLoading}
                  className="bg-[#D4AF37] text-black hover:bg-[#B8960F] px-12 py-6 text-lg uppercase tracking-wider disabled:opacity-50"
                >
                  {isLoading
                    ? 'Redirecting to payment...'
                    : `Subscribe ${PLANS[selectedPlan].label} — ${PLANS[selectedPlan].price}`}
                </Button>
                <p className="text-sm text-gray-500">
                  Secure payment via Stripe · Cancel anytime
                </p>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-light mb-4">{t('black.benefits')}</h2>
            <p className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>
              {t('black.benefits_desc')}
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits(t).map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`p-8 rounded-2xl text-center ${
                  theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'
                }`}
              >
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-[#D4AF37]/10 flex items-center justify-center">
                  <benefit.icon className="w-8 h-8 text-[#D4AF37]" />
                </div>
                <h3 className="text-xl font-medium mb-2">{benefit.title}</h3>
                <p className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className={`py-20 ${theme === 'dark' ? 'bg-gray-900/50' : 'bg-gray-50'}`}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-light mb-4">{t('black.how_works')}</h2>
          </div>
          <div className="space-y-8">
            {[
              { step: 1, title: t('black.step1'), desc: t('black.step1_desc') },
              { step: 2, title: t('black.step2'), desc: t('black.step2_desc') },
              { step: 3, title: t('black.step3'), desc: t('black.step3_desc') },
            ].map(({ step, title, desc }) => (
              <div key={step} className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-full bg-[#D4AF37] text-black flex items-center justify-center font-bold shrink-0">
                  {step}
                </div>
                <div>
                  <h3 className="text-xl font-medium mb-2">{title}</h3>
                  <p className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      {!isMember && (
        <section className="py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <Crown className="w-16 h-16 mx-auto mb-6 text-[#D4AF37]" />
            <h2 className="text-3xl md:text-4xl font-light mb-6">{t('black.ready')}</h2>
            <p className={`text-lg mb-10 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              {t('black.start_saving')}
            </p>
            <PlanSelector
              selected={selectedPlan}
              onChange={setSelectedPlan}
              theme={theme}
            />
            <div className="flex flex-col items-center gap-4 mt-4">
              <Button
                onClick={handleJoin}
                disabled={isLoading}
                className="bg-[#D4AF37] text-black hover:bg-[#B8960F] px-12 py-6 text-lg uppercase tracking-wider disabled:opacity-50"
              >
                {isLoading
                  ? 'Redirecting to payment...'
                  : `Subscribe ${PLANS[selectedPlan].label} — ${PLANS[selectedPlan].price}`}
              </Button>
              <p className="text-sm text-gray-500">
                Secure payment via Stripe · Cancel anytime
              </p>
            </div>
          </div>
        </section>
      )}

    </div>
  );
}
