// REPLACE success handler useEffect in Checkout.jsx (around line 211-257)
// With this SIMPLE version - NO LOOP!

useEffect(() => {
  const params = new URLSearchParams(location.search);
  const success = params.get('success');
  const canceled = params.get('canceled');

  if (success === 'true') {
    // Payment successful! Show confirmation and redirect to Orders
    setOrderComplete(true);
    
    // Clear cart immediately (webhook will also do this, but do it now for instant feedback)
    queryClient.invalidateQueries(['cart']);
    
    // After 3 seconds, redirect to Orders page
    setTimeout(() => {
      window.location.href = '/Orders';
    }, 3000);
    
  } else if (canceled === 'true') {
    setError('Payment was canceled. Please try again.');
  }
}, [location.search, queryClient]);
