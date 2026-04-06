/**
 * MOBILE DASHBOARD TAB — Step-by-Step Workflow with n8n Integration
 * 
 * Each order progresses through a clear pipeline:
 *   Pending → Processing → Packing → Packed → [Wait for DHL] → Ready to Ship → Shipped
 * 
 * The warehouse worker only ever sees ONE primary action per order.
 * Invoice generation & DHL label fetching happen automatically behind the scenes.
 * 
 * After package_size is selected, a webhook fires to n8n with FULL order data.
 * n8n calls DHL → gets tracking + label → POSTs back to updateOrderTracking.
 */

import React, { useState, useEffect, useCallback } from 'react';
import { useWarehouse } from '@/components/warehouse/WarehouseContext';
import { useTheme } from '@/components/ui/ThemeProvider';
import {
  Package, ChevronRight, Truck, CheckCircle2, Loader2,
  Printer, ClipboardCheck, Box, PackageCheck, AlertCircle,
  Clock, ExternalLink, FileText, RefreshCw
} from 'lucide-react';
import { toast } from 'sonner';
import { base44 } from '@/api/base44Client';
import WarehouseLowStockAlert from '@/components/warehouse/WarehouseLowStockAlert';
import PackingWorkflow from '@/components/warehouse/PackingWorkflow';
import PackageSizeModal from '@/components/warehouse/PackageSizeModal';

// ─── n8n Webhook URL ────────────────────────────────────────────────────
// Replace with your actual n8n production webhook URL
const N8N_WEBHOOK_URL = 'https://your-n8n-instance.com/webhook/dhl-label-request';

// ─── Step definitions for the visual stepper ────────────────────────────
const STEPS = [
  { key: 'Pending',     label: 'New',        icon: ClipboardCheck },
  { key: 'Processing',  label: 'Processing', icon: FileText },
  { key: 'Packing',     label: 'Packing',    icon: Box },
  { key: 'Packed',      label: 'Packed',     icon: PackageCheck },
  { key: 'Shipped',     label: 'Shipped',    icon: Truck },
];

function getStepIndex(status) {
  const idx = STEPS.findIndex(s => s.key === status);
  return idx >= 0 ? idx : 0;
}

// ─── Determine what the NEXT action is for a given order ────────────────
function getNextAction(order) {
  switch (order.status) {
    case 'Pending':
      return {
        label: 'Accept Order',
        sublabel: 'Invoice will be generated automatically',
        icon: ChevronRight,
        type: 'start_processing',
        color: 'blue',
      };
    case 'Processing':
      return {
        label: 'Start Packing',
        sublabel: 'Scan and pack products',
        icon: Box,
        type: 'start_packing',
        color: 'amber',
      };
    case 'Packing':
      return {
        label: 'Packing in progress…',
        sublabel: 'Continue in packing workflow',
        icon: Loader2,
        type: 'resume_packing',
        color: 'amber',
      };
    case 'Packed':
      if (!order.package_size) {
        return {
          label: 'Select Package Size',
          sublabel: 'Size will be sent to DHL automatically',
          icon: Package,
          type: 'select_package_size',
          color: 'purple',
        };
      }
      if (!order.tracking_number || !order.dhl_label_url) {
        return {
          label: 'Waiting for DHL…',
          sublabel: 'Tracking data is being fetched automatically',
          icon: Loader2,
          type: 'waiting_dhl',
          color: 'gray',
          disabled: true,
        };
      }
      return {
        label: 'Print Label & Ship',
        sublabel: `Tracking: ${order.tracking_number}`,
        icon: Printer,
        type: 'print_and_ship',
        color: 'green',
      };
    case 'Shipped':
    case 'Completed':
      return {
        label: 'Shipped ✓',
        sublabel: order.tracking_number ? `Tracking: ${order.tracking_number}` : 'Order completed',
        icon: CheckCircle2,
        type: 'done',
        color: 'green',
        disabled: true,
      };
    default:
      return null;
  }
}

// ─── Color utilities ────────────────────────────────────────────────────
const ACTION_COLORS = {
  blue:   { bg: 'bg-blue-600',   hover: 'active:bg-blue-700',   ring: 'ring-blue-300',   light: 'bg-blue-50 text-blue-700 border-blue-200',   darkLight: 'bg-blue-950 text-blue-300 border-blue-800' },
  amber:  { bg: 'bg-amber-600',  hover: 'active:bg-amber-700',  ring: 'ring-amber-300',  light: 'bg-amber-50 text-amber-700 border-amber-200', darkLight: 'bg-amber-950 text-amber-300 border-amber-800' },
  purple: { bg: 'bg-purple-600', hover: 'active:bg-purple-700', ring: 'ring-purple-300', light: 'bg-purple-50 text-purple-700 border-purple-200', darkLight: 'bg-purple-950 text-purple-300 border-purple-800' },
  green:  { bg: 'bg-green-600',  hover: 'active:bg-green-700',  ring: 'ring-green-300',  light: 'bg-green-50 text-green-700 border-green-200', darkLight: 'bg-green-950 text-green-300 border-green-800' },
  gray:   { bg: 'bg-gray-500',   hover: 'active:bg-gray-600',   ring: 'ring-gray-300',   light: 'bg-gray-50 text-gray-600 border-gray-200',   darkLight: 'bg-gray-900 text-gray-400 border-gray-700' },
};

// ─── Mini Stepper Component ─────────────────────────────────────────────
function OrderStepper({ status, theme }) {
  const currentIdx = getStepIndex(status);

  return (
    <div className="flex items-center gap-0.5 w-full">
      {STEPS.map((step, i) => {
        const isCompleted = i < currentIdx;
        const isCurrent = i === currentIdx;
        const StepIcon = step.icon;

        return (
          <React.Fragment key={step.key}>
            <div className="flex flex-col items-center" style={{ minWidth: 40 }}>
              <div className={`
                w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all
                ${isCompleted
                  ? 'bg-green-500 text-white'
                  : isCurrent
                    ? 'bg-blue-600 text-white ring-2 ring-blue-300 ring-offset-1'
                    : theme === 'dark'
                      ? 'bg-gray-700 text-gray-500'
                      : 'bg-gray-200 text-gray-400'
                }
              `}>
                {isCompleted ? (
                  <CheckCircle2 className="w-4 h-4" />
                ) : (
                  <StepIcon className={`w-3.5 h-3.5 ${isCurrent ? 'animate-pulse' : ''}`} />
                )}
              </div>
              <span className={`text-[9px] mt-0.5 font-medium leading-tight text-center ${
                isCurrent
                  ? 'text-blue-600 dark:text-blue-400'
                  : isCompleted
                    ? 'text-green-600 dark:text-green-400'
                    : 'text-gray-400'
              }`}>
                {step.label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div className={`flex-1 h-0.5 rounded-full mt-[-12px] ${
                i < currentIdx
                  ? 'bg-green-500'
                  : theme === 'dark'
                    ? 'bg-gray-700'
                    : 'bg-gray-200'
              }`} />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}

// ─── Order Card with single action ──────────────────────────────────────
function StepOrderCard({ order, action, onAction, isLoading, theme }) {
  const colors = ACTION_COLORS[action?.color || 'gray'];
  const isWaiting = action?.type === 'waiting_dhl';
  const isDone = action?.type === 'done';

  const total = typeof order.total === 'number' ? `€${order.total.toFixed(2)}` : '';
  const itemCount = (order.items || []).reduce((sum, i) => sum + (i.quantity || 1), 0);

  return (
    <div className={`
      rounded-xl border overflow-hidden transition-all
      ${theme === 'dark'
        ? 'bg-gray-900 border-gray-700'
        : 'bg-white border-gray-200 shadow-sm'
      }
    `}>
      {/* Header */}
      <div className="px-4 pt-3 pb-2 flex items-start justify-between">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-bold text-sm">
              #{order.invoice_number || order.id?.slice(-6) || '—'}
            </span>
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium border ${
              theme === 'dark' ? colors.darkLight : colors.light
            }`}>
              {order.status}
            </span>
          </div>
          <p className={`text-xs mt-0.5 truncate ${
            theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
          }`}>
            {order.shipping_name || order.user_email}
          </p>
        </div>
        <div className="text-right flex-shrink-0 ml-3">
          <span className="font-bold text-sm">{total}</span>
          <p className={`text-xs ${theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}`}>
            {itemCount} {itemCount === 1 ? 'item' : 'items'}
          </p>
        </div>
      </div>

      {/* Stepper */}
      <div className="px-4 py-2">
        <OrderStepper status={order.status} theme={theme} />
      </div>

      {/* Items preview */}
      {order.items && order.items.length > 0 && (
        <div className={`px-4 py-1.5 text-xs space-y-0.5 ${
          theme === 'dark' ? 'text-gray-500' : 'text-gray-400'
        }`}>
          {order.items.slice(0, 3).map((item, i) => (
            <div key={i} className="flex justify-between">
              <span className="truncate mr-2">
                {item.quantity}× {item.product_name}
                {item.variant ? ` (${item.variant})` : ''}
              </span>
              <span>€{(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
          {order.items.length > 3 && (
            <span className="italic">+{order.items.length - 3} more…</span>
          )}
        </div>
      )}

      {/* Tracking info */}
      {order.tracking_number && order.status !== 'Packed' && (
        <div className={`mx-4 my-1.5 px-3 py-1.5 rounded-lg text-xs flex items-center gap-2 ${
          theme === 'dark' ? 'bg-green-950 text-green-300' : 'bg-green-50 text-green-700'
        }`}>
          <Truck className="w-3.5 h-3.5 flex-shrink-0" />
          <span className="truncate">Tracking: {order.tracking_number}</span>
        </div>
      )}

      {/* DHL Label link if shipped */}
      {isDone && order.dhl_label_url && (
        <div className="px-4 pb-1">
          <button
            onClick={() => window.open(order.dhl_label_url, '_blank')}
            className={`text-xs flex items-center gap-1 ${
              theme === 'dark' ? 'text-blue-400' : 'text-blue-600'
            }`}
          >
            <ExternalLink className="w-3 h-3" /> Open DHL Label
          </button>
        </div>
      )}

      {/* PRIMARY ACTION BUTTON */}
      {action && !isDone && (
        <div className="p-3 pt-2">
          <button
            onClick={() => onAction(action.type, order)}
            disabled={action.disabled || isLoading}
            className={`
              w-full flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-xl
              text-white font-semibold text-sm transition-all select-none
              ${action.disabled
                ? 'bg-gray-400 dark:bg-gray-600 cursor-not-allowed opacity-70'
                : `${colors.bg} ${colors.hover} shadow-md`
              }
              ${isLoading ? 'opacity-80' : ''}
            `}
          >
            {(isLoading || isWaiting) ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <action.icon className="w-5 h-5" />
            )}
            <div className="text-left flex-1">
              <div>{isLoading ? 'Processing…' : action.label}</div>
              {action.sublabel && (
                <div className={`text-[10px] font-normal mt-0.5 ${
                  action.disabled ? 'opacity-60' : 'opacity-80'
                }`}>
                  {action.sublabel}
                </div>
              )}
            </div>
            {!action.disabled && !isLoading && !isWaiting && (
              <ChevronRight className="w-5 h-5 opacity-60" />
            )}
          </button>
        </div>
      )}

      {/* Waiting state hint */}
      {isWaiting && (
        <div className={`px-4 pb-3 -mt-1 flex items-center gap-1.5 text-[10px] ${
          theme === 'dark' ? 'text-gray-500' : 'text-gray-400'
        }`}>
          <RefreshCw className="w-3 h-3" />
          Auto-refreshing every 15 seconds
        </div>
      )}
    </div>
  );
}

// ─── Stats Bar ──────────────────────────────────────────────────────────
function QuickStats({ activeOrders, shippedCount, lowStockCount, theme }) {
  const statItems = [
    { label: 'Active', value: activeOrders.length, color: 'text-blue-500' },
    { label: 'Shipped', value: shippedCount, color: 'text-green-500' },
    { label: 'Low Stock', value: lowStockCount, color: lowStockCount > 0 ? 'text-red-500' : 'text-gray-400' },
  ];

  return (
    <div className="grid grid-cols-3 gap-2">
      {statItems.map(s => (
        <div key={s.label} className={`
          text-center py-2.5 rounded-xl border
          ${theme === 'dark' ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200 shadow-sm'}
        `}>
          <div className={`text-xl font-bold ${s.color}`}>{s.value}</div>
          <div className={`text-[10px] font-medium ${theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}`}>
            {s.label}
          </div>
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

  // ─── Auto-refresh polling for orders waiting on DHL data ────────────
  const waitingCount = activeOrders.filter(
    o => o.status === 'Packed' && o.package_size && (!o.tracking_number || !o.dhl_label_url)
  ).length;

  const hasWaitingOrders = waitingCount > 0;

  useEffect(() => {
    if (!hasWaitingOrders) return;
    const interval = setInterval(() => {
      refreshAll();
    }, 15000);
    return () => clearInterval(interval);
  }, [hasWaitingOrders, refreshAll]);

  // ─── Send webhook to n8n with full order data ───────────────────────
  const triggerDHLWebhook = async (order, packageSize) => {
    try {
      await fetch(N8N_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          order_id: order.id,
          invoice_number: order.invoice_number || '',
          package_size: packageSize,
          shipping_name: order.shipping_name || '',
          shipping_address: order.shipping_address || '',
          shipping_city: order.shipping_city || '',
          shipping_postal: order.shipping_postal || '',
          shipping_country: order.shipping_country || '',
          customer_phone: order.customer_phone || '',
          user_email: order.user_email || '',
          items_count: (order.items || []).reduce((sum, i) => sum + (i.quantity || 1), 0),
          total: order.total || 0,
        }),
      });
      return true;
    } catch (err) {
      console.error('n8n webhook failed:', err);
      return false;
    }
  };

  // ─── Action dispatcher ──────────────────────────────────────────────
  const handleAction = useCallback(async (actionType, order) => {
    setLoadingOrderId(order.id);

    try {
      switch (actionType) {

        case 'start_processing': {
          await orderMutations.updateOrderStatus.mutateAsync({
            orderId: order.id,
            newStatus: 'Processing',
            oldStatus: order.status,
          });
          try {
            await orderMutations.generateInvoice.mutateAsync(order.id);
            toast.success('Order accepted — invoice generated');
          } catch (invoiceErr) {
            console.error('Invoice auto-generation failed:', invoiceErr);
            toast.success('Order accepted');
            toast.warning('Invoice generation failed — try manually');
          }
          break;
        }

        case 'start_packing':
        case 'resume_packing': {
          setPackingOrder(order);
          break;
        }

        case 'select_package_size': {
          let totalWeight = 0;
          for (const item of order.items || []) {
            try {
              const product = await base44.entities.Product.get(item.product_id);
              totalWeight += (product?.weight_grams || 5) * item.quantity;
            } catch (e) {
              console.error('Error fetching product weight:', e);
            }
          }
          setCalculatedWeight(totalWeight);
          setSelectedOrder(order);
          setShowPackageSizeModal(true);
          break;
        }

        case 'print_and_ship': {
          if (order.dhl_label_url) {
            if (order.dhl_label_url.startsWith('data:')) {
              // DHL sandbox returns base64 — convert to downloadable PDF
              const [header, base64Data] = order.dhl_label_url.split(',');
              const mimeMatch = header.match(/data:(.*?);/);
              const mime = mimeMatch ? mimeMatch[1] : 'application/pdf';

              const byteChars = atob(base64Data);
              const byteArray = new Uint8Array(byteChars.length);
              for (let i = 0; i < byteChars.length; i++) {
                byteArray[i] = byteChars.charCodeAt(i);
              }

              const blob = new Blob([byteArray], { type: mime });
              const blobUrl = URL.createObjectURL(blob);
              const link = document.createElement('a');
              link.href = blobUrl;
              link.download = `DHL-${order.tracking_number || order.id}.pdf`;
              link.click();
              setTimeout(() => URL.revokeObjectURL(blobUrl), 5000);
            } else {
              window.open(order.dhl_label_url, '_blank');
            }
          }

          await new Promise(r => setTimeout(r, 800));
          await orderMutations.confirmShipped.mutateAsync(order.id);
          toast.success(`Shipment confirmed — tracking: ${order.tracking_number}`);
          break;
        }

        default:
          break;
      }

      await refreshAll();
    } catch (error) {
      console.error(`Action ${actionType} failed:`, error);
      toast.error('Something went wrong. Please try again.');
    } finally {
      setLoadingOrderId(null);
    }
  }, [orderMutations, refreshAll, setPackingOrder]);

  // ─── Package size confirm → save + trigger n8n ──────────────────────
  const handlePackageSizeConfirm = async (packageSize) => {
    if (!selectedOrder) return;

    try {
      setLoadingOrderId(selectedOrder.id);

      // 1. Save package size to Base44
      await base44.entities.Order.update(selectedOrder.id, {
        package_size: packageSize,
      });

      // 2. Fire webhook to n8n with full order data
      const webhookSent = await triggerDHLWebhook(selectedOrder, packageSize);

      await refreshAll();

      if (webhookSent) {
        toast.success(
          'Package size saved — DHL label is being generated automatically.',
          { duration: 5000 }
        );
      } else {
        toast.success('Package size saved.');
        toast.warning('Could not reach DHL service — will retry automatically.', { duration: 5000 });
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

  // ─── Packing complete callback ──────────────────────────────────────
  const handlePackingComplete = async () => {
    await refreshAll();
    setPackingOrder(null);
    toast.success('Packing complete!');
  };

  // ─── Sort active orders: most actionable first ──────────────────────
  const sortedActiveOrders = [...activeOrders].sort((a, b) => {
    const priority = { Packing: 0, Packed: 1, Processing: 2, Pending: 3 };
    const pa = priority[a.status] ?? 99;
    const pb = priority[b.status] ?? 99;
    if (pa !== pb) return pa - pb;
    if (a.tracking_number && !b.tracking_number) return -1;
    if (!a.tracking_number && b.tracking_number) return 1;
    return 0;
  });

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

        {lowStockProducts.length > 0 && (
          <WarehouseLowStockAlert lowStockProducts={lowStockProducts} />
        )}

        {hasWaitingOrders && (
          <div className={`
            flex items-center gap-2.5 px-4 py-3 rounded-xl border text-sm
            ${theme === 'dark'
              ? 'bg-amber-950 border-amber-800 text-amber-300'
              : 'bg-amber-50 border-amber-200 text-amber-700'
            }
          `}>
            <Loader2 className="w-4 h-4 animate-spin flex-shrink-0" />
            <span>
              Waiting for DHL data on {waitingCount} {waitingCount === 1 ? 'order' : 'orders'}…
            </span>
          </div>
        )}

        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold">
              To Fulfill ({activeOrders.length})
            </h3>
            <button
              onClick={() => refreshAll()}
              className={`p-2 rounded-lg transition-colors ${
                theme === 'dark'
                  ? 'hover:bg-gray-800 text-gray-400'
                  : 'hover:bg-gray-100 text-gray-500'
              }`}
              title="Refresh"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>

          {sortedActiveOrders.length === 0 ? (
            <div className={`p-10 text-center rounded-xl border ${
              theme === 'dark' ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'
            }`}>
              <Package className="w-14 h-14 mx-auto mb-3 text-gray-300" />
              <p className="text-gray-400 font-medium">No active orders</p>
              <p className="text-xs text-gray-400 mt-1">New orders will appear here automatically</p>
            </div>
          ) : (
            <div className="space-y-3">
              {sortedActiveOrders.map(order => {
                const action = getNextAction(order);
                return (
                  <StepOrderCard
                    key={order.id}
                    order={order}
                    action={action}
                    onAction={handleAction}
                    isLoading={loadingOrderId === order.id}
                    theme={theme}
                  />
                );
              })}
            </div>
          )}
        </div>

        {shippedOrders.length > 0 && (
          <div>
            <h3 className={`text-lg font-semibold mb-3 ${
              theme === 'dark' ? 'text-green-400' : 'text-green-600'
            }`}>
              Shipped ({shippedOrders.length})
            </h3>
            <div className="space-y-3">
              {shippedOrders.slice(0, 10).map(order => {
                const action = getNextAction(order);
                return (
                  <StepOrderCard
                    key={order.id}
                    order={order}
                    action={action}
                    onAction={handleAction}
                    isLoading={false}
                    theme={theme}
                  />
                );
              })}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
