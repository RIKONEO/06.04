/**
 * MOBILE DASHBOARD TAB — Secure Warehouse Workflow
 *
 * Pipeline: Pending → Processing → Packing → Packed → [Choose flow] → Shipped
 *
 * Warehouse manager chooses:
 *   - DHL flow (<1kg): triggers n8n → DHL label + tracking
 *   - Manual flow (≥1kg): direct ship, no DHL
 *
 * All order writes go through secure backend functions only.
 */

import React, { useState, useEffect, useCallback } from 'react';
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

// ─── Step definitions ─────────────────────────────────────────────────────────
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

// ─── Colors ───────────────────────────────────────────────────────────────────
const C = {
  blue:   { bg: 'bg-blue-600',   hover: 'active:bg-blue-700',    light: 'bg-blue-50 text-blue-700 border-blue-200',      darkLight: 'bg-blue-950 text-blue-300 border-blue-800' },
  amber:  { bg: 'bg-amber-600',  hover: 'active:bg-amber-700',   light: 'bg-amber-50 text-amber-700 border-amber-200',   darkLight: 'bg-amber-950 text-amber-300 border-amber-800' },
  purple: { bg: 'bg-purple-600', hover: 'active:bg-purple-700',  light: 'bg-purple-50 text-purple-700 border-purple-200', darkLight: 'bg-purple-950 text-purple-300 border-purple-800' },
  green:  { bg: 'bg-green-600',  hover: 'active:bg-green-700',   light: 'bg-green-50 text-green-700 border-green-200',   darkLight: 'bg-green-950 text-green-300 border-green-800' },
  orange: { bg: 'bg-orange-600', hover: 'active:bg-orange-700',  light: 'bg-orange-50 text-orange-700 border-orange-200', darkLight: 'bg-orange-950 text-orange-300 border-orange-800' },
  gray:   { bg: 'bg-gray-500',   hover: 'active:bg-gray-600',    light: 'bg-gray-50 text-gray-600 border-gray-200',      darkLight: 'bg-gray-900 text-gray-400 border-gray-700' },
};

// ─── Next action resolver ─────────────────────────────────────────────────────
function getNextAction(order) {
  switch (order.status) {
    case 'Pending':
      return { label: 'Accept Order', sublabel: 'Invoice auto-generated', icon: ChevronRight, type: 'start_processing', color: 'blue' };

    case 'Processing':
      return { label: 'Start Packing', sublabel: 'Scan and pack products', icon: Box, type: 'start_packing', color: 'amber' };

    case 'Packing':
      return { label: 'Packing in progress…', sublabel: 'Continue in packing workflow', icon: Loader2, type: 'resume_packing', color: 'amber' };

    case 'Packed': {
      // Manual flow chosen
      if (order.shipping_flow === 'manual') {
        return { label: 'Mark as Shipped', sublabel: 'Heavy package — no DHL label needed', icon: Truck, type: 'confirm_shipped', color: 'green' };
      }

      // DHL flow chosen — waiting for label
      if (order.shipping_flow === 'dhl' && order.package_size) {
        if (!order.tracking_number || !order.dhl_label_url) {
          return { label: 'Waiting for DHL…', sublabel: 'Label is being generated automatically', icon: Loader2, type: 'waiting_dhl', color: 'gray', disabled: true };
        }
        return { label: 'Print Label & Ship', sublabel: `Tracking: ${order.tracking_number}`, icon: Printer, type: 'print_and_ship', color: 'green' };
      }

      // Not yet chosen
      return { label: 'Select Package Weight', sublabel: 'Under 1kg or over 1kg?', icon: Scale, type: 'choose_flow', color: 'purple' };
    }

    case 'Shipped':
    case 'Completed':
      return { label: 'Shipped ✓', sublabel: order.tracking_number ? `Tracking: ${order.tracking_number}` : 'Order completed', icon: CheckCircle2, type: 'done', color: 'green', disabled: true };

    default:
      return null;
  }
}

// ─── OrderStepper ─────────────────────────────────────────────────────────────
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
                done ? 'bg-green-500 text-white' : active ? 'bg-blue-600 text-white ring-2 ring-blue-300 ring-offset-1' : theme === 'dark' ? 'bg-gray-700 text-gray-500' : 'bg-gray-200 text-gray-400'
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

// ─── Flow Choice Modal ────────────────────────────────────────────────────────
function FlowChoiceModal({ order, isOpen, onClose, onChoose, isLoading, theme }) {
  const [selectedSize, setSelectedSize] = useState('S');
  const LIGHT_SIZES = ['XS', 'S', 'M', 'L', 'XL'];

  if (!isOpen || !order) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className={`w-full max-w-sm rounded-2xl p-5 space-y-4 ${theme === 'dark' ? 'bg-gray-900 border border-gray-700' : 'bg-white shadow-2xl'}`}>
        <div className="text-center">
          <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-purple-100 dark:bg-purple-900/40 flex items-center justify-center">
            <Scale className="w-6 h-6 text-purple-600 dark:text-purple-400" />
          </div>
          <h3 className="text-lg font-bold">Package Weight</h3>
          <p className={`text-sm mt-1 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
            Order #{order.invoice_number || order.id?.slice(-6)}
          </p>
        </div>

        {/* Manual (heavy) */}
        <button
          onClick={() => onChoose({ shipping_flow: 'manual' })}
          disabled={isLoading}
          className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left ${
            theme === 'dark' ? 'border-orange-700 bg-orange-950/40 hover:bg-orange-950 text-orange-300' : 'border-orange-200 bg-orange-50 hover:bg-orange-100 text-orange-700'
          }`}
        >
          <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${theme === 'dark' ? 'bg-orange-900' : 'bg-orange-100'}`}>
            <Truck className="w-5 h-5" />
          </div>
          <div>
            <div className="font-bold">Heavy — over 1kg</div>
            <div className="text-xs opacity-70">No DHL label — ship manually</div>
          </div>
        </button>

        {/* DHL (light) */}
        <div className={`rounded-xl border-2 overflow-hidden ${theme === 'dark' ? 'border-blue-700' : 'border-blue-200'}`}>
          <div className={`flex items-center gap-4 p-4 ${theme === 'dark' ? 'bg-blue-950/40 text-blue-300' : 'bg-blue-50 text-blue-700'}`}>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${theme === 'dark' ? 'bg-blue-900' : 'bg-blue-100'}`}>
              <Package className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold">Light — under 1kg</div>
              <div className="text-xs opacity-70">DHL label will be generated automatically</div>
            </div>
          </div>
          <div className={`px-4 pb-4 pt-2 ${theme === 'dark' ? 'bg-blue-950/20' : 'bg-blue-50/60'}`}>
            <p className={`text-xs mb-2 font-medium ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>Select package size:</p>
            <div className="flex gap-2 flex-wrap mb-3">
              {LIGHT_SIZES.map(size => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-bold border-2 transition-all ${
                    selectedSize === size
                      ? 'border-blue-500 bg-blue-500 text-white'
                      : theme === 'dark' ? 'border-blue-800 text-blue-400 hover:border-blue-600' : 'border-blue-200 text-blue-600 hover:border-blue-400'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
            <button
              onClick={() => onChoose({ shipping_flow: 'dhl', package_size: selectedSize })}
              disabled={isLoading}
              className="w-full py-2.5 rounded-xl bg-blue-600 text-white font-semibold text-sm hover:bg-blue-700 active:bg-blue-800 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : `Confirm Light (${selectedSize}) — Get DHL Label`}
            </button>
          </div>
        </div>

        <button onClick={onClose} disabled={isLoading} className={`w-full py-2 text-sm rounded-xl ${theme === 'dark' ? 'text-gray-500 hover:text-gray-300' : 'text-gray-400 hover:text-gray-600'}`}>
          Cancel
        </button>
      </div>
    </div>
  );
}

// ─── download base64 PDF ──────────────────────────────────────────────────────
function downloadBase64Pdf(dataUri, filename) {
  const [header, b64] = dataUri.split(',');
  const mime = (header.match(/data:(.*?);/) || [])[1] || 'application/pdf';
  const bytes = atob(b64);
  const arr = new Uint8Array(bytes.length);
  for (let i = 0; i < bytes.length; i++) arr[i] = bytes.charCodeAt(i);
  const blob = new Blob([arr], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}

// ─── Order Card ───────────────────────────────────────────────────────────────
function StepOrderCard({ order, action, onAction, isLoading, theme }) {
  const colors = C[action?.color || 'gray'];
  const isWaiting = action?.type === 'waiting_dhl';
  const isDone = action?.type === 'done';
  const total = typeof order.total === 'number' ? `€${order.total.toFixed(2)}` : '';
  const itemCount = (order.items || []).reduce((s, i) => s + (i.quantity || 1), 0);

  return (
    <div className={`rounded-xl border overflow-hidden transition-all ${theme === 'dark' ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200 shadow-sm'}`}>
      <div className="px-4 pt-3 pb-2 flex items-start justify-between">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-bold text-sm">#{order.invoice_number || order.id?.slice(-6) || '—'}</span>
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium border ${theme === 'dark' ? colors.darkLight : colors.light}`}>{order.status}</span>
            {/* Flow badge */}
            {order.status === 'Packed' && order.shipping_flow && (
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium border ${
                order.shipping_flow === 'manual'
                  ? theme === 'dark' ? 'bg-orange-950 text-orange-300 border-orange-800' : 'bg-orange-50 text-orange-700 border-orange-200'
                  : theme === 'dark' ? 'bg-blue-950 text-blue-300 border-blue-800' : 'bg-blue-50 text-blue-700 border-blue-200'
              }`}>
                {order.shipping_flow === 'manual' ? '≥1kg · manual' : `<1kg · DHL · ${order.package_size || ''}`}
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
            {(isLoading || isWaiting) ? <Loader2 className="w-5 h-5 animate-spin" /> : <action.icon className="w-5 h-5" />}
            <div className="text-left flex-1">
              <div>{isLoading ? 'Processing…' : action.label}</div>
              {action.sublabel && <div className={`text-[10px] font-normal mt-0.5 ${action.disabled ? 'opacity-60' : 'opacity-80'}`}>{action.sublabel}</div>}
            </div>
            {!action.disabled && !isLoading && !isWaiting && <ChevronRight className="w-5 h-5 opacity-60" />}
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

// ─── Quick Stats ──────────────────────────────────────────────────────────────
function QuickStats({ activeOrders, shippedCount, lowStockCount, theme }) {
  const items = [
    { label: 'Active',    value: activeOrders.length, color: 'text-blue-500' },
    { label: 'Shipped',   value: shippedCount,         color: 'text-green-500' },
    { label: 'Low Stock', value: lowStockCount,        color: lowStockCount > 0 ? 'text-red-500' : 'text-gray-400' },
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

// ═══════════════════════════════════════════════════════════════════════════════
// MAIN COMPONENT
// ═══════════════════════════════════════════════════════════════════════════════
export default function MobileDashboardTab() {
  const { theme } = useTheme();
  const { stats, orderMutations, packingOrder, setPackingOrder, refreshAll } = useWarehouse();
  const { activeOrders, shippedOrders, lowStockProducts } = stats;

  const [flowModalOrder, setFlowModalOrder]     = useState(null);
  const [loadingOrderId, setLoadingOrderId]     = useState(null);
  const [flowModalLoading, setFlowModalLoading] = useState(false);

  // Orders waiting for DHL label
  const waitingCount = activeOrders.filter(o =>
    o.status === 'Packed' &&
    o.shipping_flow === 'dhl' &&
    o.package_size &&
    (!o.tracking_number || !o.dhl_label_url)
  ).length;

  // ─── Auto-refresh while waiting for DHL ────────────────────────────────────
  useEffect(() => {
    if (!waitingCount) return;
    const id = setInterval(refreshAll, 15000);
    return () => clearInterval(id);
  }, [waitingCount, refreshAll]);

  // ─── Handle flow choice (calls setPackageSize backend function) ────────────
  const handleFlowChoice = useCallback(async ({ shipping_flow, package_size }) => {
    if (!flowModalOrder) return;
    setFlowModalLoading(true);
    try {
      const res = await base44.functions.invoke('setPackageSize', {
        order_id: flowModalOrder.id,
        shipping_flow,               // 'dhl' | 'manual'
        package_size: package_size || null,
      });

      if (!res.data?.success) throw new Error(res.data?.error || 'Failed to set package flow');

      await refreshAll();

      if (shipping_flow === 'manual') {
        toast.success('Marked as heavy — ship manually, no DHL label needed');
      } else {
        toast.success(
          res.data?.dhl_triggered
            ? `Light package (${package_size}) — DHL label is being generated`
            : 'Package size saved — DHL service unreachable, will retry',
          { duration: 5000 }
        );
      }
      setFlowModalOrder(null);
    } catch (err) {
      console.error('[MobileDashboard] handleFlowChoice error:', err);
      toast.error('Failed to save package choice. Please try again.');
    } finally {
      setFlowModalLoading(false);
    }
  }, [flowModalOrder, refreshAll]);

  // ─── Action dispatcher ─────────────────────────────────────────────────────
  const handleAction = useCallback(async (actionType, order) => {
    setLoadingOrderId(order.id);
    try {
      switch (actionType) {

        case 'start_processing': {
          await orderMutations.updateOrderStatus.mutateAsync({ orderId: order.id, newStatus: 'Processing', oldStatus: order.status });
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

        case 'choose_flow':
          setFlowModalOrder(order);
          break;

        case 'confirm_shipped': {
          await orderMutations.confirmShipped.mutateAsync(order.id);
          toast.success('Heavy order marked as shipped');
          break;
        }

        case 'print_and_ship': {
          if (order.dhl_label_url) {
            order.dhl_label_url.startsWith('data:')
              ? downloadBase64Pdf(order.dhl_label_url, `DHL-${order.tracking_number || order.id}.pdf`)
              : window.open(order.dhl_label_url, '_blank');
          }
          await new Promise(r => setTimeout(r, 800));
          await orderMutations.confirmShipped.mutateAsync(order.id);
          toast.success(`Shipped — tracking: ${order.tracking_number}`);
          break;
        }

        default: break;
      }
      await refreshAll();
    } catch (err) {
      console.error(`[MobileDashboard] Action ${actionType} failed:`, err);
      toast.error('Something went wrong. Please try again.');
    } finally {
      setLoadingOrderId(null);
    }
  }, [orderMutations, refreshAll, setPackingOrder]);

  const handlePackingComplete = async () => {
    await refreshAll();
    setPackingOrder(null);
    toast.success('Packing complete!');
  };

  const sorted = [...activeOrders].sort((a, b) => {
    const p = { Packing: 0, Packed: 1, Processing: 2, Pending: 3 };
    return (p[a.status] ?? 99) - (p[b.status] ?? 99);
  });

  return (
    <>
      <PackingWorkflow order={packingOrder} isOpen={!!packingOrder} onClose={() => setPackingOrder(null)} onComplete={handlePackingComplete} />

      <FlowChoiceModal
        order={flowModalOrder}
        isOpen={!!flowModalOrder}
        onClose={() => setFlowModalOrder(null)}
        onChoose={handleFlowChoice}
        isLoading={flowModalLoading}
        theme={theme}
      />

      <div className="space-y-4 pb-8">
        <QuickStats activeOrders={activeOrders} shippedCount={shippedOrders.length} lowStockCount={lowStockProducts.length} theme={theme} />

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
            <button onClick={refreshAll} className={`p-2 rounded-lg transition-colors ${theme === 'dark' ? 'hover:bg-gray-800 text-gray-400' : 'hover:bg-gray-100 text-gray-500'}`} title="Refresh">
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
              {sorted.map(order => (
                <StepOrderCard key={order.id} order={order} action={getNextAction(order)} onAction={handleAction} isLoading={loadingOrderId === order.id} theme={theme} />
              ))}
            </div>
          )}
        </div>

        {shippedOrders.length > 0 && (
          <div>
            <h3 className={`text-lg font-semibold mb-3 ${theme === 'dark' ? 'text-green-400' : 'text-green-600'}`}>Shipped ({shippedOrders.length})</h3>
            <div className="space-y-3">
              {shippedOrders.slice(0, 10).map(order => (
                <StepOrderCard key={order.id} order={order} action={getNextAction(order)} onAction={handleAction} isLoading={false} theme={theme} />
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
