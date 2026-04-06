// ✅ WAREHOUSE CONTEXT — Add this filter to exclude AwaitingPayment orders

// In your WarehouseContext.jsx or wherever you fetch orders for warehouse dashboard:

const { data: activeOrders = [] } = useQuery({
  queryKey: ['orders', 'active'],
  queryFn: async () => {
    // ✅ CRITICAL: Filter out AwaitingPayment status
    // These orders haven't been paid yet and should be invisible to warehouse
    const orders = await base44.entities.Order.filter({
      status: { 
        $in: ['Pending', 'Processing', 'Packing', 'Packed'] 
        // ✅ 'AwaitingPayment' is NOT included — unpaid orders stay hidden
      }
    });
    
    return orders.sort((a, b) => 
      new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );
  },
  enabled: !!user?.data?.is_warehouse_manager || user?.role === 'admin',
  staleTime: 30_000,
  refetchInterval: 60_000,
});

// For shipped orders query:
const { data: shippedOrders = [] } = useQuery({
  queryKey: ['orders', 'shipped'],
  queryFn: async () => {
    const orders = await base44.entities.Order.filter({
      status: { $in: ['Shipped', 'Completed'] }
    });
    return orders.sort((a, b) => 
      new Date(b.shipped_at || b.created_at).getTime() - 
      new Date(a.shipped_at || a.created_at).getTime()
    );
  },
  enabled: !!user?.data?.is_warehouse_manager || user?.role === 'admin',
  staleTime: 30_000,
});

// ✅ Result: Warehouse dashboard only shows PAID orders
// Unpaid "AwaitingPayment" orders are invisible until Stripe webhook confirms payment
