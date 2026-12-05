import { useState } from 'react';
import {
  Building,
  CheckCircle2,
  CreditCard,
  FileText,
  Lock,
  QrCode,
  ShieldCheck,
  Smartphone,
  X,
} from 'lucide-react';
import { calculateTankerPricing } from '../data/traceWaterData';

const PAYMENT_METHODS = [
  { id: 'upi', label: 'UPI / QR', icon: Smartphone },
  { id: 'netbanking', label: 'NetBanking', icon: Building },
  { id: 'card', label: 'Card', icon: CreditCard },
  { id: 'po', label: 'Net-15 PO', icon: FileText },
];

export function PaymentModal({ order, onClose, onSuccess }) {
  const [method, setMethod] = useState('upi');
  const [upiId, setUpiId] = useState('accounts@okaxis');
  const [bank, setBank] = useState('HDFC Corporate Bank');
  const [cardLast4, setCardLast4] = useState('4532 •••• •••• 8891');
  const [poNumber, setPoNumber] = useState('PO-MMR-2026-041');
  const [paidReceipt, setPaidReceipt] = useState(null);

  const pricing = calculateTankerPricing({
    waterType: order.waterType || 'sewage',
    qtyLiters: order.totalQtyLiters || 10000,
  });

  const formatINR = (num) => new Intl.NumberFormat('en-IN').format(num);

  const handleConfirmPayment = (e) => {
    e.preventDefault();
    const txnId = `PAY-TW-${Math.floor(100000 + Math.random() * 899999)}`;
    const methodLabel =
      method === 'upi'
        ? `UPI (${upiId})`
        : method === 'netbanking'
          ? `NetBanking (${bank})`
          : method === 'card'
            ? 'Corporate Card (•••• 8891)'
            : `Net-15 Credit PO (${poNumber})`;

    const receipt = {
      transactionId: txnId,
      paymentMethod: methodLabel,
      amountInr: pricing.totalCost,
      paymentStatus: method === 'po' ? 'PO Approved (Net-15)' : 'Paid (Escrow)',
    };
    setPaidReceipt(receipt);
    onSuccess(receipt);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0D2C37]/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-lg bg-white rounded-2xl border border-[#DCE7E8] shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="px-5 sm:px-6 py-4 bg-[#F7FAFA] border-b border-[#DFEAEB] flex items-start justify-between gap-4">
          <div>
            <h3 className="text-lg font-extrabold text-[#0D2C37]">
              Trace Water Escrow Checkout
            </h3>
            <p className="text-xs text-[#526D76] mt-0.5">
              Funds remain in escrow until digital gate receipt &amp; NABL seal check
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close payment dialog"
            className="p-1.5 rounded-lg text-[#526D76] hover:text-[#0D2C37] hover:bg-[#E8F0F1] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 overflow-y-auto">
          {paidReceipt ? (
            <div className="text-center py-4 space-y-4">
              <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-extrabold text-[#0D2C37]">Payment Confirmed</h4>
              <p className="text-xs sm:text-sm text-[#526D76] max-w-sm mx-auto">
                Escrow payment of{' '}
                <strong className="text-[#0D2C37]">₹{formatINR(paidReceipt.amountInr)}</strong>{' '}
                via {paidReceipt.paymentMethod} is locked for{' '}
                <strong className="text-[#0D2C37]">{order.id || order.requesterName}</strong>.
              </p>
              <div className="inline-block px-4 py-2 rounded-xl bg-[#E8F0F1] font-mono text-xs font-bold text-[#0D2C37]">
                Transaction ID: {paidReceipt.transactionId}
              </div>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full bg-[#0D2C37] hover:bg-[#143E4D] text-white text-xs font-bold px-6 py-3 cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleConfirmPayment} className="space-y-5">
              {/* Order Breakdown Box */}
              <div className="rounded-2xl bg-[#0D2C37] text-white p-4 sm:p-5 space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-xs text-[#9AB3BC]">
                  <span>
                    {order.id ? `Request ${order.id}` : 'Institutional Water Order'} •{' '}
                    {(order.totalQtyLiters || 10000).toLocaleString('en-IN')} L
                  </span>
                  <span className="font-mono text-[#EDAD1D] font-bold">
                    ₹{pricing.ratePerLiter.toFixed(2)} / L
                  </span>
                </div>
                <div className="text-3xl font-extrabold">₹{formatINR(pricing.totalCost)}</div>
                <div className="pt-2 border-t border-white/15 space-y-1 text-xs text-[#A2BCC4]">
                  <div className="flex justify-between">
                    <span>
                      Water ({(order.totalQtyLiters || 10000).toLocaleString('en-IN')} L @ ₹
                      {pricing.ratePerLiter.toFixed(2)}/L)
                    </span>
                    <span className="text-white font-semibold">₹{formatINR(pricing.waterCost)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Dedicated VTMS Tanker Freight</span>
                    <span className="text-white font-semibold">
                      ₹{formatINR(pricing.freightCost)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>GST (18%)</span>
                    <span className="text-white font-semibold">₹{formatINR(pricing.gstAmount)}</span>
                  </div>
                </div>
              </div>

              {/* Payment Method Tabs */}
              <div>
                <label className="block text-xs font-bold text-[#0D2C37] mb-2">
                  Select Payment Method
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {PAYMENT_METHODS.map((item) => {
                    const Icon = item.icon;
                    const active = method === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setMethod(item.id)}
                        className={`flex flex-col items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl border text-xs font-bold transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#0D2C37] text-white border-[#0D2C37]'
                            : 'bg-[#F7FAFA] text-[#0D2C37] border-[#DCE7E8] hover:border-[#0E87A5]'
                        }`}
                      >
                        <Icon className={`w-4 h-4 ${active ? 'text-[#EDAD1D]' : 'text-[#0E87A5]'}`} />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Method-Specific Inputs */}
              {method === 'upi' && (
                <div className="rounded-xl bg-[#F7FAFA] border border-[#DCE7E8] p-4 space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <div className="text-xs font-bold text-[#0D2C37]">
                        Pay via UPI ID or BharatQR
                      </div>
                      <div className="text-[11px] text-[#526D76]">
                        GPay, PhonePe, Paytm, BHIM UPI
                      </div>
                    </div>
                    <div className="w-12 h-12 rounded-lg bg-white border border-[#DCE7E8] flex items-center justify-center text-[#0D2C37]">
                      <QrCode className="w-7 h-7" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-[#526D76] mb-1">
                      Enter Society / Corporate UPI ID *
                    </label>
                    <input
                      required
                      type="text"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="name@bank"
                      className="w-full rounded-xl border border-[#CEDCDD] bg-white px-3.5 py-2 text-sm font-mono focus:outline-none focus:border-[#0E87A5]"
                    />
                  </div>
                </div>
              )}

              {method === 'netbanking' && (
                <div className="rounded-xl bg-[#F7FAFA] border border-[#DCE7E8] p-4 space-y-2">
                  <label className="block text-xs font-bold text-[#0D2C37]">
                    Select Corporate Bank
                  </label>
                  <select
                    value={bank}
                    onChange={(e) => setBank(e.target.value)}
                    className="w-full rounded-xl border border-[#CEDCDD] bg-white px-3.5 py-2.5 text-sm font-semibold focus:outline-none"
                  >
                    <option>HDFC Corporate Bank</option>
                    <option>ICICI Corporate Banking</option>
                    <option>State Bank of India (SBI YONO Business)</option>
                    <option>Axis Bank Corporate</option>
                    <option>Kotak Mahindra Bank</option>
                  </select>
                </div>
              )}

              {method === 'card' && (
                <div className="rounded-xl bg-[#F7FAFA] border border-[#DCE7E8] p-4 space-y-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-[#526D76] mb-1">
                      Card Number *
                    </label>
                    <input
                      required
                      type="text"
                      value={cardLast4}
                      onChange={(e) => setCardLast4(e.target.value)}
                      className="w-full rounded-xl border border-[#CEDCDD] bg-white px-3.5 py-2 text-sm font-mono focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      required
                      type="text"
                      defaultValue="09/29"
                      placeholder="MM/YY"
                      className="w-full rounded-xl border border-[#CEDCDD] bg-white px-3 py-2 text-xs font-mono"
                    />
                    <input
                      required
                      type="password"
                      defaultValue="123"
                      placeholder="CVV"
                      className="w-full rounded-xl border border-[#CEDCDD] bg-white px-3 py-2 text-xs font-mono"
                    />
                  </div>
                </div>
              )}

              {method === 'po' && (
                <div className="rounded-xl bg-[#F7FAFA] border border-[#DCE7E8] p-4 space-y-2">
                  <label className="block text-xs font-bold text-[#0D2C37]">
                    Approved Purchase Order (Net-15 GST Invoice) *
                  </label>
                  <input
                    required
                    type="text"
                    value={poNumber}
                    onChange={(e) => setPoNumber(e.target.value)}
                    className="w-full rounded-xl border border-[#CEDCDD] bg-white px-3.5 py-2 text-sm font-mono focus:outline-none"
                  />
                  <p className="text-[11px] text-[#526D76]">
                    Available to verified Societies &amp; Builders with active SLA agreements.
                  </p>
                </div>
              )}

              <div className="flex items-center justify-between gap-2 text-[11px] text-[#526D76]">
                <span className="inline-flex items-center gap-1">
                  <Lock className="w-3.5 h-3.5 text-[#0E87A5]" />
                  <span>256-bit Escrow Protected</span>
                </span>
                <span className="inline-flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Released on Gate Receipt</span>
                </span>
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-[#EDAD1D] hover:bg-[#DF9E0F] text-[#0D2C37] font-extrabold text-xs sm:text-sm py-3.5 transition-colors cursor-pointer"
              >
                Pay ₹{formatINR(pricing.totalCost)} &amp; Lock Escrow
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
