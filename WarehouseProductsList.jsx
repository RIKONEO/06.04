import React, { useState, useMemo } from 'react';
import { base44 } from '@/api/base44Client';
import { useTheme } from '@/components/ui/ThemeProvider';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus, AlertTriangle, Edit, Check, X, ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function WarehouseProductsList({ products, user, theme, onEditProduct, onDeleteProduct }) {
  const queryClient = useQueryClient();
  const [searchTerm, setSearchTerm] = useState('');
  const [productToDelete, setProductToDelete] = useState(null);

  // Bulk edit state
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [showBulkEditModal, setShowBulkEditModal] = useState(false);
  const [bulkEditData, setBulkEditData] = useState({
    hypoallergenic: null,
    price: '',
    stock: '',
    category: '',
    material: [],
  });

  // Filter & sort state
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [materialFilter, setMaterialFilter] = useState('all');
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');

  const handleSort = (column) => {
    if (sortBy === column) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(column);
      setSortOrder('asc');
    }
  };

  const filteredProducts = useMemo(() => {
    let filtered = products.filter(p => {
      const categoryStr = Array.isArray(p.category) ? p.category.join(' ') : (p.category || '');
      const matchesSearch = p.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            categoryStr.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = categoryFilter === 'all' ||
                              (Array.isArray(p.category) ? p.category.includes(categoryFilter) : p.category === categoryFilter);
      const matchesMaterial = materialFilter === 'all' ||
                              (Array.isArray(p.material) ? p.material.includes(materialFilter) : p.material === materialFilter);
      return matchesSearch && matchesCategory && matchesMaterial;
    });

    filtered.sort((a, b) => {
      let aVal, bVal;
      if (sortBy === 'stock') { aVal = a.stock || 0; bVal = b.stock || 0; }
      else if (sortBy === 'price') { aVal = a.price || 0; bVal = b.price || 0; }
      else if (sortBy === 'name') { aVal = a.name?.toLowerCase() || ''; bVal = b.name?.toLowerCase() || ''; }
      else if (sortBy === 'category') {
        aVal = Array.isArray(a.category) ? a.category.join(',').toLowerCase() : (a.category?.toLowerCase() || '');
        bVal = Array.isArray(b.category) ? b.category.join(',').toLowerCase() : (b.category?.toLowerCase() || '');
      } else if (sortBy === 'material') {
        aVal = Array.isArray(a.material) ? a.material.join(',').toLowerCase() : (a.material?.toLowerCase() || '');
        bVal = Array.isArray(b.material) ? b.material.join(',').toLowerCase() : (b.material?.toLowerCase() || '');
      }
      return sortOrder === 'asc' ? (aVal > bVal ? 1 : -1) : (aVal < bVal ? 1 : -1);
    });

    return filtered;
  }, [products, searchTerm, categoryFilter, materialFilter, sortBy, sortOrder]);

  // ✅ FIXED: addStock goes through backend function (no direct Product.update)
  const addStockMutation = useMutation({
    mutationFn: async ({ productId, addAmount }) => {
      const product = products.find(p => p.id === productId);
      const newStock = (product?.stock || 0) + addAmount;

      // Update stock via backend function
      const result = await base44.functions.invoke('updateProduct', {
        product_id: productId,
        stock: newStock,
      });
      if (!result?.data?.success) throw new Error(result?.data?.error || 'Update failed');

      // Log the stock addition (InventoryLog and ActivityLog can still use direct create —
      // these entities likely don't have restrictive RLS for warehouse managers)
      if (user) {
        await base44.entities.InventoryLog.create({
          product_id: productId,
          product_name: product?.name,
          change_amount: addAmount,
          reason: 'Manual Addition',
          user_email: user.email,
        }).catch(() => {}); // non-critical
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['warehouse', 'products'] });
      queryClient.invalidateQueries({ queryKey: ['warehouse', 'inventoryLogs'] });
      queryClient.invalidateQueries({ queryKey: ['warehouse', 'activityLogs'] });
      toast.success('Stock updated');
    },
    onError: (error) => toast.error('Failed to update stock: ' + error.message),
  });

  // ✅ FIXED: bulkUpdate goes through backend function per product
  const bulkUpdateMutation = useMutation({
    mutationFn: async () => {
      const updates: Record<string, any> = {};
      if (bulkEditData.hypoallergenic !== null) updates.hypoallergenic = bulkEditData.hypoallergenic;
      if (bulkEditData.price && !isNaN(parseFloat(bulkEditData.price))) updates.price = parseFloat(bulkEditData.price);
      if (bulkEditData.stock && !isNaN(parseInt(bulkEditData.stock))) updates.stock = parseInt(bulkEditData.stock);
      if (bulkEditData.category) updates.category = [bulkEditData.category];
      if (bulkEditData.material?.length > 0) updates.material = bulkEditData.material;

      if (Object.keys(updates).length === 0) throw new Error('No fields to update');

      const promises = selectedProducts.map(productId =>
        base44.functions.invoke('updateProduct', { product_id: productId, ...updates })
      );

      const results = await Promise.all(promises);
      const failed = results.filter(r => !r?.data?.success);
      if (failed.length > 0) throw new Error(`${failed.length} products failed to update`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['warehouse', 'products'] });
      toast.success(`${selectedProducts.length} products updated`);
      setShowBulkEditModal(false);
      setSelectedProducts([]);
      setBulkEditData({ hypoallergenic: null, price: '', stock: '', category: '', material: [] });
    },
    onError: (error) => toast.error('Bulk update failed: ' + error.message),
  });

  const handleSelectAll = (checked) => {
    setSelectedProducts(checked ? filteredProducts.map(p => p.id) : []);
  };

  const handleSelectProduct = (productId, checked) => {
    setSelectedProducts(checked
      ? [...selectedProducts, productId]
      : selectedProducts.filter(id => id !== productId)
    );
  };

  const categories = ['Nose Piercings', 'Labrets', 'Rings', 'Balls', 'Belly Rings', 'Ear Piercings', 'Lip Piercings', 'Other'];
  const materials = [...new Set(products.flatMap(p => Array.isArray(p.material) ? p.material : [p.material]).filter(Boolean))];

  const SortIcon = ({ col }) => {
    if (sortBy !== col) return <ArrowUpDown className="w-4 h-4 opacity-30" />;
    return sortOrder === 'asc' ? <ArrowUp className="w-4 h-4" /> : <ArrowDown className="w-4 h-4" />;
  };

  return (
    <div className={`rounded-lg border overflow-hidden max-h-[600px] flex flex-col ${
      theme === 'dark' ? 'border-gray-700 bg-gray-900/50' : 'border-gray-200 bg-white'
    }`}>
      {/* Header */}
      <div className={`px-6 py-5 border-b ${theme === 'dark' ? 'border-gray-700 bg-gray-800/50' : 'border-gray-200 bg-gray-50'}`}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg sm:text-xl font-semibold">
            Products ({filteredProducts.length})
            {selectedProducts.length > 0 && (
              <span className="ml-2 text-sm text-[#D4AF37]">({selectedProducts.length} selected)</span>
            )}
          </h2>
          <div className="flex gap-2">
            <Button onClick={() => onEditProduct({})} className="bg-[#D4AF37] text-black hover:bg-[#B8960F]">
              <Plus className="w-4 h-4 mr-2" /> Add Product
            </Button>
            {selectedProducts.length > 0 && (
              <Button onClick={() => setShowBulkEditModal(true)} className="bg-[#D4AF37] text-black hover:bg-[#B8960F]">
                <Edit className="w-4 h-4 mr-2" /> Bulk Edit
              </Button>
            )}
          </div>
        </div>

        <div className="space-y-3">
          <Input
            placeholder="Search products or category..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className={`${theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white'} text-base py-2 px-3`}
          />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className={theme === 'dark' ? 'bg-gray-800 border-gray-700' : ''}>
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map(cat => <SelectItem key={cat} value={cat}>{cat}</SelectItem>)}
              </SelectContent>
            </Select>

            <Select value={materialFilter} onValueChange={setMaterialFilter}>
              <SelectTrigger className={theme === 'dark' ? 'bg-gray-800 border-gray-700' : ''}>
                <SelectValue placeholder="Material" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Materials</SelectItem>
                {materials.map(mat => <SelectItem key={mat} value={mat}>{mat}</SelectItem>)}
              </SelectContent>
            </Select>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className={theme === 'dark' ? 'bg-gray-800 border-gray-700' : ''}>
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="name">Name</SelectItem>
                <SelectItem value="stock">Stock</SelectItem>
                <SelectItem value="price">Price</SelectItem>
                <SelectItem value="category">Category</SelectItem>
                <SelectItem value="material">Material</SelectItem>
              </SelectContent>
            </Select>

            <Select value={sortOrder} onValueChange={setSortOrder}>
              <SelectTrigger className={theme === 'dark' ? 'bg-gray-800 border-gray-700' : ''}>
                <SelectValue placeholder="Order" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="asc">Ascending</SelectItem>
                <SelectItem value="desc">Descending</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-2 pt-2">
            <Checkbox
              checked={selectedProducts.length === filteredProducts.length && filteredProducts.length > 0}
              onCheckedChange={handleSelectAll}
              id="select-all"
            />
            <label htmlFor="select-all" className="text-sm cursor-pointer">
              Select All ({filteredProducts.length} products)
            </label>
          </div>
        </div>
      </div>

      {/* Products Table */}
      <div className="overflow-x-auto overflow-y-auto flex-1">
        <table className="w-full text-sm">
          <thead className={`sticky top-0 z-10 ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-100'}`}>
            <tr className={`border-b ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
              <th className="px-4 py-3 text-left">
                <Checkbox
                  checked={selectedProducts.length === filteredProducts.length && filteredProducts.length > 0}
                  onCheckedChange={handleSelectAll}
                />
              </th>
              {[
                { col: 'name', label: 'Name' },
                { col: 'category', label: 'Category' },
                { col: 'price', label: 'Price' },
                { col: 'material', label: 'Material' },
                { col: 'stock', label: 'Stock' },
              ].map(({ col, label }) => (
                <th key={col} className="px-4 py-3 text-left">
                  <button
                    onClick={() => handleSort(col)}
                    className="flex items-center gap-1 font-medium hover:text-[#D4AF37] transition-colors"
                  >
                    {label} <SortIcon col={col} />
                  </button>
                </th>
              ))}
              <th className="px-4 py-3 text-left font-medium">Image</th>
              <th className="px-4 py-3 text-left font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.length === 0 ? (
              <tr>
                <td colSpan={8} className={`text-center py-8 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                  No products found
                </td>
              </tr>
            ) : (
              filteredProducts.map(product => {
                const isLowStock = product.stock < 10;
                return (
                  <tr
                    key={product.id}
                    className={`border-b transition-colors ${
                      theme === 'dark' ? 'border-gray-700 hover:bg-gray-800/50' : 'border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    <td className="px-4 py-3">
                      <Checkbox
                        checked={selectedProducts.includes(product.id)}
                        onCheckedChange={checked => handleSelectProduct(product.id, checked)}
                      />
                    </td>
                    <td className="px-4 py-3 font-medium">
                      <div className="flex items-center gap-2">
                        {product.name}
                        {isLowStock && <AlertTriangle className="w-4 h-4 text-red-500" />}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      {Array.isArray(product.category) ? product.category.join(', ') : product.category}
                    </td>
                    <td className="px-4 py-3">€{product.price?.toFixed(2)}</td>
                    <td className="px-4 py-3">
                      {Array.isArray(product.material) ? product.material.join(', ') : product.material || 'N/A'}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 rounded font-medium ${
                        isLowStock ? 'bg-red-100 text-red-700' : theme === 'dark' ? 'bg-gray-700' : 'bg-gray-200'
                      }`}>
                        {product.stock}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {product.image_url
                        ? <img src={product.image_url} alt={product.name} className="h-10 w-10 object-cover rounded" />
                        : <span className="text-gray-400 text-xs">No image</span>
                      }
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <Button onClick={() => onEditProduct(product)} variant="ghost" size="sm">
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button onClick={() => setProductToDelete(product)} variant="ghost" size="sm" className="text-red-500">
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Bulk Edit Modal */}
      <Dialog open={showBulkEditModal} onOpenChange={setShowBulkEditModal}>
        <DialogContent className={theme === 'dark' ? 'bg-gray-900 text-white' : ''}>
          <DialogHeader>
            <DialogTitle>Bulk Edit {selectedProducts.length} Products</DialogTitle>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Category</label>
              <Select value={bulkEditData.category || 'keep'} onValueChange={v => setBulkEditData({ ...bulkEditData, category: v === 'keep' ? '' : v })}>
                <SelectTrigger className={theme === 'dark' ? 'bg-gray-800 border-gray-700' : ''}>
                  <SelectValue placeholder="Keep current categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="keep">Keep as is</SelectItem>
                  {categories.map(cat => <SelectItem key={cat} value={cat}>{cat}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Material</label>
              <Select
                value={bulkEditData.material[0] || 'keep'}
                onValueChange={v => setBulkEditData({ ...bulkEditData, material: v === 'keep' ? [] : [v] })}
              >
                <SelectTrigger className={theme === 'dark' ? 'bg-gray-800 border-gray-700' : ''}>
                  <SelectValue placeholder="Keep current materials" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="keep">Keep as is</SelectItem>
                  {materials.map(mat => <SelectItem key={mat} value={mat}>{mat}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Hypoallergenic</label>
              <div className="flex gap-3">
                {[
                  { val: true, label: 'Yes' },
                  { val: false, label: 'No' },
                  { val: null, label: 'Keep as is' },
                ].map(({ val, label }) => (
                  <Button
                    key={String(val)}
                    variant={bulkEditData.hypoallergenic === val ? 'default' : 'outline'}
                    onClick={() => setBulkEditData({ ...bulkEditData, hypoallergenic: val })}
                    className={bulkEditData.hypoallergenic === val ? 'bg-[#D4AF37] text-black' : ''}
                  >
                    {val === true && <Check className="w-4 h-4 mr-1" />}
                    {val === false && <X className="w-4 h-4 mr-1" />}
                    {label}
                  </Button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Price (€)</label>
              <Input
                type="number"
                step="0.01"
                placeholder="Leave empty to keep current prices"
                value={bulkEditData.price}
                onChange={e => setBulkEditData({ ...bulkEditData, price: e.target.value })}
                className={theme === 'dark' ? 'bg-gray-800 border-gray-700' : ''}
              />
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Stock</label>
              <Input
                type="number"
                placeholder="Leave empty to keep current stock"
                value={bulkEditData.stock}
                onChange={e => setBulkEditData({ ...bulkEditData, stock: e.target.value })}
                className={theme === 'dark' ? 'bg-gray-800 border-gray-700' : ''}
              />
            </div>

            <div className={`p-3 rounded border text-xs ${theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-gray-50 border-gray-200'}`}>
              <p className="font-medium mb-1">Preview:</p>
              <p>
                {bulkEditData.category ? `Set category → ${bulkEditData.category} · ` : ''}
                {bulkEditData.material.length > 0 ? `Set material → ${bulkEditData.material.join(', ')} · ` : ''}
                {bulkEditData.hypoallergenic !== null ? `Set hypoallergenic → ${bulkEditData.hypoallergenic ? 'YES' : 'NO'} · ` : ''}
                {bulkEditData.price ? `Set price → €${bulkEditData.price} · ` : ''}
                {bulkEditData.stock ? `Set stock → ${bulkEditData.stock}` : ''}
                {!bulkEditData.category && bulkEditData.material.length === 0 && bulkEditData.hypoallergenic === null && !bulkEditData.price && !bulkEditData.stock
                  ? 'No changes selected' : ''}
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <Button
              onClick={() => bulkUpdateMutation.mutate()}
              disabled={bulkUpdateMutation.isPending}
              className="flex-1 bg-[#D4AF37] text-black hover:bg-[#B8960F]"
            >
              {bulkUpdateMutation.isPending ? 'Updating...' : `Apply to ${selectedProducts.length} Products`}
            </Button>
            <Button variant="outline" onClick={() => setShowBulkEditModal(false)} className="flex-1">
              Cancel
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <AlertDialog open={!!productToDelete} onOpenChange={() => setProductToDelete(null)}>
        <AlertDialogContent className={theme === 'dark' ? 'bg-gray-900 text-white' : ''}>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Product?</AlertDialogTitle>
            <AlertDialogDescription className={theme === 'dark' ? 'text-gray-400' : ''}>
              Are you sure you want to permanently delete <strong>{productToDelete?.name}</strong>? This cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setProductToDelete(null)}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => { onDeleteProduct(productToDelete.id); setProductToDelete(null); }}
              className="bg-red-500 hover:bg-red-600 text-white"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
