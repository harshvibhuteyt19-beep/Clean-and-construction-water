export function CtaFooter({
  onOpenOrder,
  onOpenPartner,
  onOpenStations,
  onOpenLabReport,
}) {
  return (
    <>
      {/* Pre-Footer Sage-Ice CTA Band */}
      <section className="bg-[#E8F0F1] py-12 sm:py-22 overflow-x-clip">
        <div className="max-w-6xl mx-auto px-4 sm:px-8">
          <div className="max-w-xl space-y-4">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0D2C37] leading-[1.14] tracking-tight">
              Know where your water comes from.
            </h2>
            <p className="text-sm sm:text-[15px] text-[#526D76] leading-relaxed">
              Tell us your site and volume. We reply with a priced, traceable
              plan.
            </p>
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1 sm:pt-2">
              <button
                type="button"
                onClick={() => onOpenOrder()}
                className="w-full sm:w-auto text-center rounded-full bg-[#0D2C37] hover:bg-[#143E4D] text-white text-xs sm:text-[13px] font-semibold px-6 py-3 transition-colors cursor-pointer"
              >
                Order water today
              </button>
              <button
                type="button"
                onClick={() => onOpenOrder({ isEnterprise: true })}
                className="w-full sm:w-auto text-center rounded-full bg-transparent hover:bg-white text-[#0D2C37] border-[1.5px] border-[#0D2C37] text-xs sm:text-[13px] font-semibold px-6 py-3 transition-colors cursor-pointer"
              >
                Schedule a demo
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Navy 5-Column Minimalist Footer */}
      <footer className="bg-[#0D2C37] text-white py-12 sm:py-16 overflow-x-clip">
        <div className="max-w-6xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-7 sm:gap-8 text-xs sm:text-[13px]">
            {/* Col 1: Brand */}
            <div className="col-span-2 sm:col-span-1 space-y-2.5 min-w-0">
              <div className="inline-flex items-center gap-2 bg-white rounded-xl px-2.5 py-1.5">
                <img
                  src="/images/tw-mark.png"
                  alt="Trace Water logo"
                  className="h-6 w-auto object-contain"
                />
                <span className="font-extrabold text-sm">
                  <span className="text-[#0D2C37]">Trace</span>
                  <span className="text-[#1B98B8]">Water</span>
                </span>
              </div>
              <p className="text-[#8FAAB3] leading-relaxed">
                Bulk water sourcing and logistics for Mumbai and Thane.
              </p>
            </div>

            {/* Col 2: Solutions */}
            <div className="space-y-2.5 min-w-0">
              <div className="font-bold text-white">Solutions</div>
              <ul className="space-y-2 text-[#8FAAB3]">
                <li>
                  <a
                    href="#water-types"
                    className="hover:text-white transition-colors"
                  >
                    Treated STP water
                  </a>
                </li>
                <li>
                  <a
                    href="#water-types"
                    className="hover:text-white transition-colors"
                  >
                    Potable bulk water
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenStations}
                    className="hover:text-white transition-colors text-left cursor-pointer"
                  >
                    Filling stations
                  </button>
                </li>
              </ul>
            </div>

            {/* Col 3: Verification */}
            <div className="space-y-2.5 min-w-0">
              <div className="font-bold text-white">Verification</div>
              <ul className="space-y-2 text-[#8FAAB3]">
                <li>
                  <a
                    href="#checkpoints"
                    className="hover:text-white transition-colors"
                  >
                    Digital custody
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenLabReport}
                    className="hover:text-white transition-colors text-left cursor-pointer"
                  >
                    Lab gate
                  </button>
                </li>
              </ul>
            </div>

            {/* Col 4: Partners */}
            <div className="space-y-2.5 min-w-0">
              <div className="font-bold text-white">Partners</div>
              <ul className="space-y-2 text-[#8FAAB3]">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenPartner("STP & Plant Operators")}
                    className="hover:text-white transition-colors text-left cursor-pointer"
                  >
                    Plants
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenPartner("Tanker Fleet Transporters")}
                    className="hover:text-white transition-colors text-left cursor-pointer"
                  >
                    Fleets
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenPartner("Filling Station Depots")}
                    className="hover:text-white transition-colors text-left cursor-pointer"
                  >
                    Stations
                  </button>
                </li>
              </ul>
            </div>

            {/* Col 5: Contact */}
            <div className="space-y-2.5 min-w-0 col-span-2 sm:col-span-1">
              <div className="font-bold text-white">Contact</div>
              <ul className="space-y-2 text-[#8FAAB3]">
                <li>
                  <a
                    href="mailto:supply@tracewater.in"
                    className="hover:text-white transition-colors break-all"
                  >
                    supply@tracewater.in
                  </a>
                </li>
                <li>+91 22 4890 1420</li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
