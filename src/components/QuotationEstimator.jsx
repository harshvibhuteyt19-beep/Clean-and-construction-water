import {
  COMMERCIAL_APPLICATIONS,
  DELIVERY_ZONES,
  VOLUME_OPTIONS,
  WATER_STANDARDS,
  calculateTankerPricing,
} from '../data/traceWaterData';

export function QuotationEstimator({
  standardId,
  setStandardId,
  application,
  setApplication,
  volumeKl,
  setVolumeKl,
  zoneId,
  setZoneId,
  onRequestQuote,
  onPayNow,
}) {
  const activeStandard =
    WATER_STANDARDS.find((s) => s.id === standardId) || WATER_STANDARDS[0];
  const activeVolume =
    VOLUME_OPTIONS.find((v) => v.kl === volumeKl) || VOLUME_OPTIONS[1];
  const activeZone =
    DELIVERY_ZONES.find((z) => z.id === zoneId) || DELIVERY_ZONES[0];

  const qtyLiters = activeVolume.kl * 1000;
  const pricing = calculateTankerPricing({
    waterType: activeStandard.id,
    qtyLiters,
    zoneSurcharge: activeZone.surcharge,
  });

  const formatINR = (num) => new Intl.NumberFormat('en-IN').format(num);

  return (
    <section id="quote" className="bg-[#E8F0F1] py-12 sm:py-22 overflow-x-clip">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        {/* Header */}
        <div className="max-w-xl mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0D2C37] leading-[1.14] tracking-tight">
            Get an institutional quote in a minute.
          </h2>
          <p className="text-sm sm:text-[15px] text-[#526D76] mt-3 leading-relaxed">
            Choose what you need. Real Mumbai &amp; Thane rates: ₹0.02/L for Sewage treated water
            and ₹0.20/L for Fresh potable water (plus tanker freight &amp; GST).
          </p>
        </div>

        {/* Two-Column Estimator Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-7 items-start">
          {/* Left White Selector Card */}
          <div className="lg:col-span-6 min-w-0 bg-white rounded-2xl border border-[#DCE7E8] px-4 sm:px-6 py-2 sm:py-3 shadow-[0_6px_24px_rgba(13,44,55,0.04)] divide-y divide-[#EAF1F2]">
            {/* Row 1: Water type */}
            <div className="py-3.5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-3 min-w-0">
              <label htmlFor="water-type-select" className="text-xs font-medium text-[#6C848D] shrink-0">
                Water type
              </label>
              <select
                id="water-type-select"
                value={standardId}
                onChange={(e) => setStandardId(e.target.value)}
                className="w-full sm:w-auto max-w-full min-w-0 truncate bg-[#F4F8F9] sm:bg-transparent border border-[#DCE7E8] sm:border-0 rounded-xl sm:rounded-none px-3 py-2 sm:px-0 sm:py-0 text-[13px] sm:text-[13.5px] font-bold text-[#0D2C37] sm:text-right focus:outline-none focus:border-[#0E87A5] cursor-pointer"
              >
                {WATER_STANDARDS.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name} (₹{item.ratePerLiter.toFixed(2)}/L)
                  </option>
                ))}
              </select>
            </div>

            {/* Row 2: Use */}
            <div className="py-3.5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-3 min-w-0">
              <label htmlFor="use-select" className="text-xs font-medium text-[#6C848D] shrink-0">
                Use
              </label>
              <select
                id="use-select"
                value={application}
                onChange={(e) => setApplication(e.target.value)}
                className="w-full sm:w-auto max-w-full min-w-0 truncate bg-[#F4F8F9] sm:bg-transparent border border-[#DCE7E8] sm:border-0 rounded-xl sm:rounded-none px-3 py-2 sm:px-0 sm:py-0 text-[13px] sm:text-[13.5px] font-bold text-[#0D2C37] sm:text-right focus:outline-none focus:border-[#0E87A5] cursor-pointer"
              >
                {COMMERCIAL_APPLICATIONS.map((app) => (
                  <option key={app} value={app}>
                    {app}
                  </option>
                ))}
              </select>
            </div>

            {/* Row 3: Volume per drop */}
            <div className="py-3.5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-3 min-w-0">
              <label htmlFor="volume-select" className="text-xs font-medium text-[#6C848D] shrink-0">
                Volume per drop
              </label>
              <select
                id="volume-select"
                value={volumeKl}
                onChange={(e) => setVolumeKl(Number(e.target.value))}
                className="w-full sm:w-auto max-w-full min-w-0 truncate bg-[#F4F8F9] sm:bg-transparent border border-[#DCE7E8] sm:border-0 rounded-xl sm:rounded-none px-3 py-2 sm:px-0 sm:py-0 text-[13px] sm:text-[13.5px] font-bold text-[#0D2C37] sm:text-right focus:outline-none focus:border-[#0E87A5] cursor-pointer"
              >
                {VOLUME_OPTIONS.map((opt) => (
                  <option key={opt.kl} value={opt.kl}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Row 4: Delivery zone */}
            <div className="py-3.5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-3 min-w-0">
              <label htmlFor="zone-select" className="text-xs font-medium text-[#6C848D] shrink-0">
                Delivery zone
              </label>
              <select
                id="zone-select"
                value={zoneId}
                onChange={(e) => setZoneId(e.target.value)}
                className="w-full sm:w-auto max-w-full min-w-0 truncate bg-[#F4F8F9] sm:bg-transparent border border-[#DCE7E8] sm:border-0 rounded-xl sm:rounded-none px-3 py-2 sm:px-0 sm:py-0 text-[13px] sm:text-[13.5px] font-bold text-[#0D2C37] sm:text-right focus:outline-none focus:border-[#0E87A5] cursor-pointer"
              >
                {DELIVERY_ZONES.map((zone) => (
                  <option key={zone.id} value={zone.id}>
                    {zone.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Right Dark Navy Pricing Summary Card */}
          <div className="lg:col-span-6 min-w-0 bg-[#0D2C37] text-white rounded-2xl p-5 sm:p-8 shadow-[0_20px_48px_rgba(13,44,55,0.16)]">
            <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#8FAAB3]">
              <span>Indicative total per trip</span>
              <span className="font-mono text-[#EDAD1D] font-bold">
                Eff. ₹{pricing.effectivePerLiter}/L delivered
              </span>
            </div>

            <div className="text-3xl sm:text-[42px] font-extrabold tracking-tight mt-1.5 pb-5 sm:pb-6 border-b border-white/15">
              ₹{formatINR(pricing.totalCost)}
            </div>

            <div className="divide-y divide-white/10 text-xs sm:text-[13px]">
              <div className="py-3 sm:py-3.5 flex items-center justify-between gap-4">
                <span className="text-[#9AB3BC]">
                  Water cost ({qtyLiters.toLocaleString('en-IN')} L @ ₹
                  {pricing.ratePerLiter.toFixed(2)}/L)
                </span>
                <span className="font-semibold text-white">₹{formatINR(pricing.waterCost)}</span>
              </div>
              <div className="py-3 sm:py-3.5 flex items-center justify-between gap-4">
                <span className="text-[#9AB3BC]">Dedicated tanker freight</span>
                <span className="font-semibold text-white">₹{formatINR(pricing.freightCost)}</span>
              </div>
              <div className="py-3 sm:py-3.5 flex items-center justify-between gap-4">
                <span className="text-[#9AB3BC]">GST (18%)</span>
                <span className="font-semibold text-white">₹{formatINR(pricing.gstAmount)}</span>
              </div>
            </div>

            <div className="pt-5 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  onPayNow({
                    waterType: activeStandard.id,
                    totalQtyLiters: qtyLiters,
                    requesterName: application,
                  })
                }
                className="w-full sm:w-auto text-center rounded-full bg-[#EDAD1D] hover:bg-[#DF9E0F] text-[#0D2C37] font-bold text-xs sm:text-[13px] px-6 py-3 transition-colors cursor-pointer"
              >
                Pay &amp; Book Now
              </button>
              <button
                type="button"
                onClick={() =>
                  onRequestQuote({
                    standard: activeStandard.name,
                    application,
                    volume: activeVolume.label,
                    zone: activeZone.label,
                    totalCost: formatINR(pricing.totalCost),
                  })
                }
                className="w-full sm:w-auto text-center rounded-full border border-white/30 hover:bg-white/10 text-white font-bold text-xs sm:text-[13px] px-5 py-3 transition-colors cursor-pointer"
              >
                Request formal quotation
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
