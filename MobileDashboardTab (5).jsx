/**
 * MOBILE DASHBOARD TAB — Step-by-Step Workflow with n8n Integration
 *
 * Pipeline: Pending → Processing → Packing → Packed → [DHL] → Ship → Shipped
 *
 * One primary action per order. Invoice auto-generates on accept.
 * For LIGHT orders (<1000g): webhook fires to n8n → DHL → updateOrderTracking.
 * For HEAVY orders (≥1000g): skip DHL integration, allow direct ship.
 * Auto-refresh polls for DHL data every 15s while waiting.
 */

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useWarehouse } from '@/components/warehouse/WarehouseContext';
import { useTheme } from '@/components/ui/ThemeProvider';
import {
  Package, ChevronRight, Truck, CheckCircle2, Loader2,
  Printer, ClipboardCheck, Box, PackageCheck,
  RefreshCw, ExternalLink, FileText, Scale
} from 'lucide-react';
import { toast } from 'sonner';
import { base44 } from '@/api/base44Client';
import WarehouseLowStockAlert from '@/components/warehouse/WarehouseLowStockAlert';
import PackingWorkflow from '@/components/warehouse/PackingWorkflow';
import PackageSizeModal from '@/components/warehouse/PackageSizeModal';

// ─── n8n Webhook URL ────────────────────────────────────────────────────
const N8N_WEBHOOK_URL = 'https://aidler.app.n8n.cloud/webhook/dhl-label-request';

// ─── Weight threshold ───────────────────────────────────────────────────
const LIGHT_ORDER_THRESHOLD_GRAMS = 1000;

// ─── Step definitions ───────────────────────────────────────────────────
const STEPS = [
  { key: 'Pending',    label: 'New',        icon: ClipboardCheck },
  { key: 'Processing', label: 'Processing', icon: FileText },
  { key: 'Packing',    label: 'Packing',    icon: Box },
  { key: 'Packed',     label: 'Packed',     icon: PackageCheck },
  { key: 'Shipped',    label: 'Shipped',    icon: Truck },
];

function getStepIndex(status) {
  const idx = STEPS.findIndex(s => s.key === status);
  return idx >= 0 ? idx : 0;
}

// ─── Helper: Calculate order weight ────────────────────────────────────
async function calculateOrderWeight(order) {
  let totalWeight = 0;
  for (const item of order.items || []) {
    try {
      const product = await base44.entities.Product.get(item.product_id);
      totalWeight += (product?.weight_grams || 5) * item.quantity;
    } catch (err) {
      console.warn(`Failed to get weight for product ${item.product_id}:`, err);
      totalWeight += 5 * item.quantity; // Default 5g per item
    }
  }
  return totalWeight;
}

// ─── Helper: Is order light enough for DHL integration? ────────────────
function isLightOrder(weightGrams) {
  return weightGrams < LIGHT_ORDER_THRESHOLD_GRAMS;
}

// ─── Next action resolver ───────────────────────────────────────────────
function getNextAction(order, orderWeight = null) {
  switch (order.status) {
    case 'Pending':
      return { 
        label: 'Accept Order', 
        sublabel: 'Invoice will be generated automatically', 
        icon: ChevronRight, 
        type: 'start_processing', 
        color: 'blue' 
      };
    
    case 'Processing':
      return { 
        label: 'Start Packing', 
        sublabel: 'Scan and pack products', 
        icon: Box, 
        type: 'start_packing', 
        color: 'amber' 
      };
    
    case 'Packing':
      return { 
        label: 'Packing in progress…', 
        sublabel: 'Continue in packing workflow', 
        icon: Loader2, 
        type: 'resume_packing', 
        color: 'amber' 
      };
    
    case 'Packed': {
      const isLight = orderWeight !== null && isLightOrder(orderWeight);
      const isHeavy = orderWeight !== null && !isLightOrder(orderWeight);
      
      // Heavy orders: skip DHL integration entirely
      if (isHeavy) {
        return { 
          label: 'Mark as Shipped', 
          sublabel: `Heavy order (${(orderWeight / 1000).toFixed(2)}kg) - No DHL label needed`, 
          icon: Truck, 
          type: 'mark_shipped_heavy', 
          color: 'green' 
        };
      }
      
      // Light orders: follow DHL integration flow
      if (isLight) {
        if (!order.package_size) {
          return { 
            label: 'Select Package Size', 
            sublabel: `Light order (${orderWeight}g) - DHL label will be generated`, 
            icon: Package, 
            type: 'select_package_size', 
            color: 'purple' 
          };
        }
        
        if (!order.tracking_number || !order.dhl_label_url) {
          return { 
            label: 'Waiting for DHL…', 
            sublabel: 'Tracking data is being fetched automatically', 
            icon: Loader2, 
            type: 'waiting_dhl', 
            color: 'gray', 
            disabled: true 
          };
        }
        
        return { 
          label: 'Print Label & Ship', 
          sublabel: `Tracking: ${order.tracking_number}`, 
          icon: Printer, 
          type: 'print_and_ship', 
          color: 'green' 
        };
      }
      
      // Weight unknown yet
      return { 
        label: 'Calculating weight…', 
        sublabel: 'Please wait', 
        icon: Scale, 
        type: 'calculating', 
        color: 'gray', 
        disabled: true 
      };
    }
    
    case 'Shipped':
    case 'Completed':
      return { 
        label: 'Shipped ✓', 
        sublabel: order.tracking_number ? `Tracking: ${order.tracking_number}` : 'Order completed', 
        icon: CheckCircle2, 
        type: 'done', 
        color: 'green', 
        disabled: true 
      };
    
    default:
      return null;
  }
}

// ─── Colors ─────────────────────────────────────────────────────────────
const C = {
  blue:   { bg: 'bg-blue-600',   hover: 'active:bg-blue-700',   light: 'bg-blue-50 text-blue-700 border-blue-200',   darkLight: 'bg-blue-950 text-blue-300 border-blue-800' },
  amber:  { bg: 'bg-amber-600',  hover: 'active:bg-amber-700',  light: 'bg-amber-50 text-amber-700 border-amber-200', darkLight: 'bg-amber-950 text-amber-300 border-amber-800' },
  purple: { bg: 'bg-purple-600', hover: 'active:bg-purple-700', light: 'bg-purple-50 text-purple-700 border-purple-200', darkLight: 'bg-purple-950 text-purple-300 border-purple-800' },
  green:  { bg: 'bg-green-600',  hover: 'active:bg-green-700',  light: 'bg-green-50 text-green-700 border-green-200', darkLight: 'bg-green-950 text-green-300 border-green-800' },
  gray:   { bg: 'bg-gray-500',   hover: 'active:bg-gray-600',   light: 'bg-gray-50 text-gray-600 border-gray-200',   darkLight: 'bg-gray-900 text-gray-400 border-gray-700' },
};

// ─── OrderStepper ───────────────────────────────────────────────────────
function OrderStepper({ status, theme }) {
  const cur = getStepIndex(status);
  return (
    <div className="flex items-center gap-0.5 w-full">
      {STEPS.map((step, i) => {
        const done = i < cur, active = i === cur;
        const Icon = step.icon;
        return (
          <React.Fragment key={step.key}>
            <div className="flex flex-col items-center" style={{ minWidth: 40 }}>
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                done ? 'bg-green-500 text-white' :
                active ? 'bg-blue-600 text-white ring-2 ring-blue-300 ring-offset-1' :
                theme === 'dark' ? 'bg-gray-700 text-gray-500' : 'bg-gray-200 text-gray-400'
              }`}>
                {done ? <CheckCircle2 className="w-4 h-4" /> : <Icon className={`w-3.5 h-3.5 ${active ? 'animate-pulse' : ''}`} />}
              </div>
              <span className={`text-[9px] mt-0.5 font-medium leading-tight text-center ${
                active ? 'text-blue-600 dark:text-blue-400' : done ? 'text-green-600 dark:text-green-400' : 'text-gray-400'
              }`}>{step.label}</span>
            </div>
            {i < STEPS.length - 1 && (
              <div className={`flex-1 h-0.5 rounded-full mt-[-12px] ${i < cur ? 'bg-green-500' : theme === 'dark' ? 'bg-gray-700' : 'bg-gray-200'}`} />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}

// ─── Helpers: download base64 PDF ───────────────────────────────────────
function downloadBase64Pdf(dataUri, filename) {
  const [header, b64] = dataUri.split(',');
  const mimeMatch = header.match(/data:(.*?);/);
  const mime = mimeMatch ? mimeMatch[1] : 'application/pdf';
  const bytes = atob(b64);
  const arr = new Uint8Array(bytes.length);
  for (let i = 0; i < bytes.length; i++) arr[i] = bytes.charCodeAt(i);
  const blob = new Blob([arr], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}

// ─── Order Card ─────────────────────────────────────────────────────────
function StepOrderCard({ order, action, onAction, isLoading, theme, orderWeight }) {
  const colors = C[action?.color || 'gray'];
  const isWaiting = action?.type === 'waiting_dhl';
  const isDone = action?.type === 'done';
  const total = typeof order.total === 'number' ? `€${order.total.toFixed(2)}` : '';
  const itemCount = (order.items || []).reduce((s, i) => s + (i.quantity || 1), 0);
  
  const isHeavy = orderWeight !== null && !isLightOrder(orderWeight);
  const showWeightBadge = order.status === 'Packed' && orderWeight !== null;

  return (
    <div className={`rounded-xl border overflow-hidden transition-all ${theme === 'dark' ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200 shadow-sm'}`}>
      <div className="px-4 pt-3 pb-2 flex items-start justify-between">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-bold text-sm">#{order.invoice_number || order.id?.slice(-6) || '—'}</span>
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium border ${theme === 'dark' ? colors.darkLight : colors.light}`}>{order.status}</span>
            {showWeightBadge && (
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium border flex items-center gap-1 ${
                isHeavy 
                  ? theme === 'dark' ? 'bg-orange-950 text-orange-300 border-orange-800' : 'bg-orange-50 text-orange-700 border-orange-200'
                  : theme === 'dark' ? 'bg-blue-950 text-blue-300 border-blue-800' : 'bg-blue-50 text-blue-700 border-blue-200'
              }`}>
                <Scale className="w-3 h-3" />
                {isHeavy ? `${(orderWeight / 1000).toFixed(2)}kg` : `${orderWeight}g`}
              </span>
            )}
          </div>
          <p className={`text-xs mt-0.5 truncate ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>{order.shipping_name || order.user_email}</p>
        </div>
        <div className="text-right flex-shrink-0 ml-3">
          <span className="font-bold text-sm">{total}</span>
          <p className={`text-xs ${theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}`}>{itemCount} {itemCount === 1 ? 'item' : 'items'}</p>
        </div>
      </div>

      <div className="px-4 py-2"><OrderStepper status={order.status} theme={theme} /></div>

      {order.items?.length > 0 && (
        <div className={`px-4 py-1.5 text-xs space-y-0.5 ${theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}`}>
          {order.items.slice(0, 3).map((item, i) => (
            <div key={i} className="flex justify-between">
              <span className="truncate mr-2">{item.quantity}× {item.product_name}{item.variant ? ` (${item.variant})` : ''}</span>
              <span>€{(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
          {order.items.length > 3 && <span className="italic">+{order.items.length - 3} more…</span>}
        </div>
      )}

      {order.tracking_number && order.status !== 'Packed' && (
        <div className={`mx-4 my-1.5 px-3 py-1.5 rounded-lg text-xs flex items-center gap-2 ${theme === 'dark' ? 'bg-green-950 text-green-300' : 'bg-green-50 text-green-700'}`}>
          <Truck className="w-3.5 h-3.5 flex-shrink-0" /><span className="truncate">Tracking: {order.tracking_number}</span>
        </div>
      )}

      {isDone && order.dhl_label_url && (
        <div className="px-4 pb-1">
          <button onClick={() => window.open(order.dhl_label_url, '_blank')} className={`text-xs flex items-center gap-1 ${theme === 'dark' ? 'text-blue-400' : 'text-blue-600'}`}>
            <ExternalLink className="w-3 h-3" /> Open DHL Label
          </button>
        </div>
      )}

      {action && !isDone && (
        <div className="p-3 pt-2">
          <button
            onClick={() => onAction(action.type, order)}
            disabled={action.disabled || isLoading}
            className={`w-full flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-xl text-white font-semibold text-sm transition-all select-none ${
              action.disabled ? 'bg-gray-400 dark:bg-gray-600 cursor-not-allowed opacity-70' : `${colors.bg} ${colors.hover} shadow-md`
            } ${isLoading ? 'opacity-80' : ''}`}
          >
            {(isLoading || isWaiting || action.type === 'calculating') ? <Loader2 className="w-5 h-5 animate-spin" /> : <action.icon className="w-5 h-5" />}
            <div className="text-left flex-1">
              <div>{isLoading ? 'Processing…' : action.label}</div>
              {action.sublabel && <div className={`text-[10px] font-normal mt-0.5 ${action.disabled ? 'opacity-60' : 'opacity-80'}`}>{action.sublabel}</div>}
            </div>
            {!action.disabled && !isLoading && !isWaiting && action.type !== 'calculating' && <ChevronRight className="w-5 h-5 opacity-60" />}
          </button>
        </div>
      )}

      {isWaiting && (
        <div className={`px-4 pb-3 -mt-1 flex items-center gap-1.5 text-[10px] ${theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}`}>
          <RefreshCw className="w-3 h-3" /> Auto-refreshing every 15 seconds
        </div>
      )}
    </div>
  );
}

// ─── Quick Stats ────────────────────────────────────────────────────────
function QuickStats({ activeOrders, shippedCount, lowStockCount, theme }) {
  const items = [
    { label: 'Active', value: activeOrders.length, color: 'text-blue-500' },
    { label: 'Shipped', value: shippedCount, color: 'text-green-500' },
    { label: 'Low Stock', value: lowStockCount, color: lowStockCount > 0 ? 'text-red-500' : 'text-gray-400' },
  ];
  return (
    <div className="grid grid-cols-3 gap-2">
      {items.map(s => (
        <div key={s.label} className={`text-center py-2.5 rounded-xl border ${theme === 'dark' ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200 shadow-sm'}`}>
          <div className={`text-xl font-bold ${s.color}`}>{s.value}</div>
          <div className={`text-[10px] font-medium ${theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}`}>{s.label}</div>
        </div>
      ))}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════
// MAIN COMPONENT
// ═══════════════════════════════════════════════════════════════════════
export default function MobileDashboardTab() {
  const { theme } = useTheme();
  const { stats, orderMutations, packingOrder, setPackingOrder, refreshAll } = useWarehouse();
  const { activeOrders, shippedOrders, lowStockProducts } = stats;

  const [showPackageSizeModal, setShowPackageSizeModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [calculatedWeight, setCalculatedWeight] = useState(0);
  const [loadingOrderId, setLoadingOrderId] = useState(null);
  
  // Store calculated weights for orders
  const [orderWeights, setOrderWeights] = useState({});

  // Track which orders have already had their webhook fired (survives re-renders)
  const triggeredRef = useRef(new Set());

  // Orders waiting for DHL data (only light orders)
  const waitingCount = activeOrders.filter(o => {
    const weight = orderWeights[o.id];
    return o.status === 'Packed' 
      && o.package_size 
      && weight !== undefined 
      && isLightOrder(weight)
      && (!o.tracking_number || !o.dhl_label_url);
  }).length;

  // Clean up triggered ref for orders that got tracking (success)
  useEffect(() => {
    activeOrders.forEach(o => {
      if (o.tracking_number && o.dhl_label_url && triggeredRef.current.has(o.id)) {
        triggeredRef.current.delete(o.id);
      }
    });
  }, [activeOrders]);

  // ─── Calculate weights for Packed orders ────────────────────────────
  useEffect(() => {
    const packedOrders = activeOrders.filter(o => o.status === 'Packed' && orderWeights[o.id] === undefined);
    
    packedOrders.forEach(async (order) => {
      try {
        const weight = await calculateOrderWeight(order);
        setOrderWeights(prev => ({ ...prev, [order.id]: weight }));
      } catch (err) {
        console.error(`Failed to calculate weight for order ${order.id}:`, err);
        setOrderWeights(prev => ({ ...prev, [order.id]: 0 }));
      }
    });
  }, [activeOrders, orderWeights]);

  // ─── Auto-refresh while any orders wait for DHL ─────────────────────
  useEffect(() => {
    if (!waitingCount) return;
    const id = setInterval(refreshAll, 15000);
    return () => clearInterval(id);
  }, [waitingCount, refreshAll]);

  // ─── Webhook sender (always fetches full order first) ───────────────
  const triggerDHLWebhook = useCallback(async (order, packageSize) => {
    try {
      // Always fetch full order — context list may lack shipping fields
      let full;
      try {
        full = await base44.entities.Order.get(order.id);
      } catch {
        full = order;
      }

      if (!full.shipping_name || !full.shipping_address) {
        console.error('Order missing shipping data:', full.id);
        toast.error('Order is missing shipping address data');
        return false;
      }

      const res = await fetch(N8N_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          order_id: full.id,
          invoice_number: full.invoice_number || '',
          package_size: packageSize,
          shipping_name: full.shipping_name,
          shipping_address: full.shipping_address,
          shipping_city: full.shipping_city || '',
          shipping_postal: full.shipping_postal || '',
          shipping_country: full.shipping_country || '',
          customer_phone: full.customer_phone || '',
          user_email: full.user_email || '',
          items_count: (full.items || []).reduce((s, i) => s + (i.quantity || 1), 0),
          total: full.total || 0,
        }),
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return true;
    } catch (err) {
      console.error('n8n webhook failed:', err);
      return false;
    }
  }, []);

  // ─── One-shot auto-trigger for LIGHT orders that need DHL (with debounce) ─
  useEffect(() => {
    const timeout = setTimeout(() => {
      const candidate = activeOrders.find(o => {
        const weight = orderWeights[o.id];
        return o.status === 'Packed' &&
          o.package_size &&
          weight !== undefined &&
          isLightOrder(weight) &&
          !o.tracking_number &&
          !o.dhl_label_url &&
          !triggeredRef.current.has(o.id);
      });
      
      if (!candidate) return;

      // Mark immediately so we never double-fire
      triggeredRef.current.add(candidate.id);

      (async () => {
        const ok = await triggerDHLWebhook(candidate, candidate.package_size);
        if (ok) {
          toast.info(`DHL label requested for #${candidate.invoice_number || candidate.id.slice(-6)}`);
        } else {
          // Allow retry on next data change
          triggeredRef.current.delete(candidate.id);
        }
      })();
    }, 800); // Debounce 800ms

    return () => clearTimeout(timeout);
  }, [activeOrders, orderWeights, triggerDHLWebhook]);

  // ─── Action dispatcher ──────────────────────────────────────────────
  const handleAction = useCallback(async (actionType, order) => {
    setLoadingOrderId(order.id);
    try {
      switch (actionType) {
        case 'start_processing': {
          await orderMutations.updateOrderStatus.mutateAsync({
            orderId: order.id, newStatus: 'Processing', oldStatus: order.status,
          });
          try {
            await orderMutations.generateInvoice.mutateAsync(order.id);
            toast.success('Order accepted — invoice generated');
          } catch {
            toast.warning('Invoice generation failed — try manually');
          }
          break;
        }
        
        case 'start_packing':
        case 'resume_packing':
          setPackingOrder(order);
          break;

        case 'select_package_size': {
          const weight = orderWeights[order.id] || await calculateOrderWeight(order);
          setCalculatedWeight(weight);
          setSelectedOrder(order);
          setShowPackageSizeModal(true);
          break;
        }

        case 'mark_shipped_heavy': {
          // Heavy order - skip DHL integration and mark as shipped directly
          await orderMutations.confirmShipped.mutateAsync(order.id);
          toast.success(`Heavy order marked as shipped (no DHL label needed)`);
          break;
        }

        case 'print_and_ship': {
          if (order.dhl_label_url) {
            if (order.dhl_label_url.startsWith('data:')) {
              downloadBase64Pdf(order.dhl_label_url, `DHL-${order.tracking_number || order.id}.pdf`);
            } else {
              window.open(order.dhl_label_url, '_blank');
            }
          }
          await new Promise(r => setTimeout(r, 800));
          await orderMutations.confirmShipped.mutateAsync(order.id);
          toast.success(`Shipment confirmed — tracking: ${order.tracking_number}`);
          break;
        }
        
        default: break;
      }
      await refreshAll();
    } catch (error) {
      console.error(`Action ${actionType} failed:`, error);
      toast.error('Something went wrong. Please try again.');
    } finally {
      setLoadingOrderId(null);
    }
  }, [orderMutations, refreshAll, setPackingOrder, orderWeights]);

  // ─── Package size confirm → save + fire webhook (ONLY for light orders) ─
  const handlePackageSizeConfirm = async (packageSize) => {
    if (!selectedOrder) return;
    
    const weight = calculatedWeight;
    const isLight = isLightOrder(weight);
    
    try {
      setLoadingOrderId(selectedOrder.id);
      await base44.entities.Order.update(selectedOrder.id, { package_size: packageSize });

      if (isLight) {
        // Light order: trigger DHL webhook
        triggeredRef.current.add(selectedOrder.id);
        const ok = await triggerDHLWebhook(selectedOrder, packageSize);

        await refreshAll();
        toast.success(ok
          ? 'Package size saved — DHL label is being generated.'
          : 'Package size saved. DHL service unreachable — will retry.'
        , { duration: 5000 });

        if (!ok) triggeredRef.current.delete(selectedOrder.id);
      } else {
        // Heavy order: skip DHL integration
        await refreshAll();
        toast.success(`Package size saved. Heavy order (${(weight / 1000).toFixed(2)}kg) - ready to ship without DHL label.`, { duration: 5000 });
      }

      setShowPackageSizeModal(false);
      setSelectedOrder(null);
    } catch (error) {
      toast.error('Failed to save package size');
      console.error(error);
    } finally {
      setLoadingOrderId(null);
    }
  };

  // ─── Packing complete ───────────────────────────────────────────────
  const handlePackingComplete = async () => {
    await refreshAll();
    setPackingOrder(null);
    toast.success('Packing complete!');
    // Auto-trigger effect will pick up the new Packed order on next render (if light)
  };

  // ─── Sort: most actionable first ────────────────────────────────────
  const sorted = [...activeOrders].sort((a, b) => {
    const p = { Packing: 0, Packed: 1, Processing: 2, Pending: 3 };
    const d = (p[a.status] ?? 99) - (p[b.status] ?? 99);
    if (d !== 0) return d;
    if (a.tracking_number && !b.tracking_number) return -1;
    if (!a.tracking_number && b.tracking_number) return 1;
    return 0;
  });

  // ─── Render ─────────────────────────────────────────────────────────
  return (
    <>
      <PackingWorkflow 
        order={packingOrder} 
        isOpen={!!packingOrder} 
        onClose={() => setPackingOrder(null)} 
        onComplete={handlePackingComplete} 
      />
      <PackageSizeModal 
        isOpen={showPackageSizeModal} 
        onClose={() => { 
          setShowPackageSizeModal(false); 
          setSelectedOrder(null); 
        }} 
        onConfirm={handlePackageSizeConfirm} 
        calculatedWeight={calculatedWeight} 
      />

      <div className="space-y-4 pb-8">
        <QuickStats 
          activeOrders={activeOrders} 
          shippedCount={shippedOrders.length} 
          lowStockCount={lowStockProducts.length} 
          theme={theme} 
        />

        {lowStockProducts.length > 0 && <WarehouseLowStockAlert lowStockProducts={lowStockProducts} />}

        {waitingCount > 0 && (
          <div className={`flex items-center gap-2.5 px-4 py-3 rounded-xl border text-sm ${theme === 'dark' ? 'bg-amber-950 border-amber-800 text-amber-300' : 'bg-amber-50 border-amber-200 text-amber-700'}`}>
            <Loader2 className="w-4 h-4 animate-spin flex-shrink-0" />
            <span>Waiting for DHL data on {waitingCount} light {waitingCount === 1 ? 'order' : 'orders'}…</span>
          </div>
        )}

        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold">To Fulfill ({activeOrders.length})</h3>
            <button 
              onClick={refreshAll} 
              className={`p-2 rounded-lg transition-colors ${theme === 'dark' ? 'hover:bg-gray-800 text-gray-400' : 'hover:bg-gray-100 text-gray-500'}`} 
              title="Refresh"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>

          {sorted.length === 0 ? (
            <div className={`p-10 text-center rounded-xl border ${theme === 'dark' ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'}`}>
              <Package className="w-14 h-14 mx-auto mb-3 text-gray-300" />
              <p className="text-gray-400 font-medium">No active orders</p>
              <p className="text-xs text-gray-400 mt-1">New orders will appear here automatically</p>
            </div>
          ) : (
            <div className="space-y-3">
              {sorted.map(order => {
                const weight = orderWeights[order.id];
                return (
                  <StepOrderCard 
                    key={order.id} 
                    order={order} 
                    action={getNextAction(order, weight)} 
                    onAction={handleAction} 
                    isLoading={loadingOrderId === order.id} 
                    theme={theme}
                    orderWeight={weight}
                  />
                );
              })}
            </div>
          )}
        </div>

        {shippedOrders.length > 0 && (
          <div>
            <h3 className={`text-lg font-semibold mb-3 ${theme === 'dark' ? 'text-green-400' : 'text-green-600'}`}>Shipped ({shippedOrders.length})</h3>
            <div className="space-y-3">
              {shippedOrders.slice(0, 10).map(order => (
                <StepOrderCard 
                  key={order.id} 
                  order={order} 
                  action={getNextAction(order, orderWeights[order.id])} 
                  onAction={handleAction} 
                  isLoading={false} 
                  theme={theme}
                  orderWeight={orderWeights[order.id]}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
