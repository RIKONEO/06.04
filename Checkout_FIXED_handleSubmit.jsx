// W handleSubmit (line 324-395) ZMIEŃ NA:

const handleSubmit = useCallback(async (e) => {
  e.preventDefault();
  setError('');

  const errors = validateForm(formData);
  if (Object.keys(errors).length > 0) {
    setFieldErrors(errors);
    setTouched({ name: true, email: true, address: true, city: true, postal: true });
    const firstErrorField = Object.keys(errors)[0];
    document.getElementById(firstErrorField)?.focus();
    return;
  }

  setIsProcessing(true);

  try {
    // Prepare order data (NO ORDER CREATION YET!)
    const orderItems = cartWithProducts.map(item => ({
      product_id: item.product.id,
      product_name: item.product.name,
      quantity: item.quantity || 1,
      price: item.product.price,
      variant: String(item.variant || '').trim(),
    }));

    let totalWeight = 0;
    for (const item of cartWithProducts) {
      totalWeight += (item.product.weight_grams || 5) * (item.quantity || 1);
    }
    const packageSize = totalWeight <= 1000 ? 'S' : null;

    const invoiceNum = `${new Date().getFullYear()}${String(Date.now()).slice(-6)}`;

    // Create Stripe session FIRST (with all order data in metadata)
    const response = await base44.functions.invoke('createStripeCheckout', {
      // Pass ALL order data to Stripe (no order_id!)
      order_data: {
        user_email: user.email,
        items: orderItems,
        total,
        invoice_number: invoiceNum,
        shipping_name: formData.name.trim(),
        shipping_address: formData.address.trim(),
        shipping_city: formData.city.trim(),
        shipping_postal: formData.postal.trim(),
        shipping_country: formData.country,
        shipping_cost: shipping,
        discount_amount: discount,
        is_black_member: user?.is_black_member || false,
        package_size: packageSize,
      }
    });

    if (response.data?.url) {
      // Redirect to Stripe (order will be created by webhook after payment)
      window.location.href = response.data.url;
    } else {
      throw new Error('Failed to create checkout session');
    }
  } catch (err) {
    console.error('Checkout error:', err);
    setError(err.message || 'An error occurred. Please try again.');
    toast.error('Checkout failed. Please try again.');
    setIsProcessing(false);
  }
}, [formData, cartWithProducts, user, total, shipping, discount]);
