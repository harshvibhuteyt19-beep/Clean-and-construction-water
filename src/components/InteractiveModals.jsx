import { useState } from "react";
import {
  CheckCircle2,
  Droplets,
  FileCheck2,
  Lock,
  MapPin,
  Printer,
  ShieldCheck,
  Truck,
  X,
} from "lucide-react";
import { FILLING_HUBS, LAB_CERTIFICATE } from "../data/traceWaterData";

function ModalShell({
  title,
  subtitle,
  onClose,
  maxWidth = "max-w-xl",
  children,
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#042336]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
    >
      <div
        className={`w-full ${maxWidth} bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col`}
      >
        <div className="px-6 py-4 bg-[#F8FAFC] border-b border-slate-200 flex items-start justify-between gap-4">
          <div>
            <h3 className="text-lg font-extrabold text-[#042336]">{title}</h3>
            {subtitle && (
              <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="p-1.5 rounded-lg text-slate-500 hover:text-[#042336] hover:bg-slate-200/70 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}

export function OrderQuoteModal({ initialData, onClose }) {
  const [submittedRef, setSubmittedRef] = useState(null);
  const [company, setCompany] = useState("");
  const [contactName, setContactName] = useState("");
  const [phone, setPhone] = useState("");
  const [siteLocation, setSiteLocation] = useState(
    initialData?.zone || "Thane / Ghodbunder Road",
  );
  const [notes, setNotes] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const refId = `TW-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(refId);
  };

  return (
    <ModalShell
      title={
        initialData?.isEnterprise
          ? "Enterprise Multi-Site Water Consultation"
          : "Request Institutional Dispatch / SLA Quote"
      }
      subtitle="Verified water sourcing across Mumbai, Thane & Navi Mumbai"
      onClose={onClose}
    >
      {submittedRef ? (
        <div className="text-center py-6 space-y-4">
          <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h4 className="text-xl font-extrabold text-[#042336]">
            Dispatch Request Logged
          </h4>
          <p className="text-sm text-slate-600 max-w-md mx-auto">
            Our MMR Logistics Desk has received your request for{" "}
            <span className="font-semibold text-[#042336]">
              {company || "your site"}
            </span>
            . An SLA-backed proposal &amp; tanker allocation will arrive within
            15 minutes.
          </p>
          <div className="inline-block px-4 py-2 rounded-xl bg-[#EEF6FA] border border-[#D4E8F5] font-mono text-sm font-bold text-[#0B6E7D]">
            Reference ID: {submittedRef}
          </div>
          <div className="pt-4">
            <button
              type="button"
              onClick={onClose}
              className="bg-[#042336] hover:bg-[#0B6E7D] text-white font-bold text-xs px-6 py-3 rounded-xl cursor-pointer"
            >
              Return to Trace Water
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {initialData?.totalCost && (
            <div className="rounded-xl bg-[#F2F7FA] border border-[#D9E8F0] p-3.5 text-xs space-y-1">
              <div className="font-bold text-[#042336] flex items-center justify-between">
                <span>Selected Configuration</span>
                <span className="font-mono text-[#0B6E7D]">
                  Est. ₹{initialData.totalCost}/trip
                </span>
              </div>
              <div className="text-slate-600">
                {initialData.standard} • {initialData.volume} •{" "}
                {initialData.application}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-bold text-[#042336] mb-1">
                Organization / Site Name *
              </label>
              <input
                required
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="e.g. Apex Infra RMC Site 4"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0B6E7D]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#042336] mb-1">
                Procurement Contact *
              </label>
              <input
                required
                type="text"
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                placeholder="Full name"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0B6E7D]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-bold text-[#042336] mb-1">
                Mobile / Dispatch Number *
              </label>
              <input
                required
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98XXX XXXXX"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0B6E7D]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#042336] mb-1">
                MMR Site Location *
              </label>
              <input
                required
                type="text"
                value={siteLocation}
                onChange={(e) => setSiteLocation(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0B6E7D]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#042336] mb-1">
              Delivery Schedule &amp; Tanker Access Notes
            </label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Mention daily KL requirement, shift timings, gate clearance, or GST billing email..."
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0B6E7D]"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-[#0B6E7D] hover:bg-[#085763] text-white font-bold text-xs px-6 py-3 rounded-xl shadow-md cursor-pointer"
            >
              Submit Dispatch Request
            </button>
          </div>
        </form>
      )}
    </ModalShell>
  );
}

export function PartnerModal({ initialRole, onClose }) {
  const [role, setRole] = useState(initialRole || "STP & Plant Operators");
  const [orgName, setOrgName] = useState("");
  const [capacity, setCapacity] = useState("");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <ModalShell
      title="Join the Trace Water Logistics Grid"
      subtitle="Onboard your treatment plant, tanker fleet, or filling station depot"
      onClose={onClose}
    >
      {submitted ? (
        <div className="text-center py-6 space-y-4">
          <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <h4 className="text-xl font-extrabold text-[#042336]">
            Partner Application Received
          </h4>
          <p className="text-sm text-slate-600 max-w-md mx-auto">
            Our Supply Audit team will schedule a digital telemetry &amp; NABL
            compliance onboarding call for{" "}
            <span className="font-semibold text-[#042336]">{orgName}</span> (
            {role}).
          </p>
          <button
            type="button"
            onClick={onClose}
            className="bg-[#042336] text-white font-bold text-xs px-6 py-3 rounded-xl cursor-pointer"
          >
            Done
          </button>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
          }}
          className="space-y-4"
        >
          <div>
            <label className="block text-xs font-bold text-[#042336] mb-1.5">
              Partner Vertical
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {[
                "STP & Plant Operators",
                "Tanker Fleet Transporters",
                "Filling Station Depots",
              ].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setRole(item)}
                  className={`px-3 py-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                    role === item
                      ? "bg-[#042336] text-white border-[#042336]"
                      : "bg-slate-50 text-slate-600 border-slate-200 hover:border-[#0B6E7D]"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-bold text-[#042336] mb-1">
                Entity / Fleet Name *
              </label>
              <input
                required
                type="text"
                value={orgName}
                onChange={(e) => setOrgName(e.target.value)}
                placeholder="Company or Plant Name"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0B6E7D]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#042336] mb-1">
                Daily Capacity / Fleet Size *
              </label>
              <input
                required
                type="text"
                value={capacity}
                onChange={(e) => setCapacity(e.target.value)}
                placeholder="e.g. 150 KL/day or 6 Tankers"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0B6E7D]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#042336] mb-1">
              Primary Contact Phone *
            </label>
            <input
              required
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98XXX XXXXX"
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0B6E7D]"
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-[#0B6E7D] hover:bg-[#085763] text-white font-bold text-xs px-6 py-3 rounded-xl cursor-pointer"
            >
              Apply for Grid Onboarding
            </button>
          </div>
        </form>
      )}
    </ModalShell>
  );
}

export function FillingStationsModal({ onClose, onOrderFromStation }) {
  const [query, setQuery] = useState("");
  const filtered = FILLING_HUBS.filter(
    (h) =>
      h.name.toLowerCase().includes(query.toLowerCase()) ||
      h.zone.toLowerCase().includes(query.toLowerCase()) ||
      h.grade.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <ModalShell
      title="Authorized MMR Filling Stations & Hydrant Hubs"
      subtitle="Live automated flow-meter dispatch hubs across Mumbai, Thane & Navi Mumbai"
      onClose={onClose}
      maxWidth="max-w-2xl"
    >
      <div className="space-y-4">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter hubs by zone (Thane, Turbhe, Andheri, Panvel) or grade..."
          className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:border-[#0B6E7D]"
        />

        <div className="space-y-3">
          {filtered.map((hub) => (
            <div
              key={hub.code}
              className="rounded-xl border border-slate-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-[#0B6E7D]/50 transition-colors"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-[#EEF6FA] text-[#0B6E7D]">
                    {hub.code}
                  </span>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      hub.status === "Operational"
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-amber-50 text-amber-700"
                    }`}
                  >
                    {hub.status}
                  </span>
                </div>
                <h4 className="text-sm font-extrabold text-[#042336]">
                  {hub.name}
                </h4>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#0B6E7D]" /> {hub.zone}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Droplets className="w-3.5 h-3.5 text-[#0B6E7D]" />{" "}
                    {hub.grade}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Truck className="w-3.5 h-3.5 text-[#0B6E7D]" />{" "}
                    {hub.turnaround}
                  </span>
                </div>
              </div>

              <div className="sm:text-right shrink-0 space-y-2">
                <div className="font-mono text-xs font-bold text-[#042336]">
                  {hub.capacity}
                </div>
                <button
                  type="button"
                  onClick={() => onOrderFromStation(hub.zone)}
                  className="bg-[#042336] hover:bg-[#0B6E7D] text-white text-xs font-bold px-3.5 py-2 rounded-lg transition-colors cursor-pointer"
                >
                  Dispatch from Hub
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </ModalShell>
  );
}

export function LabReportModal({ onClose }) {
  return (
    <ModalShell
      title="Sample NABL Batch Quality Certificate"
      subtitle="Cryptographically hashed daily laboratory clearance report"
      onClose={onClose}
    >
      <div className="space-y-4">
        <div className="bg-[#0D2C37] rounded-xl p-5 text-white space-y-3">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-[#38BDF8]">
                {LAB_CERTIFICATE.standard}
              </div>
              <div className="font-mono text-sm font-bold mt-0.5">
                {LAB_CERTIFICATE.sampleId}
              </div>
            </div>
            <span className="px-2.5 py-1 rounded bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 font-mono text-[11px] font-bold">
              CLEARED FOR DISPATCH
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <div className="text-slate-400">Source Plant</div>
              <div className="font-semibold text-white mt-0.5">
                {LAB_CERTIFICATE.sourcePlant}
              </div>
            </div>
            <div>
              <div className="text-slate-400">Timestamp</div>
              <div className="font-mono font-semibold text-white mt-0.5">
                {LAB_CERTIFICATE.batchDate}
              </div>
            </div>
          </div>
        </div>

        <div className="border border-slate-200 rounded-xl overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500">
              <tr>
                <th className="px-4 py-2.5 font-bold">Parameter</th>
                <th className="px-4 py-2.5 font-bold">Observed</th>
                <th className="px-4 py-2.5 font-bold">Permissible Limit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {LAB_CERTIFICATE.metrics.map((m) => (
                <tr key={m.label}>
                  <td className="px-4 py-2.5 font-medium text-[#042336]">
                    {m.label}
                  </td>
                  <td className="px-4 py-2.5 font-mono font-bold text-[#0B6E7D]">
                    {m.value}
                  </td>
                  <td className="px-4 py-2.5 text-slate-500">{m.limit}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between pt-2">
          <div className="inline-flex items-center gap-1.5 text-xs text-slate-500">
            <FileCheck2 className="w-4 h-4 text-[#0B6E7D]" />
            <span>Attached automatically to every GST POD</span>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 bg-[#EEF6FA] hover:bg-[#0B6E7D] text-[#042336] hover:text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-colors cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Sample Report</span>
          </button>
        </div>
      </div>
    </ModalShell>
  );
}

export function PartnerLoginModal({ onClose }) {
  const [portalType, setPortalType] = useState("Enterprise Buyer");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  return (
    <ModalShell
      title="Trace Water Digital Portal"
      subtitle="Access live fleet GPS, OTP POD logs, and monthly NABL audit ledgers"
      onClose={onClose}
      maxWidth="max-w-md"
    >
      {message ? (
        <div className="py-5 text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-[#EEF6FA] text-[#0B6E7D] flex items-center justify-center mx-auto">
            <Lock className="w-6 h-6" />
          </div>
          <p className="text-sm text-slate-700 font-medium">{message}</p>
          <button
            type="button"
            onClick={onClose}
            className="bg-[#042336] text-white text-xs font-bold px-5 py-2.5 rounded-xl cursor-pointer"
          >
            Close
          </button>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setMessage(
              `Magic login link sent to ${email} for the ${portalType} console. Check your institutional inbox.`,
            );
          }}
          className="space-y-4"
        >
          <div className="grid grid-cols-3 gap-2">
            {["Enterprise Buyer", "Fleet Partner", "STP Operator"].map(
              (role) => (
                <button
                  key={role}
                  type="button"
                  onClick={() => setPortalType(role)}
                  className={`py-2 px-2 rounded-lg text-[11px] font-bold border transition-all cursor-pointer ${
                    portalType === role
                      ? "bg-[#042336] text-white border-[#042336]"
                      : "bg-slate-50 text-slate-600 border-slate-200"
                  }`}
                >
                  {role}
                </button>
              ),
            )}
          </div>

          <div>
            <label className="block text-xs font-bold text-[#042336] mb-1">
              Work Email or Registered Mobile *
            </label>
            <input
              required
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="procurement@company.in"
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0B6E7D]"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#0B6E7D] hover:bg-[#085763] text-white font-bold text-xs py-3 rounded-xl cursor-pointer"
          >
            Continue to {portalType} Console
          </button>
        </form>
      )}
    </ModalShell>
  );
}
