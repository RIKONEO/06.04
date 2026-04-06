/**
 * PRODUCTS TAB
 * 
 * Product management with edit/delete functionality
 */

import React from 'react';
import { useWarehouse } from '@/components/warehouse/WarehouseContext';
import { useTheme } from '@/components/ui/ThemeProvider';
import { useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { toast } from 'sonner';
import WarehouseProductsList from '@/components/warehouse/WarehouseProductsList';
import ProductEditSimple from '@/components/warehouse/ProductEditSimple';

export default function ProductsTab() {
  const { theme } = useTheme();
  const queryClient = useQueryClient();
  const {
    user,
    products,
    editingProduct,
    setEditingProduct,
    productMutations,
  } = useWarehouse();

  const handleEditProduct = (product) => {
    setEditingProduct(product);
  };

  const handleDeleteProduct = (id) => {
    productMutations.deleteProduct.mutate(id);
  };

  // ✅ FIXED: route through backend function — NOT direct Product.update()
  // ProductEditSimple already calls base44.functions.invoke('updateProduct') internally.
  // This handler receives the already-saved product back from onSave and just
  // refreshes the query cache + closes the modal.
  const handleSaveProduct = (savedProduct) => {
    // ProductEditSimple has already called the backend function and received
    // the updated product — we just need to close the modal and refresh cache.
    setEditingProduct(null);
    queryClient.invalidateQueries({ queryKey: ['warehouse', 'products'] });
    queryClient.invalidateQueries({ queryKey: ['warehouse', 'activityLogs'] });
    // toast is already shown by ProductEditSimple
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      <WarehouseProductsList
        products={products}
        user={user}
        theme={theme}
        onEditProduct={handleEditProduct}
        onDeleteProduct={handleDeleteProduct}
      />

      {/* Edit Modal */}
      {editingProduct && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className={`rounded-lg border p-4 sm:p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto ${
            theme === 'dark' ? 'border-gray-700 bg-gray-900' : 'border-gray-200 bg-white'
          }`}>
            <ProductEditSimple
              product={editingProduct}
              onSave={handleSaveProduct}
              onCancel={() => setEditingProduct(null)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
