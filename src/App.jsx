import { useEffect, useState } from 'react';
import { CtaFooter } from './components/CtaFooter';
import { EnterpriseScale } from './components/EnterpriseScale';
import { HeroSection } from './components/HeroSection';
import {
  FillingStationsModal,
  LabReportModal,
  OrderQuoteModal,
  PartnerModal,
} from './components/InteractiveModals';
import { LoginPage } from './components/LoginPage';
import { Navbar } from './components/Navbar';
import { PartnerGrid } from './components/PartnerGrid';
import { PaymentModal } from './components/PaymentModal';
import { PortalAuthModal } from './components/PortalAuthModal';
import { PortalDashboard } from './components/PortalDashboard';
import { ProvenanceSection } from './components/ProvenanceSection';
import { QualityAuthenticity } from './components/QualityAuthenticity';
import { QuotationEstimator } from './components/QuotationEstimator';
import { RazorpayPaymentPage } from './components/RazorpayPaymentPage';
import { SourcingArchitecture } from './components/SourcingArchitecture';
import { INITIAL_COLLECTION_REQUESTS } from './data/portalData';
import { COMMERCIAL_APPLICATIONS, DELIVERY_ZONES, VOLUME_OPTIONS } from './data/traceWaterData';

const STORAGE_USER_KEY = 'tracewater_portal_user';
const STORAGE_REQUESTS_KEY = 'tracewater_collection_requests_v2';
const STORAGE_NOTIFS_KEY = 'tracewater_notifications_v2';

const INITIAL_NOTIFICATIONS = [
  {
    id: 'notif-1',
    text: 'Tanker MH-04-DK-9104 sealed at Thane Kolshet STP Hub (Batch TW-408-MMR-2026).',
    time: 'Today, 09:42 AM',
    read: false,
  },
  {
    id: 'notif-2',
    text: 'CR-2026-1042 Razorpay payment verified — awaiting Water Source approval.',
    time: 'Today, 11:15 AM',
    read: false,
  },
];

function loadSaved(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function App() {
  const [standardId, setStandardId] = useState('sewage');
  const [application, setApplication] = useState(COMMERCIAL_APPLICATIONS[0]);
  const [volumeKl, setVolumeKl] = useState(VOLUME_OPTIONS[1].kl);
  const [zoneId, setZoneId] = useState(DELIVERY_ZONES[0].id);

  const [orderModalData, setOrderModalData] = useState(null);
  const [directPaymentOrder, setDirectPaymentOrder] = useState(null);
  const [partnerModalRole, setPartnerModalRole] = useState(null);
  const [stationsModalOpen, setStationsModalOpen] = useState(false);
  const [labModalOpen, setLabModalOpen] = useState(false);

  // 3-Role Portal State (Society, Transporter, Bulk Generator)
  const [portalUser, setPortalUser] = useState(() => loadSaved(STORAGE_USER_KEY, null));
  const [portalAuthRole, setPortalAuthRole] = useState(null);
  const [loginRole, setLoginRole] = useState('society');
  const [viewMode, setViewMode] = useState('landing'); // 'landing' | 'login' | 'portal' | 'payment'
  const [activePaymentOrderId, setActivePaymentOrderId] = useState(null);

  const [requests, setRequests] = useState(() =>
    loadSaved(STORAGE_REQUESTS_KEY, INITIAL_COLLECTION_REQUESTS)
  );
  const [notifications, setNotifications] = useState(() =>
    loadSaved(STORAGE_NOTIFS_KEY, INITIAL_NOTIFICATIONS)
  );

  // Persist state in localStorage
  useEffect(() => {
    try {
      if (portalUser) {
        localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(portalUser));
      } else {
        localStorage.removeItem(STORAGE_USER_KEY);
      }
    } catch {
      // Ignore storage restrictions
    }
  }, [portalUser]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_REQUESTS_KEY, JSON.stringify(requests));
    } catch {
      // Ignore storage restrictions
    }
  }, [requests]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_NOTIFS_KEY, JSON.stringify(notifications));
    } catch {
      // Ignore storage restrictions
    }
  }, [notifications]);

  // Automatic 5-minute payment expiry enforcement
  useEffect(() => {
    const timer = setInterval(() => {
      const now = Date.now();
      const expiredIds = [];

      setRequests((prev) => {
        let changed = false;
        const next = prev.map((req) => {
          if (
            req.paymentStatus === 'Payment Pending' &&
            req.paymentExpiresAt &&
            now >= req.paymentExpiresAt
          ) {
            changed = true;
            expiredIds.push(req.id);
            return {
              ...req,
              paymentStatus: 'Cancelled (Timeout)',
              deliveryStatus: 'Cancelled',
            };
          }
          return req;
        });
        return changed ? next : prev;
      });

      if (expiredIds.length > 0) {
        setNotifications((prev) => [
          ...expiredIds.map((id) => ({
            id: `notif-exp-${id}`,
            text: `${id} was automatically cancelled after the 5-minute payment limit expired.`,
            time: 'Just now',
            read: false,
          })),
          ...prev,
        ]);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleSelectVertical = (preferredStandard) => {
    if (preferredStandard) {
      setStandardId(preferredStandard);
    }
    const quoteSection = document.getElementById('quote');
    if (quoteSection) {
      quoteSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenPortal = (preferredRole = 'society') => {
    if (portalUser) {
      setViewMode('portal');
    } else {
      setLoginRole(preferredRole);
      setViewMode('login');
    }
  };

  const handleEnterPortal = (profile) => {
    setPortalUser(profile);
    setPortalAuthRole(null);
    setViewMode('portal');
  };

  const handleRaiseRequest = (newReq) => {
    setRequests((prev) => [newReq, ...prev]);
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        text: `${newReq.id} created (${newReq.totalQtyLiters.toLocaleString('en-IN')} L) — awaiting 5-min Razorpay payment.`,
        time: 'Just now',
        read: false,
      },
      ...prev,
    ]);
  };

  const handleOpenPaymentPage = (order) => {
    setActivePaymentOrderId(order.id);
    setViewMode('payment');
  };

  const handleUpdateRequest = (reqId, patch) => {
    setRequests((prev) => prev.map((r) => (r.id === reqId ? { ...r, ...patch } : r)));
    const statusLabel = patch.paymentStatus || patch.deliveryStatus || 'Updated';
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        text: `${reqId} updated: ${statusLabel}.`,
        time: 'Just now',
        read: false,
      },
      ...prev,
    ]);
  };

  const handleLogoutPortal = () => {
    setPortalUser(null);
    setViewMode('login');
  };

  if (viewMode === 'login') {
    return (
      <>
        <LoginPage
          initialRole={loginRole}
          onLoginSuccess={handleEnterPortal}
          onOpenRegistration={(selectedRole) => setPortalAuthRole(selectedRole)}
          onBack={() => setViewMode('landing')}
        />
        {portalAuthRole !== null && (
          <PortalAuthModal
            initialRole={portalAuthRole}
            onClose={() => setPortalAuthRole(null)}
            onEnterPortal={handleEnterPortal}
          />
        )}
      </>
    );
  }

  // Dedicated Payment Page (Razorpay) after submitting Water Collection Request
  if (viewMode === 'payment' && activePaymentOrderId) {
    const activeOrder = requests.find((r) => r.id === activePaymentOrderId);
    if (activeOrder) {
      return (
        <RazorpayPaymentPage
          order={activeOrder}
          onPaySuccess={handleUpdateRequest}
          onMoveToPending={() => {
            setActivePaymentOrderId(null);
            setViewMode('portal');
          }}
          onBackToDashboard={() => {
            setActivePaymentOrderId(null);
            setViewMode('portal');
          }}
        />
      );
    }
  }

  if (viewMode === 'portal' && portalUser) {
    return (
      <PortalDashboard
        user={portalUser}
        requests={requests}
        notifications={notifications}
        onRaiseRequest={handleRaiseRequest}
        onOpenPaymentPage={handleOpenPaymentPage}
        onUpdateRequest={handleUpdateRequest}
        onUpdateProfile={(updated) => setPortalUser(updated)}
        onMarkNotificationsRead={() =>
          setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
        }
        onLogout={handleLogoutPortal}
        onBackToSite={() => setViewMode('landing')}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F7FAFA] text-[#0D2C37]">
      <Navbar
        onOpenOrder={(data) => setOrderModalData(data || {})}
        onOpenPortal={handleOpenPortal}
        activePortalUser={portalUser}
      />

      <main className="flex-1">
        <HeroSection
          onOpenOrder={(data) => setOrderModalData(data || {})}
          onOpenPartner={() => handleOpenPortal('transporter')}
        />

        <SourcingArchitecture
          onSelectVertical={handleSelectVertical}
          onOpenStations={() => setStationsModalOpen(true)}
        />

        <ProvenanceSection />

        <QuotationEstimator
          standardId={standardId}
          setStandardId={setStandardId}
          application={application}
          setApplication={setApplication}
          volumeKl={volumeKl}
          setVolumeKl={setVolumeKl}
          zoneId={zoneId}
          setZoneId={setZoneId}
          onRequestQuote={(quoteSummary) => setOrderModalData(quoteSummary)}
          onPayNow={(order) => setDirectPaymentOrder(order)}
        />

        <EnterpriseScale onOpenOrder={(data) => setOrderModalData(data || {})} />

        <QualityAuthenticity onOpenLabReport={() => setLabModalOpen(true)} />

        <PartnerGrid
          onOpenPartner={(roleName) => {
            if (roleName.toLowerCase().includes('transporter')) {
              setPortalAuthRole('transporter');
            } else if (roleName.toLowerCase().includes('stp')) {
              setPortalAuthRole('bulk_generator');
            } else {
              setPartnerModalRole(roleName);
            }
          }}
        />
      </main>

      <CtaFooter
        onOpenOrder={(data) => setOrderModalData(data || {})}
        onOpenPartner={(role) => setPartnerModalRole(role)}
        onOpenStations={() => setStationsModalOpen(true)}
        onOpenLabReport={() => setLabModalOpen(true)}
      />

      {orderModalData !== null && (
        <OrderQuoteModal initialData={orderModalData} onClose={() => setOrderModalData(null)} />
      )}

      {partnerModalRole !== null && (
        <PartnerModal initialRole={partnerModalRole} onClose={() => setPartnerModalRole(null)} />
      )}

      {portalAuthRole !== null && (
        <PortalAuthModal
          initialRole={portalAuthRole}
          onClose={() => setPortalAuthRole(null)}
          onEnterPortal={handleEnterPortal}
        />
      )}

      {stationsModalOpen && (
        <FillingStationsModal
          onClose={() => setStationsModalOpen(false)}
          onOrderFromStation={(zoneName) => {
            setStationsModalOpen(false);
            setOrderModalData({ zone: zoneName });
          }}
        />
      )}

      {labModalOpen && <LabReportModal onClose={() => setLabModalOpen(false)} />}

      {directPaymentOrder && (
        <PaymentModal
          order={directPaymentOrder}
          onClose={() => setDirectPaymentOrder(null)}
          onSuccess={(receipt) => {
            setNotifications((prev) => [
              {
                id: `notif-${Date.now()}`,
                text: `Online payment ${receipt.transactionId} confirmed (${receipt.paymentMethod}).`,
                time: 'Just now',
                read: false,
              },
              ...prev,
            ]);
          }}
        />
      )}
    </div>
  );
}

export default App;
