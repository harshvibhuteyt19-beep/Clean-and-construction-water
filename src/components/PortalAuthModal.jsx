import { useState } from 'react';
import { Building2, Factory, LocateFixed, Truck, X } from 'lucide-react';
import { DEFAULT_ACCOUNTS } from '../data/portalData';

const ROLE_OPTIONS = [
  {
    id: 'society',
    title: 'Society',
    subtitle: 'Housing societies & residential complexes',
    icon: Building2,
  },
  {
    id: 'transporter',
    title: 'Transporter',
    subtitle: 'VTMS tanker fleet operators',
    icon: Truck,
  },
  {
    id: 'bulk_generator',
    title: 'Bulk generator',
    subtitle: 'Builders, STP plants & institutes',
    icon: Factory,
  },
];

export function PortalAuthModal({ initialRole = 'society', onClose, onEnterPortal }) {
  const [role, setRole] = useState(initialRole);
  const [mode, setMode] = useState('register'); // 'register' | 'demo'

  // Shared & Role-specific form fields matching Page 1 sketch
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [lat, setLat] = useState('19.2183');
  const [lng, setLng] = useState('72.9781');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');

  // Transporter extra fields
  const [vtmsVendor, setVtmsVendor] = useState('WheelsEye VTMS');
  const [fleetCount, setFleetCount] = useState('5 Segregated Tankers');

  // Bulk generator extra fields
  const [category, setCategory] = useState('Builder / Construction Site');
  const [dailyCapacityLiters, setDailyCapacityLiters] = useState('100000');
  const [mpcbConsentId, setMpcbConsentId] = useState('');

  const [geoStatus, setGeoStatus] = useState('');

  const handleDetectLocation = () => {
    if (!navigator.geolocation) {
      setGeoStatus('Geolocation not supported in this browser; enter lat-long manually.');
      return;
    }
    setGeoStatus('Detecting GPS coordinates...');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLat(pos.coords.latitude.toFixed(4));
        setLng(pos.coords.longitude.toFixed(4));
        setGeoStatus('GPS coordinates captured.');
      },
      () => {
        setGeoStatus('Location access declined; enter lat-long manually.');
      },
      { timeout: 6000 }
    );
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    const profile = {
      role,
      name: name.trim(),
      address: address.trim(),
      lat: lat.trim(),
      lng: lng.trim(),
      email: email.trim(),
      phone: phone.trim(),
      contactName: contactName.trim(),
      contactPhone: contactPhone.trim() || phone.trim(),
      ...(role === 'transporter' ? { vtmsVendor, fleetCount } : {}),
      ...(role === 'bulk_generator'
        ? { category, dailyCapacityLiters, mpcbConsentId: mpcbConsentId.trim() || 'MPCB-PENDING' }
        : {}),
    };
    onEnterPortal(profile);
  };

  const nameLabel =
    role === 'society'
      ? '1) Society name *'
      : role === 'transporter'
        ? '1) Transporter / Fleet name *'
        : '1) Builder / Institute / Plant name *';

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
            <h3 className="text-lg font-extrabold text-[#0D2C37]">
              Trace Water Role Portal &amp; Registration
            </h3>
            <p className="text-xs text-[#526D76] mt-0.5">
              Water types: Fresh water &amp; Sewage treated water • Choose your role
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close portal dialog"
            className="p-1.5 rounded-lg text-[#526D76] hover:text-[#0D2C37] hover:bg-[#E8F0F1] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 overflow-y-auto space-y-5">
          {/* Role Selector */}
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#6C848D] mb-2">
              Select Role
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {ROLE_OPTIONS.map((opt) => {
                const Icon = opt.icon;
                const active = role === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setRole(opt.id)}
                    className={`text-left rounded-xl p-3 border transition-all cursor-pointer ${
                      active
                        ? 'bg-[#0D2C37] text-white border-[#0D2C37]'
                        : 'bg-[#F7FAFA] text-[#0D2C37] border-[#DCE7E8] hover:border-[#0E87A5]'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <Icon className={`w-4 h-4 ${active ? 'text-[#EDAD1D]' : 'text-[#0E87A5]'}`} />
                      <span className="text-sm font-extrabold">{opt.title}</span>
                    </div>
                    <div className={`text-[11px] mt-1 ${active ? 'text-[#A2BCC4]' : 'text-[#526D76]'}`}>
                      {opt.subtitle}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mode Tabs */}
          <div className="flex items-center gap-2 border-b border-[#E5EEEF] pb-3">
            <button
              type="button"
              onClick={() => setMode('register')}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                mode === 'register'
                  ? 'bg-[#E8F0F1] text-[#0D2C37]'
                  : 'text-[#6C848D] hover:text-[#0D2C37]'
              }`}
            >
              Registration Form
            </button>
            <button
              type="button"
              onClick={() => setMode('demo')}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                mode === 'demo'
                  ? 'bg-[#E8F0F1] text-[#0D2C37]'
                  : 'text-[#6C848D] hover:text-[#0D2C37]'
              }`}
            >
              Quick Demo Login
            </button>
          </div>

          {mode === 'demo' ? (
            <div className="rounded-2xl bg-[#F7FAFA] border border-[#DCE7E8] p-5 space-y-4">
              <div>
                <h4 className="text-sm font-extrabold text-[#0D2C37]">
                  Sign in instantly as {DEFAULT_ACCOUNTS[role].name}
                </h4>
                <p className="text-xs text-[#526D76] mt-1">
                  Explore the full {ROLE_OPTIONS.find((r) => r.id === role)?.title} dashboard, live
                  requests, VTMS tanker selector, and cross-role updates.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-white rounded-xl border border-[#E5EEEF] p-3.5">
                <div>
                  <span className="text-[#6C848D]">Contact:</span>{' '}
                  <span className="font-bold text-[#0D2C37]">{DEFAULT_ACCOUNTS[role].contactName}</span>
                </div>
                <div>
                  <span className="text-[#6C848D]">Coordinates:</span>{' '}
                  <span className="font-mono font-semibold text-[#0D2C37]">
                    {DEFAULT_ACCOUNTS[role].lat}, {DEFAULT_ACCOUNTS[role].lng}
                  </span>
                </div>
                <div className="sm:col-span-2">
                  <span className="text-[#6C848D]">Address:</span>{' '}
                  <span className="font-medium text-[#0D2C37]">{DEFAULT_ACCOUNTS[role].address}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onEnterPortal(DEFAULT_ACCOUNTS[role])}
                className="w-full rounded-full bg-[#0D2C37] hover:bg-[#143E4D] text-white text-xs font-bold py-3 transition-colors cursor-pointer"
              >
                Enter {ROLE_OPTIONS.find((r) => r.id === role)?.title} Dashboard
              </button>
            </div>
          ) : (
            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              {/* 1) Entity Name */}
              <div>
                <label className="block text-xs font-bold text-[#0D2C37] mb-1">{nameLabel}</label>
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={
                    role === 'society'
                      ? 'e.g. Emerald Bay Co-op Housing Society'
                      : role === 'transporter'
                        ? 'e.g. Metro Tanker Logistics Pvt Ltd'
                        : 'e.g. Horizon Infra Tower B / STP'
                  }
                  className="w-full rounded-xl border border-[#CEDCDD] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0E87A5]"
                />
              </div>

              {/* 2) Address + Lat-Long + Email + Phone */}
              <div className="rounded-xl bg-[#F7FAFA] border border-[#E5EEEF] p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#0D2C37]">
                    2) Address, Location (Lat-Long), Email &amp; Phone
                  </span>
                  <button
                    type="button"
                    onClick={handleDetectLocation}
                    className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#0E87A5] hover:text-[#0D2C37] cursor-pointer"
                  >
                    <LocateFixed className="w-3.5 h-3.5" />
                    <span>Detect GPS Lat-Long</span>
                  </button>
                </div>

                {geoStatus && <div className="text-[11px] text-[#0E87A5]">{geoStatus}</div>}

                <div>
                  <input
                    required
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Full street address, locality, Mumbai / Thane *"
                    className="w-full rounded-xl border border-[#CEDCDD] bg-white px-3.5 py-2 text-sm focus:outline-none focus:border-[#0E87A5]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-[#526D76] mb-1">
                      Latitude *
                    </label>
                    <input
                      required
                      type="text"
                      value={lat}
                      onChange={(e) => setLat(e.target.value)}
                      placeholder="19.2183"
                      className="w-full rounded-xl border border-[#CEDCDD] bg-white px-3 py-2 text-xs font-mono focus:outline-none focus:border-[#0E87A5]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-[#526D76] mb-1">
                      Longitude *
                    </label>
                    <input
                      required
                      type="text"
                      value={lng}
                      onChange={(e) => setLng(e.target.value)}
                      placeholder="72.9781"
                      className="w-full rounded-xl border border-[#CEDCDD] bg-white px-3 py-2 text-xs font-mono focus:outline-none focus:border-[#0E87A5]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-[#526D76] mb-1">
                      Email *
                    </label>
                    <input
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="office@organization.in"
                      className="w-full rounded-xl border border-[#CEDCDD] bg-white px-3 py-2 text-xs focus:outline-none focus:border-[#0E87A5]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-[#526D76] mb-1">
                      Office Phone *
                    </label>
                    <input
                      required
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full rounded-xl border border-[#CEDCDD] bg-white px-3 py-2 text-xs focus:outline-none focus:border-[#0E87A5]"
                    />
                  </div>
                </div>
              </div>

              {/* Role-specific fields for Transporter or Bulk Generator */}
              {role === 'transporter' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-xl bg-[#E8F0F1]/60 border border-[#CEDCDD] p-3.5">
                  <div>
                    <label className="block text-[11px] font-bold text-[#0D2C37] mb-1">
                      VTMS GPS Vendor *
                    </label>
                    <select
                      value={vtmsVendor}
                      onChange={(e) => setVtmsVendor(e.target.value)}
                      className="w-full rounded-xl border border-[#CEDCDD] bg-white px-3 py-2 text-xs font-semibold focus:outline-none"
                    >
                      <option>WheelsEye VTMS</option>
                      <option>LocoNav VTMS</option>
                      <option>FleetTrack VTMS</option>
                      <option>Custom API VTMS</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#0D2C37] mb-1">
                      Registered Tanker Fleet *
                    </label>
                    <input
                      required
                      type="text"
                      value={fleetCount}
                      onChange={(e) => setFleetCount(e.target.value)}
                      placeholder="e.g. 8 Segregated Tankers"
                      className="w-full rounded-xl border border-[#CEDCDD] bg-white px-3 py-2 text-xs focus:outline-none"
                    />
                  </div>
                </div>
              )}

              {role === 'bulk_generator' && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 rounded-xl bg-[#E8F0F1]/60 border border-[#CEDCDD] p-3.5">
                  <div>
                    <label className="block text-[11px] font-bold text-[#0D2C37] mb-1">
                      Entity Category
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full rounded-xl border border-[#CEDCDD] bg-white px-3 py-2 text-xs font-semibold focus:outline-none"
                    >
                      <option>Builder / Construction Site</option>
                      <option>Tertiary STP Plant</option>
                      <option>Institute / Hospital / Mall</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#0D2C37] mb-1">
                      Daily Volume (Liters)
                    </label>
                    <input
                      type="number"
                      min="5000"
                      step="1000"
                      value={dailyCapacityLiters}
                      onChange={(e) => setDailyCapacityLiters(e.target.value)}
                      className="w-full rounded-xl border border-[#CEDCDD] bg-white px-3 py-2 text-xs focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#0D2C37] mb-1">
                      MPCB / RERA ID
                    </label>
                    <input
                      type="text"
                      value={mpcbConsentId}
                      onChange={(e) => setMpcbConsentId(e.target.value)}
                      placeholder="Optional"
                      className="w-full rounded-xl border border-[#CEDCDD] bg-white px-3 py-2 text-xs focus:outline-none"
                    />
                  </div>
                </div>
              )}

              {/* 3) Contact person details */}
              <div className="rounded-xl bg-[#F7FAFA] border border-[#E5EEEF] p-4 space-y-3">
                <span className="block text-xs font-bold text-[#0D2C37]">
                  3) Contact person details
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-[#526D76] mb-1">
                      1) Name *
                    </label>
                    <input
                      required
                      type="text"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Authorized person name"
                      className="w-full rounded-xl border border-[#CEDCDD] bg-white px-3 py-2 text-xs focus:outline-none focus:border-[#0E87A5]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-[#526D76] mb-1">
                      2) Contact number *
                    </label>
                    <input
                      required
                      type="tel"
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full rounded-xl border border-[#CEDCDD] bg-white px-3 py-2 text-xs focus:outline-none focus:border-[#0E87A5]"
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setMode('demo')}
                  className="text-xs font-bold text-[#0E87A5] hover:text-[#0D2C37] cursor-pointer"
                >
                  Or try Demo Account →
                </button>
                <button
                  type="submit"
                  className="rounded-full bg-[#0D2C37] hover:bg-[#143E4D] text-white text-xs font-bold px-6 py-3 transition-colors cursor-pointer"
                >
                  Complete Registration &amp; Open Dashboard
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
