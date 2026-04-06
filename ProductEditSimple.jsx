import React, { useState, useCallback, useEffect } from 'react';
import { useTheme } from '@/components/ui/ThemeProvider';
import { Button } from '@/components/ui/button';
import { Save, X } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { toast } from 'sonner';

const CATEGORIES = ['Nose Piercings', 'Labrets', 'Rings', 'Balls', 'Belly Rings', 'Ear Piercings', 'Lip Piercings', 'Dermal', 'Other'];
const MATERIALS = ['Surgical Steel', 'Surgical Steel/Gold Color', 'Titanium', 'Gold', 'PTFE', 'Acrylic', 'Bioplast', 'N/A'];
const WIRE_THICKNESS = ['0.8mm', '1.0mm', '1.2mm', '1.6mm', '2.0mm', 'N/A'];
const BALL_SIZES = ['2mm', '3mm', '4mm', '5mm', '6mm', '8mm', 'N/A'];
const DIAMETERS = ['6mm', '8mm', '10mm', '12mm', '14mm', '16mm', '18mm', '20mm', 'N/A'];
const LENGTHS = ['4mm', '6mm', '8mm', '10mm', '12mm', '14mm', '16mm', '18mm', '20mm', '22mm', '25mm', 'N/A'];
const PRODUCT_TYPES = ['Ball', 'Ring', 'Labret', 'Nose Screw', 'Belly Ring', 'Curved Barbell', 'Horse Shoe', 'Stud', 'Dermal Anchor', 'Click Ring', 'Segment Ring', 'Circular Barbell', 'Other'];
const CLOSURE_TYPES = ['Internal Thread', 'Push-In', 'Click', 'Ball Closure', 'External Thread', 'Hinged', 'Threadless', 'N/A'];
const STONE_TYPES = ['Acrylic', 'Akryl', 'Gem', 'Zirconia', 'Crystal', 'Opal', 'None'];
const COLORS = ['Glossy', 'Gold', 'Titanium', 'Rose Gold', 'Black', 'Silver', 'Clear', 'Rainbow', 'Blue', 'Green', 'Pink', 'Purple', 'Red', 'Yellow'];
const STONE_COLORS = ['Aqua Blue', 'Aquablau', 'Clear', 'Clear Gold', 'Green', 'Klar', 'Pink', 'Purple', 'Red', 'Rosa', 'Yellow', 'Black', 'White', 'Multi-Color'];
const PIERCING_LOCATIONS = ['Anti-tragus', 'Conch', 'Daith', 'Earlobe', 'Helix', 'Nipple', 'Nose Wing', 'Rook', 'Septum', 'Tragus', 'Lip', 'Navel', 'Ear', 'Intimate', 'Nose', 'Eyebrow', 'Tongue', 'Industrial'];
const LOCATIONS = ['Ear', 'Intimate', 'Lip', 'Navel', 'Nipple', 'Nose', 'Eyebrow', 'Tongue', 'Face'];

export default function ProductEditSimple({ product, onSave, onCancel }) {
  const { theme } = useTheme();
  const [formData, setFormData] = useState({
    name: product?.name || '',
    name_de: product?.name_de || '',
    name_da: product?.name_da || '',
    description: product?.description || '',
    price: product?.price || 0,
    stock: product?.stock || 0,
    image_url: product?.image_url || '',

    category: Array.isArray(product?.category) ? product.category : (product?.category ? [product.category] : []),
    material: Array.isArray(product?.material) ? product.material : (product?.material ? [product.material] : []),
    hypoallergenic: product?.hypoallergenic !== false,
    number_of_units: product?.number_of_units || 1,
    wire_thickness: Array.isArray(product?.wire_thickness) ? product.wire_thickness : (product?.wire_thickness ? [product.wire_thickness] : []),
    ball_size: Array.isArray(product?.ball_size) ? product.ball_size : (product?.ball_size ? [product.ball_size] : []),
    diameter: Array.isArray(product?.diameter) ? product.diameter : (product?.diameter ? [product.diameter] : []),
    length: Array.isArray(product?.length) ? product.length : (product?.length ? [product.length] : []),
    product_type: product?.product_type || '',
    closure_type: product?.closure_type || '',
    stone_type: product?.stone_type || '',
    color: Array.isArray(product?.color) ? product.color : (product?.color ? [product.color] : []),
    ball_stone_color: Array.isArray(product?.ball_stone_color) ? product.ball_stone_color : (product?.ball_stone_color ? [product.ball_stone_color] : []),
    piercing_location: Array.isArray(product?.piercing_location) ? product.piercing_location : (product?.piercing_location ? [product.piercing_location] : []),
    location: Array.isArray(product?.location) ? product.location : (product?.location ? [product.location] : []),
    featured: product?.featured || false,
    variants: product?.variants || [],
  });

  const [variantImages, setVariantImages] = useState({});

  useEffect(() => {
    if (product?.variants?.length > 0) {
      const images = {};
      product.variants.forEach(v => {
        images[v.name] = v.imageUrl || '';
      });
      setVariantImages(images);
    }
  }, [product]);

  const handleChange = useCallback((field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  }, []);

  const handleMultiSelect = useCallback((field, value) => {
    setFormData(prev => {
      const current = prev[field] || [];
      const newValue = current.includes(value)
        ? current.filter(v => v !== value)
        : [...current, value];
      return { ...prev, [field]: newValue };
    });
  }, []);

  const getRequiredVariants = () => {
    const variants = [];
    if (formData.ball_stone_color?.length > 0) {
      variants.push(...formData.ball_stone_color);
    }
    if (formData.color?.length > 0) {
      variants.push(...formData.color);
    }
    return variants;
  };
  const requiredVariants = getRequiredVariants();

  const handleVariantImageChange = (variantName, url) => {
    setVariantImages(prev => ({ ...prev, [variantName]: url }));
  };

  const handleSubmit = async () => {
    const variants = requiredVariants.map(variantName => ({
      name: variantName,
      imageUrl: variantImages[variantName] || ''
    }));

    const dataToSave = {
      ...formData,
      variants: variants.length > 0 ? variants : []
    };

    try {
      let result;
      if (product?.id) {
        result = await base44.functions.invoke('updateProduct', {
          product_id: product.id,
          ...dataToSave
        });
      } else {
        result = await base44.functions.invoke('createProduct', dataToSave);
      }

      if (result.data?.success) {
        onSave(result.data.product);
        toast.success(result.data.message);
      } else {
        toast.error(result.data?.error || 'Failed to save product');
      }
    } catch (error) {
      console.error('Save product error:', error);
      toast.error('Failed to save product');
    }
  };

  return (
    <div className={`rounded-lg border p-4 space-y-4 ${theme === 'dark' ? 'border-gray-700 bg-gray-900' : 'border-gray-200 bg-white'}`}>
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-bold">{product?.id ? 'Edit Product' : 'New Product'}</h3>
        <Button onClick={onCancel} variant="ghost" size="sm">
          <X className="w-5 h-5" />
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Product Name (English) *</label>
          <input
            type="text"
            value={formData.name}
            onChange={e => handleChange('name', e.target.value)}
            className={`w-full px-3 py-2 rounded border ${theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'}`}
            placeholder="Enter product name"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Product Name (German - DE)</label>
          <input
            type="text"
            value={formData.name_de}
            onChange={e => handleChange('name_de', e.target.value)}
            className={`w-full px-3 py-2 rounded border ${theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'}`}
            placeholder="Deutscher Produktname"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Product Name (Danish - DA)</label>
          <input
            type="text"
            value={formData.name_da}
            onChange={e => handleChange('name_da', e.target.value)}
            className={`w-full px-3 py-2 rounded border ${theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'}`}
            placeholder="Dansk produktnavn"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Price (EUR) *</label>
          <input
            type="number"
            step="0.01"
            value={formData.price}
            onChange={e => handleChange('price', parseFloat(e.target.value) || 0)}
            className={`w-full px-3 py-2 rounded border ${theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'}`}
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Stock</label>
          <input
            type="number"
            value={formData.stock}
            onChange={e => handleChange('stock', parseInt(e.target.value) || 0)}
            className={`w-full px-3 py-2 rounded border ${theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'}`}
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Units per Package</label>
          <input
            type="number"
            value={formData.number_of_units}
            onChange={e => handleChange('number_of_units', parseInt(e.target.value) || 1)}
            className={`w-full px-3 py-2 rounded border ${theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'}`}
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-1">Main Image URL (Fallback)</label>
          <input
            type="text"
            value={formData.image_url}
            onChange={e => handleChange('image_url', e.target.value)}
            className={`w-full px-3 py-2 rounded border ${theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'}`}
            placeholder="https://example.com/image.jpg"
          />
          {formData.image_url && (
            <div className="mt-2">
              <img src={formData.image_url} alt="Preview" className="h-20 w-20 object-cover rounded border" />
            </div>
          )}
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-1">Description</label>
          <textarea
            value={formData.description}
            onChange={e => handleChange('description', e.target.value)}
            rows={3}
            className={`w-full px-3 py-2 rounded border ${theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'}`}
            placeholder="Product description"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-2">Categories (select multiple) *</label>
          <div className="grid grid-cols-3 gap-2 max-h-40 overflow-y-auto">
            {CATEGORIES.map(cat => (
              <label key={cat} className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={(formData.category || []).includes(cat)} onChange={() => handleMultiSelect('category', cat)} className="cursor-pointer" />
                <span className="text-sm">{cat}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-2">Materials (select multiple)</label>
          <div className="grid grid-cols-3 gap-2 max-h-40 overflow-y-auto">
            {MATERIALS.map(mat => (
              <label key={mat} className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={(formData.material || []).includes(mat)} onChange={() => handleMultiSelect('material', mat)} className="cursor-pointer" />
                <span className="text-sm">{mat}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-2">Wire Thickness (select multiple)</label>
          <div className="grid grid-cols-3 gap-2 max-h-40 overflow-y-auto">
            {WIRE_THICKNESS.map(wt => (
              <label key={wt} className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={(formData.wire_thickness || []).includes(wt)} onChange={() => handleMultiSelect('wire_thickness', wt)} className="cursor-pointer" />
                <span className="text-sm">{wt}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Ball Size (select multiple)</label>
          <div className="grid grid-cols-3 gap-2 max-h-40 overflow-y-auto">
            {BALL_SIZES.map(bs => (
              <label key={bs} className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={(formData.ball_size || []).includes(bs)} onChange={() => handleMultiSelect('ball_size', bs)} className="cursor-pointer" />
                <span className="text-sm">{bs}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-2">Diameter (select multiple)</label>
          <div className="grid grid-cols-3 gap-2 max-h-40 overflow-y-auto">
            {DIAMETERS.map(d => (
              <label key={d} className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={(formData.diameter || []).includes(d)} onChange={() => handleMultiSelect('diameter', d)} className="cursor-pointer" />
                <span className="text-sm">{d}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-2">Length (select multiple)</label>
          <div className="grid grid-cols-3 gap-2 max-h-40 overflow-y-auto">
            {LENGTHS.map(l => (
              <label key={l} className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={(formData.length || []).includes(l)} onChange={() => handleMultiSelect('length', l)} className="cursor-pointer" />
                <span className="text-sm">{l}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Product Type</label>
          <div className="space-y-1 max-h-40 overflow-y-auto">
            {PRODUCT_TYPES.map(pt => (
              <label key={pt} className="flex items-center gap-2 cursor-pointer">
                <input type="radio" name="product_type" value={pt} checked={formData.product_type === pt} onChange={e => handleChange('product_type', e.target.value)} className="cursor-pointer" />
                <span className="text-sm">{pt}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Closure Type</label>
          <div className="space-y-1 max-h-40 overflow-y-auto">
            {CLOSURE_TYPES.map(ct => (
              <label key={ct} className="flex items-center gap-2 cursor-pointer">
                <input type="radio" name="closure_type" value={ct} checked={formData.closure_type === ct} onChange={e => handleChange('closure_type', e.target.value)} className="cursor-pointer" />
                <span className="text-sm">{ct}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Stone Type</label>
          <div className="space-y-1 max-h-40 overflow-y-auto">
            {STONE_TYPES.map(st => (
              <label key={st} className="flex items-center gap-2 cursor-pointer">
                <input type="radio" name="stone_type" value={st} checked={formData.stone_type === st} onChange={e => handleChange('stone_type', e.target.value)} className="cursor-pointer" />
                <span className="text-sm">{st}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-2">Colors (select multiple)</label>
          <div className="grid grid-cols-3 gap-2">
            {COLORS.map(color => (
              <label key={color} className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={(formData.color || []).includes(color)} onChange={() => handleMultiSelect('color', color)} className="cursor-pointer" />
                <span className="text-sm">{color}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-2">Stone Colors (select multiple) - Creates Variants!</label>
          <div className="grid grid-cols-3 gap-2 max-h-40 overflow-y-auto">
            {STONE_COLORS.map(sc => (
              <label key={sc} className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={(formData.ball_stone_color || []).includes(sc)} onChange={() => handleMultiSelect('ball_stone_color', sc)} className="cursor-pointer" />
                <span className="text-sm">{sc}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-2">Piercing Locations (select multiple)</label>
          <div className="grid grid-cols-3 gap-2 max-h-40 overflow-y-auto">
            {PIERCING_LOCATIONS.map(pl => (
              <label key={pl} className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={(formData.piercing_location || []).includes(pl)} onChange={() => handleMultiSelect('piercing_location', pl)} className="cursor-pointer" />
                <span className="text-sm">{pl}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-2">Body Locations (select multiple)</label>
          <div className="grid grid-cols-3 gap-2">
            {LOCATIONS.map(loc => (
              <label key={loc} className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={(formData.location || []).includes(loc)} onChange={() => handleMultiSelect('location', loc)} className="cursor-pointer" />
                <span className="text-sm">{loc}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="md:col-span-2">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={formData.hypoallergenic} onChange={e => handleChange('hypoallergenic', e.target.checked)} className="cursor-pointer" />
            <span className="text-sm font-medium">Hypoallergenic</span>
          </label>
        </div>

        <div className="md:col-span-2">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={formData.featured} onChange={e => handleChange('featured', e.target.checked)} className="cursor-pointer" />
            <span className="text-sm font-medium">Featured on Homepage</span>
          </label>
        </div>

        {requiredVariants.length > 0 && (
          <div className="md:col-span-2">
            <div className={`p-4 rounded-lg border-2 ${theme === 'dark' ? 'border-yellow-600 bg-yellow-900/20' : 'border-yellow-400 bg-yellow-50'}`}>
              <h4 className="font-bold mb-2 text-lg">
                📸 Variant Images ({requiredVariants.length} variants detected)
              </h4>
              <div className="space-y-3">
                {requiredVariants.map(variantName => (
                  <div key={variantName}>
                    <label className="block text-sm font-medium mb-1">
                      Image for: <strong>{variantName}</strong>
                    </label>
                    <input
                      type="text"
                      value={variantImages[variantName] || ''}
                      onChange={e => handleVariantImageChange(variantName, e.target.value)}
                      className={`w-full px-3 py-2 rounded border ${theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'}`}
                      placeholder="Paste Cloudflare URL here"
                    />
                    {variantImages[variantName] && (
                      <img src={variantImages[variantName]} alt={variantName} className="h-16 w-16 object-cover rounded border mt-2" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="flex gap-3 pt-2">
        <Button onClick={handleSubmit} className="bg-[#D4AF37] text-black hover:bg-[#B8960F] gap-2">
          <Save className="w-4 h-4" /> Save
        </Button>
        <Button onClick={onCancel} variant="outline">Cancel</Button>
      </div>
    </div>
  );
}
