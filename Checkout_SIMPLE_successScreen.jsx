// REPLACE Order Confirmed screen in Checkout.jsx (around line 398-439)
// With this SIMPLE version - no order_id needed!

if (orderComplete) {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        className={`max-w-md w-full p-8 rounded-2xl text-center ${
          theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'
        }`}
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 300 }}
          className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-500/10 flex items-center justify-center"
        >
          <Check className="w-10 h-10 text-green-500" />
        </motion.div>
        
        <h1 className="text-3xl font-light mb-4">Payment Successful!</h1>
        
        <p className={`mb-2 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
          Your order has been confirmed
        </p>
        
        <p className={`mb-8 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
          Redirecting to your orders...
        </p>

        {/* Loading spinner */}
        <div className="flex justify-center">
          <div className="w-8 h-8 border-4 border-[#D4AF37]/20 border-t-[#D4AF37] rounded-full animate-spin" />
        </div>

        {/* Manual link if auto-redirect fails */}
        <div className="mt-6">
          <Link to={createPageUrl('Orders')}>
            <Button 
              variant="outline" 
              className="border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37]/10"
            >
              View Orders →
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
