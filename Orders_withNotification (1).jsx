// ADD this useEffect in Orders.jsx (after line 53, before return statement)

// Show notification for newly created order
useEffect(() => {
  if (orders.length > 0) {
    const newestOrder = orders
      .sort((a, b) => new Date(b.created_date) - new Date(a.created_date))[0];
    
    // Check if this order was just created (within last 30 seconds)
    const orderAge = Date.now() - new Date(newestOrder.created_date).getTime();
    const isNewOrder = orderAge < 30000; // 30 seconds
    
    // Check if we've already shown notification for this order
    const shownKey = `order_notification_${newestOrder.id}`;
    const alreadyShown = sessionStorage.getItem(shownKey);
    
    if (isNewOrder && !alreadyShown && newestOrder.status === 'Processing') {
      // Show success toast
      toast.success(`Order confirmed! #${newestOrder.invoice_number || newestOrder.id.slice(-8)}`, {
        description: 'Your order is being processed',
        duration: 5000,
      });
      
      // Mark as shown
      sessionStorage.setItem(shownKey, 'true');
    }
  }
}, [orders]);
