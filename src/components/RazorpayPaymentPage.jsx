import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Building,
  CheckCircle2,
  Clock,
  CreditCard,
  FileText,
  Lock,
  QrCode,
  ShieldCheck,
  Smartphone,
  Truck,
} from 'lucide-react';
import { calculateTankerPricing } from '../data/traceWaterData';
import { formatRemaining } from '../data/portalData';

const METHODS = [
  { id: 'upi', label: 'UPI / QR (GPay, PhonePe)', icon: Smartphone },
  { id: 'card', label: 'Credit / Debit Card', icon: CreditCard },
  { id: 'netbanking', label: 'Corporate NetBanking', icon: Building },
  { id: 'po', label: 'Net-15 Verified PO', icon: FileText },
];

export function RazorpayPaymentPage({
  order,
  onPaySuccess,
  onMoveToPending,
  onBackToDashboard,
}) {
  const [method, setMethod] = useState('upi');
  const [upiId, setUpiId] = useState('society@okaxis');
  const [bank, setBank] = useState('HDFC Corporate Bank');
  const [cardNum, setCardNum] = useState('4532 •••• •••• 8891');
  const [poNumber, setPoNumber] = useState('PO-MMR-2026-091');
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [receipt, setReceipt] = useState(null);

  useEffect(() => {
    const timer = setInterval(() => setNowMs(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  const pricing = calculateTankerPricing({
    waterType: order.waterType || 'sewage',
    qtyLiters: order.totalQtyLiters || 10000,
  });

  const remainingMs = order.paymentExpiresAt ? Math.max(0, order.paymentExpiresAt - nowMs) : 0;
  const isExpired =
    order.paymentStatus === 'Cancelled (Timeout)' ||
    (Boolean(order.paymentExpiresAt) && remainingMs <= 0 && order.paymentStatus !== 'Paid');

  const formatINR = (num) => new Intl.NumberFormat('en-IN').format(num);

  const handlePaySubmit = (e) => {
    e.preventDefault();
    if (isExpired) return;
    const payId = `pay_TW${Math.floor(100000 + Math.random() * 899999)}`;
    const methodLabel =
      method === 'upi'
        ? `Razorpay UPI (${upiId})`
        : method === 'card'
          ? 'Razorpay Card (•••• 8891)'
          : method === 'netbanking'
            ? `Razorpay NetBanking (${bank})`
            : `Razorpay Net-15 PO (${poNumber})`;

    const payload = {
      paymentStatus: 'Paid',
      paymentMethod: methodLabel,
      transactionId: payId,
      amountInr: pricing.totalCost,
      paymentExpiresAt: null,
    };
    setReceipt(payload);
    onPaySuccess(order.id, payload);
  };

  return (
    <div className="min-h-screen bg-[#F4F8F9] text-[#0D2C37] py-6 sm:py-10 px-4 sm:px-8">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onMoveToPending}
            className="inline-flex items-center gap-2 text-xs font-bold text-[#0D2C37] hover:text-[#0E87A5] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Dashboard (Keep in Payment Pending)</span>
          </button>

          <div className="inline-flex items-center gap-2 bg-white border border-[#DCE7E8] rounded-full px-3.5 py-1.5 text-xs font-bold">
            <img src="/images/tw-mark.png" alt="TraceWater" className="h-5 w-auto" />
            <span>Razorpay Secured Checkout</span>
          </div>
        </div>

        {/* 5-Minute Countdown Banner */}
        {!receipt && (
          <div
            className={`rounded-2xl p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border ${
              isExpired
                ? 'bg-rose-50 border-rose-200 text-rose-800'
                : remainingMs < 60000
                  ? 'bg-amber-50 border-amber-300 text-amber-900'
                  : 'bg-[#0D2C37] border-[#0D2C37] text-white'
            }`}
          >
            <div className="flex items-center gap-3">
              {isExpired ? (
                <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0" />
              ) : (
                <Clock className="w-5 h-5 text-[#EDAD1D] shrink-0" />
              )}
              <div>
                <div className="text-xs sm:text-sm font-extrabold">
                  {isExpired
                    ? '5-Minute Payment Window Expired — Request Automatically Cancelled'
                    : 'Complete payment within 5 minutes to lock VTMS tankers & water source'}
                </div>
                <div className={`text-[11px] ${isExpired ? 'text-rose-700' : 'opacity-80'}`}>
                  {isExpired
                    ? `Request ${order.id} was cancelled due to non-payment. Please raise a new collection request.`
                    : `After the timer reaches 00:00, ${order.id} will cancel automatically.`}
                </div>
              </div>
            </div>

            <div className="font-mono text-2xl sm:text-3xl font-extrabold tracking-tight shrink-0">
              {isExpired ? '00:00' : formatRemaining(remainingMs)}
            </div>
          </div>
        )}

        {/* Main Content: Receipt OR Two-Column Razorpay Checkout */}
        {receipt ? (
          <div className="bg-white rounded-2xl border border-[#DCE7E8] p-8 sm:p-10 text-center space-y-5 shadow-sm">
            <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0D2C37]">
              Payment Successful — Water Source Unlocked
            </h1>
            <p className="text-sm text-[#526D76] max-w-lg mx-auto">
              Payment of <strong>₹{formatINR(receipt.amountInr)}</strong> via{' '}
              <strong>{receipt.paymentMethod}</strong> is confirmed for{' '}
              <strong>{order.id}</strong>. Your request has now entered{' '}
              <strong>Water Source Logic</strong> &amp; Vehicle Timeline tracking.
            </p>
            <div className="inline-block px-4 py-2 rounded-xl bg-[#E8F0F1] font-mono text-xs font-bold text-[#0D2C37]">
              Razorpay Payment ID: {receipt.transactionId}
            </div>
            <div className="pt-2">
              <button
                type="button"
                onClick={onBackToDashboard}
                className="rounded-full bg-[#0D2C37] hover:bg-[#143E4D] text-white text-xs font-bold px-7 py-3.5 cursor-pointer"
              >
                Return to Dashboard &amp; View Timeline
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Order Summary */}
            <div className="lg:col-span-5 bg-[#0D2C37] text-white rounded-2xl p-6 space-y-4 shadow-lg">
              <div className="flex items-center justify-between border-b border-white/15 pb-3">
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-[#9AB3BC]">
                    Collection Request
                  </div>
                  <div className="font-mono text-base font-extrabold text-[#EDAD1D] mt-0.5">
                    {order.id}
                  </div>
                </div>
                <span className="text-[11px] px-2.5 py-1 rounded-full bg-white/10 font-semibold">
                  {order.waterType === 'fresh' ? 'Fresh water' : 'Sewage treated water'}
                </span>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between gap-3">
                  <span className="text-[#9AB3BC]">Society / Requester</span>
                  <span className="font-bold text-right">{order.requesterName}</span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-[#9AB3BC]">Total Water Qty</span>
                  <span className="font-bold">{order.totalQtyLiters.toLocaleString('en-IN')} L</span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-[#9AB3BC]">Source Hub</span>
                  <span className="font-semibold text-right">
                    {order.sourceType} — {order.sourceLocation}
                  </span>
                </div>
                <div className="pt-2 border-t border-white/10">
                  <div className="text-[#9AB3BC] mb-1.5 flex items-center gap-1.5">
                    <Truck className="w-3.5 h-3.5 text-[#35B8D4]" />
                    <span>Assigned VTMS Vehicles ({(order.vehicles || []).length || 1})</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {(order.vehicles && order.vehicles.length > 0
                      ? order.vehicles
                      : [{ vehicleNumber: order.vehicleNumber, vendor: order.vtmsVendor }]
                    ).map((v) => (
                      <span
                        key={v.vehicleNumber}
                        className="font-mono text-[11px] bg-white/10 px-2 py-1 rounded-lg"
                      >
                        {v.vehicleNumber}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-white/15 space-y-1.5 text-xs">
                <div className="flex justify-between text-[#A2BCC4]">
                  <span>
                    Water ({order.totalQtyLiters.toLocaleString('en-IN')} L @ ₹
                    {pricing.ratePerLiter.toFixed(2)}/L)
                  </span>
                  <span className="text-white font-semibold">₹{formatINR(pricing.waterCost)}</span>
                </div>
                <div className="flex justify-between text-[#A2BCC4]">
                  <span>Dedicated VTMS Tanker Freight</span>
                  <span className="text-white font-semibold">₹{formatINR(pricing.freightCost)}</span>
                </div>
                <div className="flex justify-between text-[#A2BCC4]">
                  <span>GST (18%)</span>
                  <span className="text-white font-semibold">₹{formatINR(pricing.gstAmount)}</span>
                </div>
                <div className="pt-2 border-t border-white/15 flex justify-between items-baseline">
                  <span className="text-sm font-bold">Total Payable</span>
                  <span className="text-2xl font-extrabold text-[#EDAD1D]">
                    ₹{formatINR(pricing.totalCost)}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Razorpay Form */}
            <form
              onSubmit={handlePaySubmit}
              className="lg:col-span-7 bg-white rounded-2xl border border-[#DCE7E8] p-6 space-y-5 shadow-sm"
            >
              <div>
                <h2 className="text-lg font-extrabold text-[#0D2C37]">
                  Razorpay Payment Gateway
                </h2>
                <p className="text-xs text-[#526D76] mt-0.5">
                  Choose a payment method to complete escrow payment for {order.id}
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {METHODS.map((item) => {
                  const Icon = item.icon;
                  const active = method === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      disabled={isExpired}
                      onClick={() => setMethod(item.id)}
                      className={`p-3 rounded-xl border text-center flex flex-col items-center gap-1.5 text-xs font-bold transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#0D2C37] text-white border-[#0D2C37]'
                          : 'bg-[#F7FAFA] text-[#0D2C37] border-[#DCE7E8] hover:border-[#0E87A5]'
                      }`}
                    >
                      <Icon className={`w-4 h-4 ${active ? 'text-[#EDAD1D]' : 'text-[#0E87A5]'}`} />
                      <span className="leading-tight">{item.label}</span>
                    </button>
                  );
                })}
              </div>

              {method === 'upi' && (
                <div className="rounded-xl bg-[#F7FAFA] border border-[#DCE7E8] p-4 space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <div className="text-xs font-bold text-[#0D2C37]">UPI ID / BharatQR</div>
                      <div className="text-[11px] text-[#526D76]">
                        Instant verification via GPay, PhonePe, Paytm, BHIM
                      </div>
                    </div>
                    <div className="w-12 h-12 rounded-lg bg-white border border-[#DCE7E8] flex items-center justify-center">
                      <QrCode className="w-7 h-7 text-[#0D2C37]" />
                    </div>
                  </div>
                  <input
                    required
                    disabled={isExpired}
                    type="text"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder="society@okaxis"
                    className="w-full rounded-xl border border-[#CEDCDD] bg-white px-3.5 py-2.5 text-sm font-mono focus:outline-none focus:border-[#0E87A5]"
                  />
                </div>
              )}

              {method === 'card' && (
                <div className="rounded-xl bg-[#F7FAFA] border border-[#DCE7E8] p-4 space-y-3">
                  <input
                    required
                    disabled={isExpired}
                    type="text"
                    value={cardNum}
                    onChange={(e) => setCardNum(e.target.value)}
                    className="w-full rounded-xl border border-[#CEDCDD] bg-white px-3.5 py-2.5 text-sm font-mono"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      required
                      disabled={isExpired}
                      type="text"
                      defaultValue="09/29"
                      className="w-full rounded-xl border border-[#CEDCDD] bg-white px-3 py-2 text-xs font-mono"
                    />
                    <input
                      required
                      disabled={isExpired}
                      type="password"
                      defaultValue="123"
                      className="w-full rounded-xl border border-[#CEDCDD] bg-white px-3 py-2 text-xs font-mono"
                    />
                  </div>
                </div>
              )}

              {method === 'netbanking' && (
                <div className="rounded-xl bg-[#F7FAFA] border border-[#DCE7E8] p-4 space-y-2">
                  <label className="block text-xs font-bold text-[#0D2C37]">Select Bank</label>
                  <select
                    disabled={isExpired}
                    value={bank}
                    onChange={(e) => setBank(e.target.value)}
                    className="w-full rounded-xl border border-[#CEDCDD] bg-white px-3.5 py-2.5 text-sm font-semibold"
                  >
                    <option>HDFC Corporate Bank</option>
                    <option>ICICI Corporate Banking</option>
                    <option>SBI YONO Business</option>
                    <option>Axis Bank Corporate</option>
                  </select>
                </div>
              )}

              {method === 'po' && (
                <div className="rounded-xl bg-[#F7FAFA] border border-[#DCE7E8] p-4 space-y-2">
                  <label className="block text-xs font-bold text-[#0D2C37]">
                    Corporate Purchase Order Number
                  </label>
                  <input
                    required
                    disabled={isExpired}
                    type="text"
                    value={poNumber}
                    onChange={(e) => setPoNumber(e.target.value)}
                    className="w-full rounded-xl border border-[#CEDCDD] bg-white px-3.5 py-2.5 text-sm font-mono"
                  />
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#526D76]">
                <span className="inline-flex items-center gap-1">
                  <Lock className="w-3.5 h-3.5 text-[#0E87A5]" />
                  <span>Razorpay 256-bit Encrypted</span>
                </span>
                <span className="inline-flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Unlocks Water Source Approval</span>
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <button
                  type="submit"
                  disabled={isExpired}
                  className={`flex-1 rounded-full font-extrabold text-xs sm:text-sm py-3.5 px-6 transition-colors ${
                    isExpired
                      ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
                      : 'bg-[#EDAD1D] hover:bg-[#DF9E0F] text-[#0D2C37] cursor-pointer'
                  }`}
                >
                  {isExpired ? 'Payment Window Expired' : `Pay ₹${formatINR(pricing.totalCost)} Now`}
                </button>
                <button
                  type="button"
                  onClick={onMoveToPending}
                  className="rounded-full border border-[#CEDCDD] hover:bg-[#F7FAFA] text-[#0D2C37] font-bold text-xs px-5 py-3.5 cursor-pointer"
                >
                  Pay Later (Payment Pending)
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
