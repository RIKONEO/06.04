import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { useTheme } from '@/components/ui/ThemeProvider';
import { useLanguage } from '@/components/ui/LanguageProvider';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Package, ChevronRight, ShoppingBag } from 'lucide-react';
import { format } from 'date-fns';

const statusColors = {
  pending:    'bg-yellow-500/10 text-yellow-500 border-yellow-500/30',
  paid:       'bg-blue-500/10 text-blue-500 border-blue-500/30',
  processing: 'bg-purple-500/10 text-purple-500 border-purple-500/30',
  shipped:    'bg-indigo-500/10 text-indigo-500 border-indigo-500/30',
  delivered:  'bg-green-500/10 text-green-500 border-green-500/30',
  cancelled:  'bg-red-500/10 text-red-500 border-red-500/30',
};

// Statuses user should NOT see (payment not confirmed)
const HIDDEN_STATUSES = ['AwaitingPayment'];

export default function Orders() {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      try {
        const currentUser = await base44.auth.me();
        setUser(currentUser);
      } catch (e) {
        base44.auth.redirectToLogin();
      } finally {
        setAuthLoading(false);
      }
    };
    loadUser();
  }, []);

  const { data: orders = [], isLoading } = useQuery({
    queryKey: ['orders', user?.email],
    queryFn: async () => {
      if (!user) return [];
      // ✅ FIXED: filter() SDK method doesn't work on custom fields
      // Use list() + JavaScript filter to get only this user's orders
      const all = await base44.entities.Order.list();
      return all.filter(o =>
        o.user_email === user.email &&
        !HIDDEN_STATUSES.includes(o.status)
      );
    },
    enabled: !!user,
  });

  const sortedOrders = [...orders].sort((a, b) =>
    new Date(b.created_date) - new Date(a.created_date)
  );

  if (authLoading || isLoading) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
        <div className="space-y-4">
          {[1, 2, 3].map(i => (
            <div key={i} className={`h-32 rounded-xl animate-pulse ${
              theme === 'dark' ? 'bg-gray-800' : 'bg-gray-200'
            }`} />
          ))}
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-20 text-center">
        <Package className="w-16 h-16 mx-auto mb-6 text-gray-300" />
        <h1 className="text-2xl font-light mb-4">{t('orders.sign_in_prompt')}</h1>
        <Button
          onClick={() => base44.auth.redirectToLogin()}
          className="bg-[#D4AF37] text-black hover:bg-[#B8960F]"
        >
          {t('common.sign_in')}
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className={`py-12 md:py-20 ${theme === 'dark' ? 'bg-gray-900/50' : 'bg-gray-50'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-light mb-4">{t('orders.title')}</h1>
          <p className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>
            {orders.length} {t('orders.orders')}
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
        {sortedOrders.length === 0 ? (
          <div className="text-center py-20">
            <ShoppingBag className="w-16 h-16 mx-auto mb-6 text-gray-300" />
            <h2 className="text-2xl font-light mb-4">{t('orders.no_orders')}</h2>
            <p className={`mb-8 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              {t('orders.start_shopping_desc')}
            </p>
            <Link to={createPageUrl('Shop')}>
              <Button className="bg-[#D4AF37] text-black hover:bg-[#B8960F]">
                {t('cart.start_shopping')}
              </Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {sortedOrders.map((order) => (
              <div
                key={order.id}
                className={`p-6 rounded-xl ${
                  theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div>
                    <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                      {t('orders.order')} #{order.invoice_number || order.id.slice(-8)}
                    </p>
                    <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                      {format(new Date(order.created_date), 'MMMM d, yyyy')}
                    </p>
                  </div>
                  <Badge className={`${statusColors[order.status] || 'bg-gray-500/10 text-gray-500 border-gray-500/30'} border`}>
                    {order.status?.charAt(0).toUpperCase() + order.status?.slice(1)}
                  </Badge>
                </div>

                <div className="space-y-3 mb-4">
                  {order.items?.map((item, index) => (
                    <div key={index} className="flex justify-between text-sm">
                      <span>
                        {item.product_name} × {item.quantity}
                        {item.variant && ` (${item.variant})`}
                      </span>
                      <span>€{(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                <div className={`border-t pt-4 flex items-center justify-between ${
                  theme === 'dark' ? 'border-gray-700' : 'border-gray-200'
                }`}>
                  <div>
                    <p className="font-semibold">Total: €{(Math.round(order.total * 100) / 100).toFixed(2)}</p>
                    {order.is_black_member && (
                      <p className="text-xs text-[#D4AF37]">{t('orders.black_applied')}</p>
                    )}
                  </div>
                  <div className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                    <p>{order.shipping_city}, {order.shipping_country}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
