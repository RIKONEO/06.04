// REPLACE the useEffect (lines 211-257) with this:

// ─── Handle Stripe redirect success/cancel ────────────────────────────────
useEffect(() => {
  const params = new URLSearchParams(location.search);
  const success = params.get('success');
  const canceled = params.get('canceled');
  const sessionId = params.get('session_id');

  if (success === 'true' && sessionId) {
    const handleSuccess = async () => {
      try {
        // Find the order that was just created by webhook
        // We need to wait a bit for webhook to process
        let attempts = 0;
        let order = null;
        
        while (attempts < 10 && !order) {
          // Wait 500ms between attempts
          if (attempts > 0) {
            await new Promise(resolve => setTimeout(resolve, 500));
          }
          
          try {
            // Find order by stripe_payment_id
            const orders = await base44.entities.Order.filter({ 
              user_email: user?.email 
            });
            
            // Find most recent order (just created)
            order = orders
              .filter(o => o.stripe_payment_id === sessionId || o.stripe_payment_id?.includes(sessionId))
              .sort((a, b) => new Date(b.created_date) - new Date(a.created_date))[0];
            
          } catch (err) {
            console.error('Attempt', attempts + 1, 'failed:', err);
          }
          
          attempts++;
        }

        if (!order) {
          // Webhook hasn't processed yet - show a waiting message
          setError('Processing your payment... Please wait.');
          // Retry after 2 seconds
          setTimeout(() => {
            window.location.reload();
          }, 2000);
          return;
        }

        // Order found! Show success
        setOrderId(order.id);
        setInvoiceNumber(order.invoice_number);
        setOrderComplete(true);
        
        // Invalidate queries to refresh cart and products
        queryClient.invalidateQueries(['cart']);
        queryClient.invalidateQueries(['products']);
        queryClient.invalidateQueries(['orders']);
        
      } catch (err) {
        console.error('Failed to process successful payment:', err);
        setError('Payment successful but order not found yet. Please check your Orders page.');
      }
    };
    
    handleSuccess();
    
  } else if (canceled === 'true') {
    setError('Payment was canceled. Your order was not created. Please try again.');
  }
}, [location.search, queryClient, user?.email]);
