import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  CreditCard,
  FlaskConical,
  Lock,
  MapPin,
  ShieldCheck,
  Truck,
  X,
} from 'lucide-react';
import { formatRemaining } from '../data/portalData';

export function RequestDetailModal({ order, onClose, onGoToPayment }) {
  const [nowMs, setNowMs] = useState(() => Date.now());

  useEffect(() => {
    if (order.paymentStatus !== 'Payment Pending') return;
    const t = setInterval(() => setNowMs(Date.now()), 1000);
    return () => clearInterval(t);
  }, [order.paymentStatus]);

  const isPaid = order.paymentStatus === 'Paid';
  const isCancelled =
    order.paymentStatus === 'Cancelled (Timeout)' || order.deliveryStatus === 'Cancelled';

  const vehiclesList =
    order.vehicles && order.vehicles.length > 0
      ? order.vehicles
      : [{ vehicleNumber: order.vehicleNumber, vendor: order.vtmsVendor, capacityLiters: order.totalQtyLiters }];

  const timelineSteps = [
    {
      label: '1. Water Collection Req. Raised',
      detail: `${order.createdAt} • ${order.totalQtyLiters.toLocaleString('en-IN')} L (${
        order.waterType === 'fresh' ? 'Fresh water' : 'Sewage treated water'
      })`,
      done: true,
    },
    {
      label: '2. Payment (Razorpay)',
      detail: isPaid
        ? `Confirmed via ${order.paymentMethod || 'Razorpay'} (${order.transactionId})`
        : isCancelled
          ? 'Cancelled automatically after 5-minute payment timeout'
          : `Payment Pending (${
              order.paymentExpiresAt ? formatRemaining(order.paymentExpiresAt - nowMs) : '00:00'
            } remaining)`,
      done: isPaid,
      failed: isCancelled,
    },
    {
      label: '3. Water Source Logic & Lab Gate',
      detail: !isPaid
        ? 'Locked until Razorpay payment is confirmed'
        : order.deliveryStatus === 'Pending'
          ? 'Payment verified — waiting for Source Plant / Bulk Generator release'
          : `Source Released • ${order.sourceType} (${order.sourceLocation}) • Batch ${
              order.batchLabId || 'Verified'
            }`,
      done:
        isPaid &&
        ['Source Approved', 'In Transit', 'Delivered'].includes(order.deliveryStatus),
    },
    {
      label: '4. Vehicle Timeline — Tanker Sealed & In Transit',
      detail:
        order.deliveryStatus === 'In Transit' || order.deliveryStatus === 'Delivered'
          ? `Tamper seal ${order.sealId || 'SEAL-TW-8821'} locked on ${vehiclesList
              .map((v) => v.vehicleNumber)
              .join(', ')}`
          : 'Awaiting transporter seal & VTMS GPS dispatch',
      done: order.deliveryStatus === 'In Transit' || order.deliveryStatus === 'Delivered',
    },
    {
      label: '5. Digital Gate Receipt Delivered',
      detail:
        order.deliveryStatus === 'Delivered'
          ? 'Gate seal scanned and delivery logged'
          : 'Pending destination gate confirmation',
      done: order.deliveryStatus === 'Delivered',
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0D2C37]/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-2xl bg-white rounded-2xl border border-[#DCE7E8] shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="px-5 sm:px-6 py-4 bg-[#F7FAFA] border-b border-[#DFEAEB] flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-sm font-extrabold text-[#0D2C37]">{order.id}</span>
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#E8F0F1] text-[#0D2C37]">
                {order.deliveryStatus}
              </span>
            </div>
            <p className="text-xs text-[#526D76] mt-0.5">
              {order.requesterName} • Water Source Logic &amp; Vehicle Timeline
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close request details"
            className="p-1.5 rounded-lg text-[#526D76] hover:text-[#0D2C37] hover:bg-[#E8F0F1] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 overflow-y-auto space-y-5">
          {/* Summary Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="rounded-xl bg-[#F7FAFA] border border-[#E5EEEF] p-3">
              <div className="text-[#6C848D]">Water Qty</div>
              <div className="font-extrabold text-[#0D2C37] mt-0.5">
                {order.totalQtyLiters.toLocaleString('en-IN')} L
              </div>
            </div>
            <div className="rounded-xl bg-[#F7FAFA] border border-[#E5EEEF] p-3">
              <div className="text-[#6C848D]">Water Type</div>
              <div className="font-extrabold text-[#0E87A5] mt-0.5">
                {order.waterType === 'fresh' ? 'Fresh water' : 'Sewage treated'}
              </div>
            </div>
            <div className="rounded-xl bg-[#F7FAFA] border border-[#E5EEEF] p-3">
              <div className="text-[#6C848D]">Amount</div>
              <div className="font-extrabold text-[#0D2C37] mt-0.5">
                ₹{new Intl.NumberFormat('en-IN').format(order.amountInr || 0)}
              </div>
            </div>
            <div className="rounded-xl bg-[#F7FAFA] border border-[#E5EEEF] p-3">
              <div className="text-[#6C848D]">Payment</div>
              <div
                className={`font-extrabold mt-0.5 ${
                  isPaid ? 'text-emerald-700' : isCancelled ? 'text-rose-700' : 'text-amber-700'
                }`}
              >
                {order.paymentStatus}
              </div>
            </div>
          </div>

          {/* Assigned Multiple VTMS Vehicles + Site Coordinates */}
          <div className="rounded-xl bg-[#F7FAFA] border border-[#DCE7E8] p-4 space-y-2.5 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-bold text-[#0D2C37] inline-flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-[#0E87A5]" />
                <span>Assigned VTMS Vehicles ({vehiclesList.length})</span>
              </span>
              <span className="font-mono text-[#526D76] inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#0E87A5]" />
                Site GPS: {order.siteLat}, {order.siteLng}
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {vehiclesList.map((v) => (
                <div
                  key={v.vehicleNumber}
                  className="bg-white border border-[#DCE7E8] rounded-lg px-3 py-1.5 font-mono text-[11px] font-bold text-[#0D2C37]"
                >
                  {v.vehicleNumber} <span className="font-sans font-normal text-[#526D76]">({v.vendor})</span>
                </div>
              ))}
            </div>
            <div className="text-[#526D76]">
              <strong>Source:</strong> {order.sourceType} — {order.sourceLocation}
            </div>
          </div>

          {/* Vehicle Timeline (only unlocked sequentially after Payment -> Water Source Logic) */}
          <div className="space-y-3">
            <h4 className="text-sm font-extrabold text-[#0D2C37] flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#0E87A5]" />
              <span>Payment &amp; Vehicle Timeline</span>
            </h4>

            <div className="space-y-3 pl-1">
              {timelineSteps.map((step, i) => (
                <div key={step.label} className="flex items-start gap-3">
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                      step.failed
                        ? 'bg-rose-100 text-rose-700'
                        : step.done
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-[#E8F0F1] text-[#6C848D]'
                    }`}
                  >
                    {step.done ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : i === 1 ? (
                      <CreditCard className="w-3.5 h-3.5" />
                    ) : i === 2 ? (
                      isPaid ? <FlaskConical className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />
                    ) : (
                      <Clock className="w-3.5 h-3.5" />
                    )}
                  </div>
                  <div>
                    <div className="text-xs font-extrabold text-[#0D2C37]">{step.label}</div>
                    <div className="text-[11px] text-[#526D76] mt-0.5">{step.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Action Footer */}
          <div className="flex flex-wrap items-center justify-end gap-3 pt-2 border-t border-[#EAF1F2]">
            {order.paymentStatus === 'Payment Pending' && (
              <button
                type="button"
                onClick={() => onGoToPayment(order)}
                className="rounded-full bg-[#EDAD1D] hover:bg-[#DF9E0F] text-[#0D2C37] text-xs font-extrabold px-5 py-2.5 cursor-pointer"
              >
                Complete Payment Now
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="rounded-full bg-[#0D2C37] text-white text-xs font-bold px-5 py-2.5 cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
