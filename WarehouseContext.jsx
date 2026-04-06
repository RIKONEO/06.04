/**
 * WAREHOUSE CONTEXT
 * 
 * Global state management for Warehouse Admin
 * Provides: auth, data, loading states, actions
 */

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { base44 } from '@/api/base44Client';
import { 
  useOrders, 
  useProducts, 
  useInventoryLogs, 
  useActivityLogs, 
  useNotifications,
  useWarehouseStats,
  useProductMutations,
  useOrderMutations,
  useNotificationMutations 
} from '@/components/warehouse/useWarehouseData';

const WarehouseContext = createContext(null);

export const useWarehouse = () => {
  const context = useContext(WarehouseContext);
  if (!context) {
    throw new Error('useWarehouse must be used within WarehouseProvider');
  }
  return context;
};

export const WarehouseProvider = ({ children }) => {
  // Auth state
  const [user, setUser] = useState(null);
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);
  
  // UI state
  const [activeTab, setActiveTab] = useState('mobile');
  const [packingOrder, setPackingOrder] = useState(null);
  const [editingProduct, setEditingProduct] = useState(null);
  const [selectedProducts, setSelectedProducts] = useState(new Set());
  
  // Notification state
  const [notificationFilter, setNotificationFilter] = useState('all');
  const [showNotificationSettings, setShowNotificationSettings] = useState(false);

  // Load user & check authorization
  useEffect(() => {
    const loadUser = async () => {
      try {
        const currentUser = await base44.auth.me();
        setUser(currentUser);
        
        // ✅ FIXED: use _app_role instead of role (which doesn't exist)
        const authorized = 
          currentUser?._app_role === 'hiimneo' ||       // owner
          currentUser?._app_role === 'admin' ||          // admin
          currentUser?.is_warehouse_manager === true;    // warehouse manager flag
          
        setIsAuthorized(authorized);
      } catch (e) {
        setIsAuthorized(false);
      } finally {
        setAuthLoading(false);
      }
    };
    loadUser();
  }, []);

  // Data queries
  const { 
    data: orders = [], 
    isLoading: ordersLoading, 
    error: ordersError,
    refetch: refetchOrders 
  } = useOrders();
  
  const { 
    data: products = [], 
    isLoading: productsLoading,
    error: productsError,
    refetch: refetchProducts 
  } = useProducts(isAuthorized);
  
  const { 
    data: logs = [], 
    refetch: refetchLogs 
  } = useInventoryLogs(isAuthorized);
  
  const { 
    data: activityLogs = [], 
    refetch: refetchActivityLogs 
  } = useActivityLogs(isAuthorized);
  
  const { 
    data: notifications = [], 
    refetch: refetchNotifications 
  } = useNotifications(isAuthorized);

  // Computed stats
  const stats = useWarehouseStats(orders, products);

  // Mutations
  const productMutations = useProductMutations(user);
  const orderMutations = useOrderMutations(user);
  const notificationMutations = useNotificationMutations();

  // Refresh all data
  const refreshAll = useCallback(async () => {
    await Promise.all([
      refetchOrders(),
      refetchProducts(),
      refetchLogs(),
      refetchActivityLogs(),
      refetchNotifications(),
    ]);
  }, [refetchOrders, refetchProducts, refetchLogs, refetchActivityLogs, refetchNotifications]);

  // Error handling
  const hasErrors = ordersError || productsError;
  const errorMessage = ordersError?.message || productsError?.message;

  const value = {
    // Auth
    user,
    isAuthorized,
    authLoading,
    
    // Data
    orders,
    products,
    logs,
    activityLogs,
    notifications,
    stats,
    
    // Loading states
    ordersLoading,
    productsLoading,
    
    // Errors
    hasErrors,
    errorMessage,
    
    // Refetch
    refetchOrders,
    refetchProducts,
    refetchLogs,
    refetchActivityLogs,
    refetchNotifications,
    refreshAll,
    
    // Mutations
    productMutations,
    orderMutations,
    notificationMutations,
    
    // UI State
    activeTab,
    setActiveTab,
    packingOrder,
    setPackingOrder,
    editingProduct,
    setEditingProduct,
    selectedProducts,
    setSelectedProducts,
    notificationFilter,
    setNotificationFilter,
    showNotificationSettings,
    setShowNotificationSettings,
  };

  return (
    <WarehouseContext.Provider value={value}>
      {children}
    </WarehouseContext.Provider>
  );
};
