// UPDATE the notification in Orders.jsx to show Pending orders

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
    
    // Show notification for Pending orders (just paid)
    if (isNewOrder && !alreadyShown && newestOrder.status === 'Pending') {
      toast.success(`Order confirmed! #${newestOrder.invoice_number || newestOrder.id.slice(-8)}`, {
        description: 'Your payment was received. We will start processing soon.',
        duration: 5000,
      });
      
      // Mark as shown
      sessionStorage.setItem(shownKey, 'true');
    }
  }
}, [orders]);
