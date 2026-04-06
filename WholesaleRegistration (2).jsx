import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useAuth } from '@/lib/AuthContext';
import { useTheme } from '@/components/ui/ThemeProvider';
import { useLanguage } from '@/components/ui/LanguageProvider';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { ShoppingCart, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';

export default function WholesaleRegistration() {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const { user } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const [formData, setFormData] = useState({
    full_name: '',
    company_name: '',
    email: '',
    phone: '',
    street_address: '',
    postal_code: '',
    city: '',
    country: '',
    vat_id: '',
    business_description: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!agreedToTerms) {
      toast.error(t('wholesale.error_terms'));
      return;
    }

    if (!user) {
      base44.auth.redirectToLogin();
      return;
    }

    setIsSubmitting(true);
    try {
      // ✅ Rate limiting — check for existing request before creating
      const existing = await base44.entities.WholesaleRequest.list();
      const alreadySubmitted = existing.some(
        (r) => r.user_email?.toLowerCase() === user.email.toLowerCase()
      );
      if (alreadySubmitted) {
        toast.error('You have already submitted a wholesale request.');
        return;
      }

      // RLS ensures user_email = user.email — safe to write directly
      await base44.entities.WholesaleRequest.create({
        ...formData,
        user_email: user.email,
      });

      setIsSuccess(true);
      toast.success(t('wholesale.success_toast'));
    } catch (error) {
      console.error('[WholesaleRegistration] Submit error:', error);
      toast.error(t('wholesale.error_submit'));
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className={`min-h-screen py-20 px-4 ${
        theme === 'dark' ? 'bg-black text-white' : 'bg-white text-gray-900'
      }`}>
        <div className="max-w-2xl mx-auto text-center">
          <div className="mb-8 flex justify-center">
            <CheckCircle className="w-20 h-20 text-[#D4AF37]" />
          </div>
          <h1 className="text-4xl md:text-5xl font-light mb-6 text-[#D4AF37]">
            {t('wholesale.success_title')}
          </h1>
          <p className="text-lg mb-8 text-gray-600 dark:text-gray-400">
            {t('wholesale.success_message')}
          </p>
          <Button
            onClick={() => window.location.href = '/'}
            className="bg-[#D4AF37] hover:bg-[#B8960F] text-black px-8 py-6 text-lg"
          >
            {t('wholesale.return_home')}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen py-12 px-4 ${
      theme === 'dark' ? 'bg-black text-white' : 'bg-white text-gray-900'
    }`}>
      <div className="max-w-3xl mx-auto">

        <div className="text-center mb-12">
          <ShoppingCart className="w-16 h-16 text-[#D4AF37] mx-auto mb-6" />
          <h1 className="text-5xl md:text-6xl font-light mb-6 text-[#D4AF37]">
            {t('wholesale.title')}
          </h1>
          <div className={`p-6 rounded-lg ${
            theme === 'dark' ? 'bg-gray-900 border border-[#D4AF37]/20' : 'bg-gray-50 border border-gray-200'
          }`}>
            <p className="text-base leading-relaxed">
              <strong>{t('wholesale.please_note')}</strong> {t('wholesale.warning')}
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="full_name" className="mb-2 block">{t('wholesale.full_name')} *</Label>
              <Input
                id="full_name" name="full_name" value={formData.full_name}
                onChange={handleChange} required
                className={theme === 'dark' ? 'bg-gray-900 border-gray-700' : ''}
              />
            </div>
            <div>
              <Label htmlFor="company_name" className="mb-2 block">{t('wholesale.company_name')} *</Label>
              <Input
                id="company_name" name="company_name" value={formData.company_name}
                onChange={handleChange} required
                className={theme === 'dark' ? 'bg-gray-900 border-gray-700' : ''}
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="email" className="mb-2 block">{t('wholesale.email')} *</Label>
              <Input
                id="email" name="email" type="email" value={formData.email}
                onChange={handleChange} required
                className={theme === 'dark' ? 'bg-gray-900 border-gray-700' : ''}
              />
            </div>
            <div>
              <Label htmlFor="phone" className="mb-2 block">{t('wholesale.phone')} *</Label>
              <Input
                id="phone" name="phone" type="tel" value={formData.phone}
                onChange={handleChange} required
                className={theme === 'dark' ? 'bg-gray-900 border-gray-700' : ''}
              />
            </div>
          </div>

          <div>
            <Label htmlFor="street_address" className="mb-2 block">{t('wholesale.street_address')} *</Label>
            <Input
              id="street_address" name="street_address" value={formData.street_address}
              onChange={handleChange} required
              className={theme === 'dark' ? 'bg-gray-900 border-gray-700' : ''}
            />
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <Label htmlFor="postal_code" className="mb-2 block">{t('wholesale.postal_code')} *</Label>
              <Input
                id="postal_code" name="postal_code" value={formData.postal_code}
                onChange={handleChange} required
                className={theme === 'dark' ? 'bg-gray-900 border-gray-700' : ''}
              />
            </div>
            <div>
              <Label htmlFor="city" className="mb-2 block">{t('wholesale.city')} *</Label>
              <Input
                id="city" name="city" value={formData.city}
                onChange={handleChange} required
                className={theme === 'dark' ? 'bg-gray-900 border-gray-700' : ''}
              />
            </div>
            <div>
              <Label htmlFor="country" className="mb-2 block">{t('wholesale.country')} *</Label>
              <Input
                id="country" name="country" value={formData.country}
                onChange={handleChange} required
                className={theme === 'dark' ? 'bg-gray-900 border-gray-700' : ''}
              />
            </div>
          </div>

          <div>
            <Label htmlFor="vat_id" className="mb-2 block">{t('wholesale.vat_id')} *</Label>
            <Input
              id="vat_id" name="vat_id" value={formData.vat_id}
              onChange={handleChange} required
              placeholder={t('wholesale.vat_placeholder')}
              className={theme === 'dark' ? 'bg-gray-900 border-gray-700' : ''}
            />
          </div>

          <div>
            <Label htmlFor="business_description" className="mb-2 block">
              {t('wholesale.business_desc')} *
            </Label>
            <Textarea
              id="business_description" name="business_description"
              value={formData.business_description}
              onChange={handleChange} required rows={5}
              placeholder={t('wholesale.business_placeholder')}
              className={theme === 'dark' ? 'bg-gray-900 border-gray-700' : ''}
            />
          </div>

          <div className="flex items-start gap-3">
            <Checkbox
              id="terms"
              checked={agreedToTerms}
              onCheckedChange={setAgreedToTerms}
            />
            <Label htmlFor="terms" className="text-sm leading-relaxed cursor-pointer">
              {t('wholesale.gdpr_consent')}
            </Label>
          </div>

          <div className="pt-6">
            <Button
              type="submit"
              disabled={isSubmitting || !agreedToTerms}
              className="w-full bg-[#D4AF37] hover:bg-[#B8960F] text-black py-6 text-lg font-medium uppercase tracking-wider disabled:opacity-50"
            >
              {isSubmitting ? t('wholesale.submitting') : t('wholesale.register_button')}
            </Button>
          </div>

        </form>
      </div>
    </div>
  );
}
