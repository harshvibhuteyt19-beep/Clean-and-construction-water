import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Bell,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  CreditCard,
  Droplets,
  Eye,
  HelpCircle,
  LayoutDashboard,
  LocateFixed,
  LogOut,
  Mail,
  MapPin,
  Menu,
  MessageSquare,
  Phone,
  Plus,
  Search,
  ShieldCheck,
  User,
  X,
} from 'lucide-react';
import {
  PAYMENT_TIMEOUT_MS,
  QTY_DROPDOWN_OPTIONS,
  SOURCE_LOCATIONS,
  SOURCE_TYPES,
  VTMS_TANKERS,
  WATER_TYPE_CHOICES,
  formatRemaining,
} from '../data/portalData';
import { calculateTankerPricing } from '../data/traceWaterData';
import { RequestDetailModal } from './RequestDetailModal';

const ROLE_LABELS = {
  society: 'Society',
  transporter: 'Transporter',
  bulk_generator: 'Bulk generator',
};

const DELIVERY_BADGE = {
  Pending: 'bg-amber-50 text-amber-800 border-amber-200',
  'Source Approved': 'bg-sky-50 text-sky-800 border-sky-200',
  'In Transit': 'bg-indigo-50 text-indigo-800 border-indigo-200',
  Delivered: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  Cancelled: 'bg-rose-50 text-rose-700 border-rose-200',
};

const PAYMENT_BADGE = {
  Paid: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  'Payment Pending': 'bg-amber-50 text-amber-800 border-amber-200',
  'Cancelled (Timeout)': 'bg-rose-50 text-rose-700 border-rose-200',
};

const HELP_FAQS = [
  {
    q: 'What are the per-liter rates for Fresh water and Sewage treated water?',
    a: 'Sewage treated water (STP Grade-A) is priced at ₹0.02/L source rate plus dedicated VTMS tanker freight & 18% GST (~₹0.14–₹0.19/L delivered). Fresh potable water is ₹0.20/L source rate plus tanker freight & 18% GST (~₹0.35–₹0.41/L delivered), aligned with Mumbai & Thane market rates.',
  },
  {
    q: 'What happens if I do not complete Razorpay payment within 5 minutes?',
    a: 'Unpaid requests sit in the Payment Pending section with a live 5-minute countdown. If payment is not completed before 00:00, the request is automatically cancelled and the reserved VTMS tankers are released.',
  },
  {
    q: 'Can I select multiple VTMS tanker vehicles in one collection request?',
    a: 'Yes. In the Water Collection req. form, open the Vehicle dropdown and check multiple VTMS-verified tankers matching your selected water type.',
  },
  {
    q: 'When does Water Source approval and Vehicle Timeline start?',
    a: 'Water Source Logic unlocks immediately after Razorpay payment status changes to Paid. Once approved by the source plant/generator, the Transporter locks the tamper-evident seal and updates the Vehicle Timeline.',
  },
];

const USER_MANUAL_STEPS = [
  {
    step: 'Step 1',
    title: 'Register & Verify Role',
    detail:
      'Sign up as Society, Transporter, or Bulk generator with site address, GPS latitude/longitude, and authorized contact person details.',
  },
  {
    step: 'Step 2',
    title: 'Raise Water Collection Request',
    detail:
      'Open Water Collection req. from the sidebar, choose Total qty. of water (dropdown), Type of water (dropdown), select one or multiple VTMS vehicles, confirm Lat-Long, and select Source type & Location.',
  },
  {
    step: 'Step 3',
    title: 'Complete Razorpay Payment (5-Min Limit)',
    detail:
      'You are redirected to the Razorpay Payment page upon submitting. Pay immediately via UPI/Card/NetBanking/PO, or finish from Payment Pending within 5 minutes before automatic cancellation.',
  },
  {
    step: 'Step 4',
    title: 'Water Source Logic & Vehicle Timeline',
    detail:
      'Once Paid, the Bulk Generator/Plant attaches the NABL batch ID and approves source release, Transporter seals & dispatches the VTMS fleet, and your gate team logs the delivery receipt.',
  },
];

export function PortalDashboard({
  user,
  requests,
  notifications,
  onRaiseRequest,
  onOpenPaymentPage,
  onUpdateRequest,
  onUpdateProfile,
  onMarkNotificationsRead,
  onLogout,
  onBackToSite,
}) {
  const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard' | 'requests' | 'new_request' | 'pending_payments' | 'profile' | 'notifications' | 'help'
  const [returnTab, setReturnTab] = useState('dashboard');
  const [helpTab, setHelpTab] = useState('faq'); // 'faq' | 'manual' | 'connect'
  const [notifFilter, setNotifFilter] = useState('all'); // 'all' | 'unread'
  const [notifDropdownOpen, setNotifDropdownOpen] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState('');
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [viewingOrder, setViewingOrder] = useState(null);
  const [nowMs, setNowMs] = useState(() => Date.now());
  const nextSeqRef = useRef(4000);

  // Water collection request form state (dropdowns & multi-vehicle dropdown)
  const [qtyLiters, setQtyLiters] = useState(QTY_DROPDOWN_OPTIONS[1].liters);
  const [waterType, setWaterType] = useState('sewage');
  const [vehicleDropdownOpen, setVehicleDropdownOpen] = useState(false);
  const [vehicleSearch, setVehicleSearch] = useState('');
  const [selectedVehicleIds, setSelectedVehicleIds] = useState([VTMS_TANKERS[0].id]);
  const [siteLat, setSiteLat] = useState(user.lat || '19.2241');
  const [siteLng, setSiteLng] = useState(user.lng || '72.9688');
  const [description, setDescription] = useState('');
  const [sourceType, setSourceType] = useState(SOURCE_TYPES[0]);
  const [sourceLocation, setSourceLocation] = useState(SOURCE_LOCATIONS[0]);
  const [vehicleError, setVehicleError] = useState('');

  // Profile edit state
  const [editProfile, setEditProfile] = useState(user);
  const [profileSavedMsg, setProfileSavedMsg] = useState('');

  // Help Connect form state
  const [supportSubject, setSupportSubject] = useState('');
  const [supportMessage, setSupportMessage] = useState('');
  const [supportSentId, setSupportSentId] = useState('');

  const vehicleMenuRef = useRef(null);
  const notifMenuRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => setNowMs(Date.now()), 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (vehicleMenuRef.current && !vehicleMenuRef.current.contains(event.target)) {
        setVehicleDropdownOpen(false);
      }
      if (notifMenuRef.current && !notifMenuRef.current.contains(event.target)) {
        setNotifDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const firstName = (user.name || 'Partner').trim().split(/\s+/)[0];
  const unreadCount = notifications.filter((n) => !n.read).length;

  const inTransitCount = requests.filter((r) => r.deliveryStatus === 'In Transit').length;
  const pendingReqCount = requests.filter(
    (r) => r.deliveryStatus === 'Pending' || r.deliveryStatus === 'Source Approved'
  ).length;
  const paymentPendingRequests = requests.filter((r) => r.paymentStatus === 'Payment Pending');
  const deliveredCount = requests.filter((r) => r.deliveryStatus === 'Delivered').length;

  const filteredRequests = requests.filter((req) => {
    const q = globalSearch.toLowerCase();
    if (!q) return true;
    return (
      req.id.toLowerCase().includes(q) ||
      req.requesterName.toLowerCase().includes(q) ||
      (req.vehicleNumber || '').toLowerCase().includes(q) ||
      req.paymentStatus.toLowerCase().includes(q) ||
      req.deliveryStatus.toLowerCase().includes(q)
    );
  });

  const availableTankersForType = VTMS_TANKERS.filter((t) => {
    const matchesType = t.waterType === waterType;
    const q = vehicleSearch.toLowerCase();
    const matchesSearch =
      !q ||
      t.vehicleNumber.toLowerCase().includes(q) ||
      t.vendor.toLowerCase().includes(q) ||
      t.driverName.toLowerCase().includes(q);
    return matchesType && matchesSearch;
  });

  const selectedVehicles = VTMS_TANKERS.filter((t) => selectedVehicleIds.includes(t.id));

  const livePricing = calculateTankerPricing({
    waterType,
    qtyLiters: Number(qtyLiters) || 10000,
  });

  const formatINR = (num) => new Intl.NumberFormat('en-IN').format(num);

  const handleWaterTypeChange = (nextType) => {
    setWaterType(nextType);
    const matching = VTMS_TANKERS.filter((t) => t.waterType === nextType);
    setSelectedVehicleIds(matching.length > 0 ? [matching[0].id] : []);
    setVehicleError('');
  };

  const toggleVehicleSelection = (tankerId) => {
    setVehicleError('');
    setSelectedVehicleIds((prev) =>
      prev.includes(tankerId) ? prev.filter((id) => id !== tankerId) : [...prev, tankerId]
    );
  };

  const handleDetectManualCoords = () => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition((pos) => {
      setSiteLat(pos.coords.latitude.toFixed(4));
      setSiteLng(pos.coords.longitude.toFixed(4));
    });
  };

  const handleSubmitRequest = (e) => {
    e.preventDefault();
    if (selectedVehicles.length === 0) {
      setVehicleError('Please select at least one VTMS vehicle.');
      return;
    }

    const now = Date.now();
    nextSeqRef.current += 1;
    const newReq = {
      id: `CR-2026-${nextSeqRef.current}`,
      requesterName: user.name,
      requesterRole: user.role,
      totalQtyLiters: Number(qtyLiters),
      waterType,
      vehicles: selectedVehicles.map((v) => ({
        vehicleNumber: v.vehicleNumber,
        vendor: v.vendor,
        capacityLiters: v.capacityLiters,
      })),
      vehicleNumber: selectedVehicles.map((v) => v.vehicleNumber).join(', '),
      vtmsVendor: selectedVehicles.map((v) => v.vendor).join(', '),
      siteLat: siteLat.trim(),
      siteLng: siteLng.trim(),
      description: description.trim() || 'Institutional water requirement',
      sourceType,
      sourceLocation,
      deliveryStatus: 'Pending',
      sealId: '',
      batchLabId: '',
      amountInr: livePricing.totalCost,
      paymentStatus: 'Payment Pending',
      paymentMethod: '',
      transactionId: '',
      paymentExpiresAt: now + PAYMENT_TIMEOUT_MS,
      createdAt: new Date(now).toLocaleString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    setDescription('');
    onRaiseRequest(newReq);
    onOpenPaymentPage(newReq);
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    onUpdateProfile(editProfile);
    setProfileSavedMsg('Profile saved successfully.');
    setTimeout(() => setProfileSavedMsg(''), 3000);
  };

  const handleSendSupport = (e) => {
    e.preventDefault();
    nextSeqRef.current += 1;
    setSupportSentId(`SUP-TW-${nextSeqRef.current}`);
    setSupportSubject('');
    setSupportMessage('');
  };

  // Sidebar items: Notifications sits directly below My profile
  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'requests', label: 'Collection Request', icon: Droplets },
    {
      id: 'pending_payments',
      label: 'Payment Pending',
      icon: CreditCard,
      badge: paymentPendingRequests.length,
    },
    { id: 'profile', label: 'My profile', icon: User },
    {
      id: 'notifications',
      label: 'Notifications',
      icon: Bell,
      badge: unreadCount,
      onClickExtra: () => onMarkNotificationsRead(),
    },
    { id: 'help', label: 'Help', icon: HelpCircle },
  ];

  // Clean 8-column Collection Req. Table (no redundant Water Collection req. button)
  const renderCollectionTable = (rows) => (
    <div className="bg-white rounded-2xl border border-[#DCE7E8] overflow-hidden shadow-xs">
      <div className="px-5 py-4 border-b border-[#EAF1F2]">
        <h2 className="text-base font-extrabold text-[#0D2C37]">Collection Req.</h2>
        <p className="text-xs text-[#526D76]">
          {user.role === 'bulk_generator'
            ? 'Water Source Logic: Source release unlocks after Razorpay payment is Paid'
            : user.role === 'transporter'
              ? 'VTMS Fleet Dispatch: Dispatch paid & source-approved requests'
              : 'Track CR ID, Water qty, Payment status, Delivery status & Vehicle timeline'}
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs min-w-[780px]">
          <thead className="bg-[#F7FAFA] border-b border-[#DCE7E8] text-[#526D76] font-bold">
            <tr>
              <th className="px-4 py-3">Sr. No.</th>
              <th className="px-4 py-3">CR ID</th>
              <th className="px-4 py-3">Name society</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Water qty</th>
              <th className="px-4 py-3">Payment status</th>
              <th className="px-4 py-3">Delivery status</th>
              <th className="px-4 py-3 text-right">View</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EAF1F2]">
            {rows.length === 0 ? (
              <tr>
                <td colSpan={8} className="px-4 py-8 text-center text-[#6C848D]">
                  No collection requests in this view.
                </td>
              </tr>
            ) : (
              rows.map((req, idx) => {
                const isPendingPay = req.paymentStatus === 'Payment Pending';
                const remainingMs = req.paymentExpiresAt
                  ? Math.max(0, req.paymentExpiresAt - nowMs)
                  : 0;

                return (
                  <tr key={req.id} className="hover:bg-[#F9FCFC]">
                    <td className="px-4 py-3.5 font-semibold text-[#526D76]">{idx + 1}</td>
                    <td className="px-4 py-3.5 font-mono font-bold text-[#0D2C37]">{req.id}</td>
                    <td className="px-4 py-3.5 font-semibold text-[#0D2C37]">
                      <div>{req.requesterName}</div>
                      <div className="text-[11px] font-normal text-[#6C848D]">
                        {req.waterType === 'fresh' ? 'Fresh water' : 'Sewage treated'} • ₹
                        {formatINR(req.amountInr || 0)}
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-[#526D76] whitespace-nowrap">{req.createdAt}</td>
                    <td className="px-4 py-3.5 font-bold text-[#0D2C37] whitespace-nowrap">
                      {req.totalQtyLiters.toLocaleString('en-IN')} L
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex flex-col items-start gap-1">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-[11px] font-bold whitespace-nowrap ${
                            PAYMENT_BADGE[req.paymentStatus] || 'bg-slate-50 text-slate-700'
                          }`}
                        >
                          {req.paymentStatus}
                          {isPendingPay && req.paymentExpiresAt
                            ? ` (${formatRemaining(remainingMs)})`
                            : ''}
                        </span>
                        {isPendingPay && (
                          <button
                            type="button"
                            onClick={() => onOpenPaymentPage(req)}
                            className="text-[11px] font-extrabold text-[#0E87A5] hover:underline cursor-pointer"
                          >
                            Pay now →
                          </button>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex flex-col items-start gap-1">
                        <span
                          className={`inline-flex px-2.5 py-0.5 rounded-full border text-[11px] font-bold whitespace-nowrap ${
                            DELIVERY_BADGE[req.deliveryStatus] || 'bg-slate-50 text-slate-700'
                          }`}
                        >
                          {req.deliveryStatus}
                        </span>

                        {user.role === 'bulk_generator' &&
                          req.deliveryStatus === 'Pending' &&
                          req.paymentStatus === 'Paid' && (
                            <button
                              type="button"
                              onClick={() => {
                                nextSeqRef.current += 1;
                                onUpdateRequest(req.id, {
                                  deliveryStatus: 'Source Approved',
                                  batchLabId: `TW-${nextSeqRef.current}-MMR-2026`,
                                });
                              }}
                              className="text-[11px] font-bold text-[#0E87A5] hover:underline cursor-pointer"
                            >
                              Approve Source
                            </button>
                          )}

                        {user.role === 'transporter' &&
                          req.paymentStatus === 'Paid' &&
                          (req.deliveryStatus === 'Pending' ||
                            req.deliveryStatus === 'Source Approved') && (
                            <button
                              type="button"
                              onClick={() => {
                                nextSeqRef.current += 1;
                                onUpdateRequest(req.id, {
                                  deliveryStatus: 'In Transit',
                                  sealId: `SEAL-TW-${nextSeqRef.current}`,
                                });
                              }}
                              className="text-[11px] font-bold text-[#0E87A5] hover:underline cursor-pointer"
                            >
                              Seal &amp; Dispatch
                            </button>
                          )}

                        {(user.role === 'transporter' || user.role === 'society') &&
                          req.deliveryStatus === 'In Transit' && (
                            <button
                              type="button"
                              onClick={() => onUpdateRequest(req.id, { deliveryStatus: 'Delivered' })}
                              className="text-[11px] font-bold text-emerald-700 hover:underline cursor-pointer"
                            >
                              Confirm Receipt
                            </button>
                          )}
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <button
                        type="button"
                        onClick={() => setViewingOrder(req)}
                        className="inline-flex items-center gap-1 rounded-lg border border-[#CEDCDD] bg-white hover:bg-[#E8F0F1] px-2.5 py-1.5 text-[11px] font-bold text-[#0D2C37] cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5 text-[#0E87A5]" />
                        <span>View</span>
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderPaymentPendingSection = () => {
    if (paymentPendingRequests.length === 0) return null;
    return (
      <div className="bg-amber-50/70 rounded-2xl border border-amber-200 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-amber-700" />
            <h2 className="text-sm sm:text-base font-extrabold text-[#0D2C37]">
              Payment Pending ({paymentPendingRequests.length})
            </h2>
          </div>
          <span className="text-[11px] font-semibold text-amber-900">
            5-minute payment limit — unpaid requests cancel automatically at 00:00
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {paymentPendingRequests.map((req) => {
            const remainingMs = req.paymentExpiresAt
              ? Math.max(0, req.paymentExpiresAt - nowMs)
              : 0;
            return (
              <div
                key={req.id}
                className="bg-white rounded-xl border border-amber-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-extrabold text-[#0D2C37]">{req.id}</span>
                    <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900">
                      {formatRemaining(remainingMs)} left
                    </span>
                  </div>
                  <div className="text-[#526D76]">
                    {req.totalQtyLiters.toLocaleString('en-IN')} L (
                    {req.waterType === 'fresh' ? 'Fresh water' : 'Sewage treated'}) •{' '}
                    <strong className="text-[#0D2C37]">₹{formatINR(req.amountInr)}</strong>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenPaymentPage(req)}
                  className="rounded-full bg-[#EDAD1D] hover:bg-[#DF9E0F] text-[#0D2C37] text-xs font-extrabold px-4 py-2.5 shrink-0 cursor-pointer"
                >
                  Complete Payment
                </button>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const visibleNotifications =
    notifFilter === 'unread' ? notifications.filter((n) => !n.read) : notifications;

  return (
    <div className="min-h-screen bg-[#F4F8F9] text-[#0D2C37] flex flex-col lg:flex-row">
      {/* Mobile Sidebar Backdrop */}
      {mobileSidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#0D2C37]/50 lg:hidden"
          onClick={() => setMobileSidebarOpen(false)}
        />
      )}

      {/* Left Sidebar (Preview Other Roles removed; Notifications placed below My profile) */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 lg:z-20 h-screen w-68 bg-white border-r border-[#DCE7E8] flex flex-col justify-between transition-transform duration-200 ${
          mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div>
          <div className="h-16 px-5 border-b border-[#E5EEEF] flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <img
                src="/images/tw-mark.png"
                alt="Trace Water logo"
                className="h-8 w-auto object-contain shrink-0"
              />
              <div>
                <div className="text-sm font-extrabold leading-none">
                  <span className="text-[#0D2C37]">Trace</span>
                  <span className="text-[#1B98B8]">Water</span>
                </div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#0E87A5] mt-1">
                  {ROLE_LABELS[user.role]} Portal
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(false)}
              className="lg:hidden p-1.5 rounded-lg text-[#526D76] hover:bg-[#F4F8F9]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <nav className="p-3.5 space-y-1">
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              const active =
                activeTab === item.id ||
                (item.id === 'requests' && activeTab === 'new_request');
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    if (item.onClickExtra) item.onClickExtra();
                    setMobileSidebarOpen(false);
                  }}
                  className={`w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer text-left ${
                    active
                      ? 'bg-[#0D2C37] text-white'
                      : 'text-[#4C6770] hover:bg-[#E8F0F1] hover:text-[#0D2C37]'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </span>
                  {item.badge > 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-[#EDAD1D] text-[#0D2C37] text-[10px] font-extrabold">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-3.5 border-t border-[#E5EEEF]">
          <button
            type="button"
            onClick={onBackToSite}
            className="w-full flex items-center justify-center gap-2 rounded-xl border border-[#CEDCDD] py-2.5 text-xs font-bold text-[#0D2C37] hover:bg-[#F4F8F9] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Public Website</span>
          </button>
        </div>
      </aside>

      {/* Main Content Shell */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 h-16 bg-white border-b border-[#DCE7E8] px-4 sm:px-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 flex-1 min-w-0">
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(true)}
              aria-label="Open sidebar"
              className="lg:hidden p-2 rounded-lg border border-[#CEDCDD] text-[#0D2C37]"
            >
              <Menu className="w-4 h-4" />
            </button>

            <div className="relative flex-1 max-w-md min-w-0">
              <Search className="w-4 h-4 text-[#6C848D] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                placeholder="Search CR ID, society, tanker, status..."
                className="w-full rounded-full bg-[#F4F8F9] border border-[#DCE7E8] pl-9 pr-4 py-1.5 text-xs sm:text-sm text-[#0D2C37] placeholder:text-[#6C848D] focus:outline-none focus:border-[#0E87A5]"
              />
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            {/* Notification Bell -> Opens Dedicated Notifications Section */}
            <button
              type="button"
              onClick={() => {
                setActiveTab('notifications');
                setProfileMenuOpen(false);
                onMarkNotificationsRead();
              }}
              aria-label="Notifications"
              className={`relative w-9 h-9 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                activeTab === 'notifications'
                  ? 'bg-[#0D2C37] border-[#0D2C37] text-white'
                  : 'bg-[#F4F8F9] border-[#DCE7E8] text-[#0D2C37] hover:bg-[#E8F0F1]'
              }`}
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#EDAD1D] text-[#0D2C37] text-[10px] font-extrabold flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* First Name Profile Pill */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                className="inline-flex items-center gap-2 rounded-full bg-[#F4F8F9] hover:bg-[#E8F0F1] border border-[#DCE7E8] pl-2 pr-3 py-1.5 cursor-pointer"
              >
                <span className="w-6 h-6 rounded-full bg-[#0D2C37] text-white text-[11px] font-bold flex items-center justify-center">
                  {firstName.charAt(0).toUpperCase()}
                </span>
                <span className="text-xs font-bold text-[#0D2C37] max-w-[110px] truncate">
                  {firstName}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-[#526D76]" />
              </button>

              {profileMenuOpen && (
                <div className="absolute right-0 mt-2 w-44 bg-white rounded-xl border border-[#DCE7E8] shadow-xl py-1.5 z-40">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab('profile');
                      setProfileMenuOpen(false);
                    }}
                    className="w-full px-3.5 py-2 text-left text-xs font-semibold text-[#0D2C37] hover:bg-[#F4F8F9] flex items-center gap-2 cursor-pointer"
                  >
                    <User className="w-3.5 h-3.5 text-[#0E87A5]" />
                    <span>My Profile</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab('notifications');
                      setProfileMenuOpen(false);
                      onMarkNotificationsRead();
                    }}
                    className="w-full px-3.5 py-2 text-left text-xs font-semibold text-[#0D2C37] hover:bg-[#F4F8F9] flex items-center gap-2 cursor-pointer"
                  >
                    <Bell className="w-3.5 h-3.5 text-[#0E87A5]" />
                    <span>Notifications</span>
                  </button>
                  <button
                    type="button"
                    onClick={onLogout}
                    className="w-full px-3.5 py-2 text-left text-xs font-semibold text-rose-700 hover:bg-rose-50 flex items-center gap-2 cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Logout</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Main Body */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6">
          {/* Welcome Header + "New Water Collection Request" Button on Dashboard & Water Collection req. */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0D2C37]">
                Welcome, {firstName}
              </h1>
              <p className="text-xs sm:text-sm text-[#526D76] mt-0.5">
                {user.name} • {ROLE_LABELS[user.role]} Workspace ({user.lat}, {user.lng})
              </p>
            </div>

            {(activeTab === 'dashboard' || activeTab === 'requests') && (
              <button
                type="button"
                onClick={() => {
                  setReturnTab(activeTab);
                  setActiveTab('new_request');
                }}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0D2C37] hover:bg-[#143E4D] text-white text-xs font-bold px-5 py-3 transition-colors cursor-pointer shrink-0"
              >
                <Plus className="w-4 h-4" />
                <span>New Water Collection Request</span>
              </button>
            )}
          </div>

          {/* TAB 1: DASHBOARD */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white rounded-2xl border border-[#DCE7E8] p-4 sm:p-5">
                  <div className="text-xs font-semibold text-[#6C848D]">In-transit req.</div>
                  <div className="text-3xl font-extrabold text-[#0D2C37] mt-1">
                    {inTransitCount}
                  </div>
                  <div className="text-[11px] text-indigo-700 font-semibold mt-1">
                    Active sealed tankers
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-[#DCE7E8] p-4 sm:p-5">
                  <div className="text-xs font-semibold text-[#6C848D]">Pending req.</div>
                  <div className="text-3xl font-extrabold text-[#0D2C37] mt-1">
                    {pendingReqCount}
                  </div>
                  <div className="text-[11px] text-[#0E87A5] font-semibold mt-1">
                    Awaiting source / dispatch
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveTab('pending_payments')}
                  className="text-left bg-white hover:border-[#EDAD1D] rounded-2xl border border-[#DCE7E8] p-4 sm:p-5 transition-colors cursor-pointer"
                >
                  <div className="text-xs font-semibold text-[#6C848D]">Payment Pending</div>
                  <div className="text-3xl font-extrabold text-amber-700 mt-1">
                    {paymentPendingRequests.length}
                  </div>
                  <div className="text-[11px] text-amber-800 font-semibold mt-1">
                    5-min auto-cancel timer →
                  </div>
                </button>

                <div className="bg-[#0D2C37] text-white rounded-2xl p-4 sm:p-5">
                  <div className="text-xs font-semibold text-[#9AB3BC]">Delivered Count</div>
                  <div className="text-3xl font-extrabold text-[#EDAD1D] mt-1">
                    {deliveredCount}
                  </div>
                  <div className="text-[11px] text-[#A2BCC4] font-semibold mt-1">
                    Gate receipt verified
                  </div>
                </div>
              </div>

              {renderPaymentPendingSection()}
              {renderCollectionTable(filteredRequests)}
            </div>
          )}

          {/* TAB 2: WATER COLLECTION REQ. (Shows ONLY Collection Req. Table + "New Water Collection Request" button above) */}
          {activeTab === 'requests' && (
            <div className="space-y-6">
              {renderCollectionTable(filteredRequests)}
            </div>
          )}

          {/* DEDICATED PAGE: NEW WATER COLLECTION REQUEST FORM */}
          {activeTab === 'new_request' && (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl border border-[#DCE7E8] p-5 sm:p-7 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EAF1F2] pb-4">
                  <div>
                    <h2 className="text-lg font-extrabold text-[#0D2C37]">
                      New Water Collection Request
                    </h2>
                    <p className="text-xs text-[#526D76]">
                      After submitting, you will proceed directly to the Razorpay Payment Page
                      (5-minute timer).
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab(returnTab)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#CEDCDD] hover:bg-[#F4F8F9] px-4 py-2 text-xs font-bold text-[#0D2C37] cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back</span>
                  </button>
                </div>

                <form onSubmit={handleSubmitRequest} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="qty-dropdown"
                        className="block text-xs font-bold text-[#0D2C37] mb-1.5"
                      >
                        Total qty. of water * (in liter)
                      </label>
                      <select
                        id="qty-dropdown"
                        value={qtyLiters}
                        onChange={(e) => setQtyLiters(Number(e.target.value))}
                        className="w-full rounded-xl border border-[#CEDCDD] bg-white px-3.5 py-2.5 text-sm font-bold text-[#0D2C37] focus:outline-none focus:border-[#0E87A5] cursor-pointer"
                      >
                        {QTY_DROPDOWN_OPTIONS.map((opt) => (
                          <option key={opt.liters} value={opt.liters}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="water-type-dropdown"
                        className="block text-xs font-bold text-[#0D2C37] mb-1.5"
                      >
                        Type of water *
                      </label>
                      <select
                        id="water-type-dropdown"
                        value={waterType}
                        onChange={(e) => handleWaterTypeChange(e.target.value)}
                        className="w-full rounded-xl border border-[#CEDCDD] bg-white px-3.5 py-2.5 text-sm font-bold text-[#0D2C37] focus:outline-none focus:border-[#0E87A5] cursor-pointer"
                      >
                        {WATER_TYPE_CHOICES.map((wt) => (
                          <option key={wt.id} value={wt.id}>
                            {wt.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Vehicle * -> MULTI-SELECT DROPDOWN BUTTON */}
                  <div ref={vehicleMenuRef} className="relative">
                    <label className="block text-xs font-bold text-[#0D2C37] mb-1.5">
                      Vehicle * (Dropdown — select multiple VTMS tankers)
                    </label>
                    <button
                      type="button"
                      onClick={() => setVehicleDropdownOpen(!vehicleDropdownOpen)}
                      className="w-full rounded-xl border border-[#CEDCDD] bg-white px-3.5 py-2.5 text-left flex items-center justify-between gap-3 hover:border-[#0E87A5] cursor-pointer"
                    >
                      <span className="text-xs sm:text-sm font-bold text-[#0D2C37] truncate">
                        {selectedVehicles.length > 0
                          ? `${selectedVehicles.length} vehicle(s): ${selectedVehicles
                              .map((v) => v.vehicleNumber)
                              .join(', ')}`
                          : 'Select multiple VTMS vehicles...'}
                      </span>
                      <ChevronDown className="w-4 h-4 text-[#526D76] shrink-0" />
                    </button>

                    {vehicleError && (
                      <div className="text-[11px] font-semibold text-rose-600 mt-1">
                        {vehicleError}
                      </div>
                    )}

                    {vehicleDropdownOpen && (
                      <div className="absolute z-30 mt-2 w-full bg-white rounded-2xl border border-[#DCE7E8] shadow-xl p-3 space-y-2.5">
                        <div className="relative">
                          <Search className="w-3.5 h-3.5 text-[#6C848D] absolute left-3 top-1/2 -translate-y-1/2" />
                          <input
                            type="text"
                            value={vehicleSearch}
                            onChange={(e) => setVehicleSearch(e.target.value)}
                            placeholder="Search VTMS vehicle number or vendor..."
                            className="w-full rounded-lg border border-[#CEDCDD] bg-[#F7FAFA] pl-8 pr-3 py-1.5 text-xs focus:outline-none focus:border-[#0E87A5]"
                          />
                        </div>

                        <div className="max-h-52 overflow-y-auto divide-y divide-[#EAF1F2]">
                          {availableTankersForType.map((tanker) => {
                            const checked = selectedVehicleIds.includes(tanker.id);
                            return (
                              <button
                                key={tanker.id}
                                type="button"
                                onClick={() => toggleVehicleSelection(tanker.id)}
                                className="w-full py-2.5 px-2 flex items-center justify-between gap-3 text-left hover:bg-[#F7FAFA] rounded-lg cursor-pointer"
                              >
                                <div className="flex items-center gap-2.5">
                                  <span
                                    className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                                      checked
                                        ? 'bg-[#0D2C37] border-[#0D2C37] text-white'
                                        : 'border-[#CEDCDD] bg-white'
                                    }`}
                                  >
                                    {checked && <Check className="w-3 h-3" />}
                                  </span>
                                  <div>
                                    <div className="font-mono text-xs font-bold text-[#0D2C37]">
                                      {tanker.vehicleNumber}
                                    </div>
                                    <div className="text-[11px] text-[#526D76]">
                                      {tanker.vendor} &bull; {tanker.driverName} &bull; GPS:{' '}
                                      {tanker.lat}, {tanker.lng}
                                    </div>
                                  </div>
                                </div>
                                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-[#E8F0F1] text-[#0D2C37] shrink-0">
                                  {tanker.capacityLiters.toLocaleString('en-IN')} L
                                </span>
                              </button>
                            );
                          })}
                        </div>

                        <div className="pt-1 flex justify-end">
                          <button
                            type="button"
                            onClick={() => setVehicleDropdownOpen(false)}
                            className="rounded-full bg-[#0D2C37] text-white text-[11px] font-bold px-4 py-1.5 cursor-pointer"
                          >
                            Done ({selectedVehicles.length} selected)
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Site location manually * (lat - long) * */}
                  <div className="rounded-xl bg-[#F7FAFA] border border-[#DCE7E8] p-4 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <label className="text-xs font-bold text-[#0D2C37]">
                        Site location manually * (lat - long) *
                      </label>
                      <button
                        type="button"
                        onClick={handleDetectManualCoords}
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0E87A5] cursor-pointer"
                      >
                        <LocateFixed className="w-3 h-3" />
                        <span>Use Current GPS</span>
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        required
                        type="text"
                        value={siteLat}
                        onChange={(e) => setSiteLat(e.target.value)}
                        placeholder="Latitude *"
                        className="w-full rounded-xl border border-[#CEDCDD] bg-white px-3 py-2 text-xs font-mono"
                      />
                      <input
                        required
                        type="text"
                        value={siteLng}
                        onChange={(e) => setSiteLng(e.target.value)}
                        placeholder="Longitude *"
                        className="w-full rounded-xl border border-[#CEDCDD] bg-white px-3 py-2 text-xs font-mono"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#0D2C37] mb-1.5">
                      Description (Why you required water)
                    </label>
                    <textarea
                      rows={2}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="e.g. Cooling tower top-up, RMC curing, landscaping, or overhead potable tank..."
                      className="w-full rounded-xl border border-[#CEDCDD] px-3.5 py-2 text-sm focus:outline-none focus:border-[#0E87A5]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#0D2C37] mb-1.5">
                        Source type
                      </label>
                      <select
                        value={sourceType}
                        onChange={(e) => setSourceType(e.target.value)}
                        className="w-full rounded-xl border border-[#CEDCDD] bg-white px-3.5 py-2.5 text-xs font-bold"
                      >
                        {SOURCE_TYPES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#0D2C37] mb-1.5">
                        Location
                      </label>
                      <select
                        value={sourceLocation}
                        onChange={(e) => setSourceLocation(e.target.value)}
                        className="w-full rounded-xl border border-[#CEDCDD] bg-white px-3.5 py-2.5 text-xs font-bold"
                      >
                        {SOURCE_LOCATIONS.map((loc) => (
                          <option key={loc} value={loc}>
                            {loc}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="rounded-xl bg-[#0D2C37] text-white p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="space-y-0.5 text-xs">
                      <div className="text-[#9AB3BC]">
                        Rate:{' '}
                        <strong className="text-[#EDAD1D]">
                          ₹{livePricing.ratePerLiter.toFixed(2)}/L
                        </strong>{' '}
                        ({waterType === 'fresh' ? 'Fresh water' : 'Sewage treated water'}) &bull;
                        Eff. ₹{livePricing.effectivePerLiter}/L delivered
                      </div>
                      <div className="text-[#A2BCC4]">
                        Water: ₹{formatINR(livePricing.waterCost)} + Freight: ₹
                        {formatINR(livePricing.freightCost)} + GST (18%): ₹
                        {formatINR(livePricing.gstAmount)}
                      </div>
                    </div>
                    <div className="sm:text-right shrink-0">
                      <div className="text-[10px] uppercase tracking-wider text-[#9AB3BC]">
                        Proceed to Razorpay
                      </div>
                      <div className="text-xl font-extrabold text-white">
                        ₹{formatINR(livePricing.totalCost)}
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end pt-1">
                    <button
                      type="submit"
                      className="rounded-full bg-[#EDAD1D] hover:bg-[#DF9E0F] text-[#0D2C37] text-xs font-extrabold px-6 py-3 transition-colors cursor-pointer"
                    >
                      Raised Collection req. → Payment
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* TAB 3: PAYMENT PENDING */}
          {activeTab === 'pending_payments' && (
            <div className="space-y-6">
              {paymentPendingRequests.length > 0 ? (
                renderPaymentPendingSection()
              ) : (
                <div className="bg-white rounded-2xl border border-[#DCE7E8] p-8 text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                  <h2 className="text-base font-extrabold text-[#0D2C37]">No Pending Payments</h2>
                  <p className="text-xs text-[#526D76]">
                    All active collection requests have been paid or resolved.
                  </p>
                </div>
              )}
              {renderCollectionTable(
                requests.filter(
                  (r) =>
                    r.paymentStatus === 'Payment Pending' ||
                    r.paymentStatus === 'Cancelled (Timeout)'
                )
              )}
            </div>
          )}

          {/* TAB 4: FULL-SCREEN MY PROFILE */}
          {activeTab === 'profile' && (
            <div className="w-full space-y-6">
              {/* Full-Width Dark Navy Identity Banner */}
              <div className="bg-[#0D2C37] text-white rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-[#EDAD1D] text-[#0D2C37] text-2xl font-extrabold flex items-center justify-center shrink-0">
                    {firstName.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/15 text-[#35B8D4]">
                      {ROLE_LABELS[user.role]} Account
                    </span>
                    <h2 className="text-xl sm:text-2xl font-extrabold mt-1">{user.name}</h2>
                    <p className="text-xs text-[#9AB3BC] mt-0.5">
                      {user.address} &bull; GPS: {user.lat}, {user.lng}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-xs bg-white/10 rounded-xl p-4 shrink-0">
                  <div>
                    <div className="text-[#9AB3BC]">Primary Contact</div>
                    <div className="font-bold mt-0.5">{user.contactName}</div>
                  </div>
                  <div>
                    <div className="text-[#9AB3BC]">Phone</div>
                    <div className="font-mono font-bold mt-0.5">{user.contactPhone}</div>
                  </div>
                </div>
              </div>

              {/* Full-Width Edit Profile Form */}
              <form
                onSubmit={handleSaveProfile}
                className="w-full bg-white rounded-2xl border border-[#DCE7E8] p-6 sm:p-8 space-y-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EAF1F2] pb-4">
                  <div>
                    <h3 className="text-lg font-extrabold text-[#0D2C37]">
                      Organization &amp; Contact Settings
                    </h3>
                    <p className="text-xs text-[#526D76]">
                      Updated details apply automatically to new Water Collection Requests &amp;
                      Razorpay receipts
                    </p>
                  </div>
                  {profileSavedMsg && (
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                      {profileSavedMsg}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold text-[#0D2C37] mb-1.5">
                      Registered {ROLE_LABELS[user.role]} Name
                    </label>
                    <input
                      type="text"
                      value={editProfile.name}
                      onChange={(e) => setEditProfile({ ...editProfile, name: e.target.value })}
                      className="w-full rounded-xl border border-[#CEDCDD] px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#0D2C37] mb-1.5">Email</label>
                    <input
                      type="email"
                      value={editProfile.email}
                      onChange={(e) => setEditProfile({ ...editProfile, email: e.target.value })}
                      className="w-full rounded-xl border border-[#CEDCDD] px-3.5 py-2.5 text-sm"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold text-[#0D2C37] mb-1.5">
                      Full Site Address
                    </label>
                    <input
                      type="text"
                      value={editProfile.address}
                      onChange={(e) => setEditProfile({ ...editProfile, address: e.target.value })}
                      className="w-full rounded-xl border border-[#CEDCDD] px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-[#0D2C37] mb-1.5">
                        Latitude
                      </label>
                      <input
                        type="text"
                        value={editProfile.lat}
                        onChange={(e) => setEditProfile({ ...editProfile, lat: e.target.value })}
                        className="w-full rounded-xl border border-[#CEDCDD] px-3 py-2.5 text-xs font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#0D2C37] mb-1.5">
                        Longitude
                      </label>
                      <input
                        type="text"
                        value={editProfile.lng}
                        onChange={(e) => setEditProfile({ ...editProfile, lng: e.target.value })}
                        className="w-full rounded-xl border border-[#CEDCDD] px-3 py-2.5 text-xs font-mono"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#0D2C37] mb-1.5">
                      Contact Person Name
                    </label>
                    <input
                      type="text"
                      value={editProfile.contactName}
                      onChange={(e) =>
                        setEditProfile({ ...editProfile, contactName: e.target.value })
                      }
                      className="w-full rounded-xl border border-[#CEDCDD] px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#0D2C37] mb-1.5">
                      Contact Number
                    </label>
                    <input
                      type="tel"
                      value={editProfile.contactPhone}
                      onChange={(e) =>
                        setEditProfile({ ...editProfile, contactPhone: e.target.value })
                      }
                      className="w-full rounded-xl border border-[#CEDCDD] px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#0D2C37] mb-1.5">
                      Office Phone
                    </label>
                    <input
                      type="tel"
                      value={editProfile.phone || ''}
                      onChange={(e) => setEditProfile({ ...editProfile, phone: e.target.value })}
                      className="w-full rounded-xl border border-[#CEDCDD] px-3.5 py-2.5 text-sm"
                    />
                  </div>
                </div>

                <div className="flex justify-end pt-2 border-t border-[#EAF1F2]">
                  <button
                    type="submit"
                    className="rounded-full bg-[#0D2C37] hover:bg-[#143E4D] text-white text-xs font-bold px-7 py-3 cursor-pointer"
                  >
                    Save Full Profile
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* TAB 5: DEDICATED NOTIFICATIONS SECTION (Opened by Bell button or sidebar below My profile) */}
          {activeTab === 'notifications' && (
            <div className="w-full bg-white rounded-2xl border border-[#DCE7E8] p-5 sm:p-7 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EAF1F2] pb-4">
                <div>
                  <h2 className="text-lg font-extrabold text-[#0D2C37]">Notifications</h2>
                  <p className="text-xs text-[#526D76]">
                    Live alerts for Razorpay payments, 5-minute timeout cancellations, and VTMS
                    tanker dispatches
                  </p>
                </div>

                <div ref={notifMenuRef} className="relative">
                  <button
                    type="button"
                    onClick={() => setNotifDropdownOpen(!notifDropdownOpen)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0D2C37] hover:bg-[#143E4D] text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    <span>{notifFilter === 'unread' ? 'Unread' : 'All'}</span>
                    <ChevronDown className="w-3.5 h-3.5" />
                  </button>

                  {notifDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-44 bg-white rounded-xl border border-[#DCE7E8] shadow-xl py-1.5 z-40">
                      <button
                        type="button"
                        onClick={() => {
                          setNotifFilter('all');
                          setNotifDropdownOpen(false);
                        }}
                        className={`w-full px-3.5 py-2 text-left text-xs font-semibold flex items-center justify-between hover:bg-[#F4F8F9] cursor-pointer ${
                          notifFilter === 'all' ? 'text-[#0D2C37] font-extrabold' : 'text-[#526D76]'
                        }`}
                      >
                        <span>All</span>
                        {notifFilter === 'all' && <Check className="w-3.5 h-3.5 text-[#0E87A5]" />}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setNotifFilter('unread');
                          setNotifDropdownOpen(false);
                        }}
                        className={`w-full px-3.5 py-2 text-left text-xs font-semibold flex items-center justify-between hover:bg-[#F4F8F9] cursor-pointer ${
                          notifFilter === 'unread'
                            ? 'text-[#0D2C37] font-extrabold'
                            : 'text-[#526D76]'
                        }`}
                      >
                        <span>Unread</span>
                        {notifFilter === 'unread' && (
                          <Check className="w-3.5 h-3.5 text-[#0E87A5]" />
                        )}
                      </button>
                      <div className="my-1 border-t border-[#EAF1F2]" />
                      <button
                        type="button"
                        onClick={() => {
                          onMarkNotificationsRead();
                          setNotifDropdownOpen(false);
                        }}
                        className="w-full px-3.5 py-2 text-left text-xs font-bold text-[#0E87A5] hover:bg-[#F4F8F9] cursor-pointer"
                      >
                        Mark all read
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {visibleNotifications.length === 0 ? (
                <div className="py-10 text-center text-xs text-[#6C848D]">
                  No notifications in this filter.
                </div>
              ) : (
                <div className="space-y-3">
                  {visibleNotifications.map((n) => (
                    <div
                      key={n.id}
                      className={`rounded-xl border p-4 flex items-start justify-between gap-4 ${
                        n.read
                          ? 'bg-[#F7FAFA] border-[#E5EEEF]'
                          : 'bg-amber-50/60 border-amber-200'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-full bg-[#0D2C37] text-white flex items-center justify-center shrink-0">
                          <Bell className="w-4 h-4 text-[#EDAD1D]" />
                        </div>
                        <div>
                          <div className="text-xs sm:text-sm font-bold text-[#0D2C37]">{n.text}</div>
                          <div className="text-[11px] text-[#6C848D] mt-1">{n.time}</div>
                        </div>
                      </div>
                      {!n.read && (
                        <span className="px-2 py-0.5 rounded-full bg-[#EDAD1D] text-[#0D2C37] text-[10px] font-extrabold shrink-0">
                          New
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 6: HELP SECTION (FAQ, User Manual, Connect) */}
          {activeTab === 'help' && (
            <div className="w-full space-y-6">
              <div className="bg-white rounded-2xl border border-[#DCE7E8] p-5 sm:p-7 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#EAF1F2] pb-4">
                  <div className="flex items-center gap-2.5">
                    <ShieldCheck className="w-5 h-5 text-[#0E87A5]" />
                    <div>
                      <h2 className="text-lg font-extrabold text-[#0D2C37]">
                        TraceWater Help Center
                      </h2>
                      <p className="text-xs text-[#526D76]">
                        Browse FAQs, step-by-step User Manual, or Connect with our MMR dispatch
                        team
                      </p>
                    </div>
                  </div>

                  {/* Sub-tabs: FAQ | User Manual | Connect */}
                  <div className="flex flex-wrap gap-2">
                    {[
                      { id: 'faq', label: 'FAQ', icon: HelpCircle },
                      { id: 'manual', label: 'User Manual', icon: BookOpen },
                      { id: 'connect', label: 'Connect', icon: MessageSquare },
                    ].map((tab) => {
                      const Icon = tab.icon;
                      const active = helpTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setHelpTab(tab.id)}
                          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#0D2C37] text-white'
                              : 'bg-[#F4F8F9] text-[#0D2C37] hover:bg-[#E8F0F1]'
                          }`}
                        >
                          <Icon className="w-3.5 h-3.5" />
                          <span>{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* FAQ (line by line) */}
                {helpTab === 'faq' && (
                  <div className="space-y-3">
                    {HELP_FAQS.map((item, idx) => (
                      <div
                        key={item.q}
                        className="rounded-xl bg-[#F7FAFA] border border-[#DCE7E8] p-4 sm:p-5 flex items-start gap-3.5"
                      >
                        <span className="w-6 h-6 rounded-full bg-[#0D2C37] text-[#EDAD1D] text-[11px] font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <div className="space-y-1">
                          <h3 className="text-xs sm:text-sm font-extrabold text-[#0D2C37]">
                            {item.q}
                          </h3>
                          <p className="text-xs text-[#526D76] leading-relaxed">{item.a}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* User Manual (line by line) */}
                {helpTab === 'manual' && (
                  <div className="space-y-3">
                    {USER_MANUAL_STEPS.map((m) => (
                      <div
                        key={m.step}
                        className="rounded-xl bg-[#F7FAFA] border border-[#DCE7E8] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4"
                      >
                        <span className="inline-block w-fit px-3 py-1 rounded-full bg-[#0D2C37] text-[#EDAD1D] text-[11px] font-extrabold uppercase shrink-0">
                          {m.step}
                        </span>
                        <div className="space-y-1">
                          <h3 className="text-sm font-extrabold text-[#0D2C37]">{m.title}</h3>
                          <p className="text-xs text-[#526D76] leading-relaxed">{m.detail}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Connect */}
                {helpTab === 'connect' && (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    <div className="lg:col-span-5 bg-[#0D2C37] text-white rounded-2xl p-6 space-y-4">
                      <h3 className="text-base font-extrabold">24/7 MMR Operations Desk</h3>
                      <p className="text-xs text-[#A2BCC4] leading-relaxed">
                        Need urgent tanker reallocation, NABL batch reports, or multi-site SLA
                        assistance? Reach our Mumbai &amp; Thane dispatch coordinators directly.
                      </p>
                      <div className="space-y-3 text-xs pt-2">
                        <div className="flex items-center gap-2.5">
                          <Phone className="w-4 h-4 text-[#EDAD1D]" />
                          <span className="font-mono">+91 22 4890 1420</span>
                        </div>
                        <div className="flex items-center gap-2.5">
                          <Mail className="w-4 h-4 text-[#EDAD1D]" />
                          <span>supply@tracewater.in</span>
                        </div>
                        <div className="flex items-start gap-2.5">
                          <MapPin className="w-4 h-4 text-[#EDAD1D] shrink-0 mt-0.5" />
                          <span>TraceWater Operations Hub, BKC &amp; Thane West, MMR</span>
                        </div>
                      </div>
                    </div>

                    <form
                      onSubmit={handleSendSupport}
                      className="lg:col-span-7 bg-[#F7FAFA] rounded-2xl border border-[#DCE7E8] p-5 space-y-4"
                    >
                      <h3 className="text-sm font-extrabold text-[#0D2C37]">
                        Send a Message to Dispatch Support
                      </h3>
                      {supportSentId && (
                        <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 text-xs font-bold text-emerald-800">
                          Support ticket {supportSentId} logged! Our desk will call {user.contactPhone} shortly.
                        </div>
                      )}
                      <div>
                        <label className="block text-xs font-bold text-[#0D2C37] mb-1">
                          Subject / CR ID *
                        </label>
                        <input
                          required
                          type="text"
                          value={supportSubject}
                          onChange={(e) => setSupportSubject(e.target.value)}
                          placeholder="e.g. Need urgent tanker update for CR-2026-1041"
                          className="w-full rounded-xl border border-[#CEDCDD] bg-white px-3.5 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#0D2C37] mb-1">
                          Message *
                        </label>
                        <textarea
                          required
                          rows={3}
                          value={supportMessage}
                          onChange={(e) => setSupportMessage(e.target.value)}
                          placeholder="Describe your query or gate timing..."
                          className="w-full rounded-xl border border-[#CEDCDD] bg-white px-3.5 py-2 text-sm"
                        />
                      </div>
                      <button
                        type="submit"
                        className="rounded-full bg-[#0D2C37] hover:bg-[#143E4D] text-white text-xs font-bold px-6 py-2.5 cursor-pointer"
                      >
                        Connect with Support
                      </button>
                    </form>
                  </div>
                )}
              </div>
            </div>
          )}
        </main>
      </div>

      {viewingOrder && (
        <RequestDetailModal
          order={viewingOrder}
          onClose={() => setViewingOrder(null)}
          onGoToPayment={(ord) => {
            setViewingOrder(null);
            onOpenPaymentPage(ord);
          }}
        />
      )}
    </div>
  );
}
