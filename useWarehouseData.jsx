/**
 * Custom hooks for Warehouse Admin
 * Separates data fetching logic from UI components
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { toast } from 'sonner';
import { useCallback } from 'react';

// ==================== DATA FETCHING HOOKS ====================

export const useOrders = () => {
  return useQuery({
    queryKey: ['warehouse', 'orders'],
    queryFn: async () => {
      // ✅ FIXED: filter() doesn't work on custom fields — use list() + JS filter
      const all = await base44.entities.Order.list();
      return all.filter(o =>
        ['Pending', 'Processing', 'Packing', 'Packed', 'Shipped', 'Completed'].includes(o.status)
      );
    },
    staleTime: 10 * 1000,
    refetchInterval: 20 * 1000,
  });
};

export const useProducts = (enabled = true) => {
  return useQuery({
    queryKey: ['warehouse', 'products'],
    queryFn: () => base44.entities.Product.list('-updated_date', 500),
    enabled,
    staleTime: 30 * 1000,
  });
};

export const useInventoryLogs = (enabled = true) => {
  return useQuery({
    queryKey: ['warehouse', 'inventoryLogs'],
    queryFn: () => base44.entities.InventoryLog.list('-created_date', 100),
    enabled,
    staleTime: 15 * 1000,
  });
};

export const useActivityLogs = (enabled = true) => {
  return useQuery({
    queryKey: ['warehouse', 'activityLogs'],
    queryFn: () => base44.entities.WarehouseActivityLog.list('-created_date', 200),
    enabled,
    staleTime: 15 * 1000,
  });
};

export const useNotifications = (enabled = true) => {
  return useQuery({
    queryKey: ['warehouse', 'notifications'],
    queryFn: () => base44.entities.WarehouseNotification.list('-created_date', 100),
    enabled,
    staleTime: 10 * 1000,
  });
};

// ==================== COMPUTED DATA HOOKS ====================

export const useWarehouseStats = (orders = [], products = []) => {
  return {
    activeOrders: orders.filter(o =>
      ['Pending', 'Processing', 'Packing', 'Packed'].includes(o.status)
    ),
    shippedOrders: orders.filter(o =>
      ['Shipped', 'Completed'].includes(o.status)
    ),
    lowStockProducts: products.filter(p => p.stock < 10),
    totalProducts: products.length,
  };
};

export const useFilteredNotifications = (notifications = [], filter = 'all') => {
  return notifications.filter(n => {
    if (filter === 'unread') return n.status === 'unread';
    if (filter === 'read') return n.status === 'read';
    if (filter === 'archived') return n.status === 'archived';
    return n.status !== 'archived';
  });
};

// ==================== MUTATION HOOKS ====================

export const useProductMutations = (user) => {
  const queryClient = useQueryClient();

  const updateProduct = useMutation({
    mutationFn: async ({ id, data }) => {
      if (id) {
        // ✅ FIXED: use backend function instead of direct Product.update()
        // Direct update would 403 for warehouse managers due to RLS
        const result = await base44.functions.invoke('updateProduct', {
          product_id: id,
          ...data,
        });
        if (!result?.data?.success) {
          throw new Error(result?.data?.error || 'Update failed');
        }
        return result.data.product;
      } else {
        // ✅ FIXED: use backend function for create too
        const result = await base44.functions.invoke('createProduct', data);
        if (!result?.data?.success) {
          throw new Error(result?.data?.error || 'Create failed');
        }
        return result.data.product;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['warehouse', 'products'] });
      queryClient.invalidateQueries({ queryKey: ['warehouse', 'activityLogs'] });
      toast.success('Product saved successfully');
    },
    onError: (error) => {
      console.error('Product save error:', error);
      toast.error('Failed to save product: ' + error.message);
    },
  });

  // ✅ FIXED: deleteProduct uses backend function
  const deleteProduct = useMutation({
    mutationFn: async (id) => {
      const result = await base44.functions.invoke('deleteProduct', { product_id: id });
      if (!result?.data?.success) {
        throw new Error(result?.data?.error || 'Delete failed');
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['warehouse', 'products'] });
      toast.success('Product deleted');
    },
    onError: (error) => toast.error('Failed to delete product: ' + error.message),
  });

  // ✅ FIXED: bulkUpdate uses backend function per product
  const bulkUpdate = useMutation({
    mutationFn: async ({ productIds, updates }) => {
      const promises = Array.from(productIds).map(id =>
        base44.functions.invoke('updateProduct', { product_id: id, ...updates })
      );
      await Promise.all(promises);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['warehouse', 'products'] });
      toast.success(`Updated ${variables.productIds.size} products`);
    },
    onError: () => toast.error('Bulk update failed'),
  });

  return {
    updateProduct,
    deleteProduct,
    bulkUpdate,
  };
};

export const useOrderMutations = (user) => {
  const queryClient = useQueryClient();

  const updateOrderStatus = useMutation({
    mutationFn: async ({ orderId, newStatus, oldStatus }) => {
      // Order status changes go through backend function for audit trail
      const result = await base44.functions.invoke('updateOrderStatus', {
        order_id: orderId,
        status: newStatus,
      });
      if (!result?.data?.success) {
        throw new Error(result?.data?.error || 'Status update failed');
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['warehouse', 'orders'] });
      queryClient.invalidateQueries({ queryKey: ['warehouse', 'activityLogs'] });
    },
    onError: (error) => toast.error('Failed to update order status: ' + error.message),
  });

  const generateInvoice = useMutation({
    mutationFn: async (orderId) => {
      return await base44.functions.invoke('generateInvoice', { order_id: orderId });
    },
    onSuccess: (response, orderId) => {
      const blob = new Blob([response.data], { type: 'application/pdf' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `invoice-${orderId.slice(0, 8)}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      a.remove();
      toast.success('Invoice generated!');
    },
    onError: () => toast.error('Failed to generate invoice'),
  });

  const generateLabel = useMutation({
    mutationFn: async (orderId) => {
      return await base44.functions.invoke('generateDHLLabel', { order_id: orderId });
    },
    onSuccess: async (response, orderId) => {
      const blob = new Blob([response.data], { type: 'application/pdf' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `dhl-label-${orderId.slice(0, 8)}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      a.remove();

      const updatedOrder = await base44.entities.Order.get(orderId);
      toast.success(`DHL Label generated! Tracking: ${updatedOrder.tracking_number}`);
      queryClient.invalidateQueries({ queryKey: ['warehouse', 'orders'] });
    },
    onError: (error) => {
      toast.error(error.response?.data?.error || 'Failed to generate label');
    },
  });

  const confirmShipped = useMutation({
    mutationFn: async (orderId) => {
      return await base44.functions.invoke('confirmShipped', { order_id: orderId });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['warehouse', 'orders'] });
      queryClient.invalidateQueries({ queryKey: ['warehouse', 'activityLogs'] });
      toast.success('Order shipped! Email sent to customer');
    },
    onError: (error) => {
      toast.error(error.response?.data?.error || 'Failed to confirm shipment');
    },
  });

  return {
    updateOrderStatus,
    generateInvoice,
    generateLabel,
    confirmShipped,
  };
};

export const useNotificationMutations = () => {
  const queryClient = useQueryClient();

  const archiveAllNotifications = useMutation({
    mutationFn: async (notifications) => {
      const unread = notifications.filter(n => n.status === 'unread');
      const promises = unread.map(n =>
        base44.entities.WarehouseNotification.update(n.id, { status: 'archived' })
      );
      await Promise.all(promises);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['warehouse', 'notifications'] });
      toast.success('Notifications archived');
    },
    onError: () => toast.error('Failed to archive notifications'),
  });

  return {
    archiveAllNotifications,
  };
};

// ==================== REAL-TIME SUBSCRIPTION HOOK ====================

export const useWarehouseSubscriptions = () => {
  const queryClient = useQueryClient();

  useCallback(() => {
    const unsubscribeOrder = base44.entities.Order.subscribe(() => {
      queryClient.invalidateQueries({ queryKey: ['warehouse', 'orders'] });
    });

    const unsubscribeActivity = base44.entities.WarehouseActivityLog.subscribe(() => {
      queryClient.invalidateQueries({ queryKey: ['warehouse', 'activityLogs'] });
    });

    return () => {
      unsubscribeOrder();
      unsubscribeActivity();
    };
  }, [queryClient]);
};
