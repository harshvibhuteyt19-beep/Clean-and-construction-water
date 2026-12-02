import { LAB_CERTIFICATE, QUALITY_PILLARS } from "../data/traceWaterData";

export function QualityAuthenticity({ onOpenLabReport }) {
  return (
    <section
      id="quality"
      className="bg-[#0D2C37] text-white py-12 sm:py-22 overflow-x-clip"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        {/* Heading */}
        <div className="max-w-xl mb-10 sm:mb-14">
          <h2 className="text-2xl sm:text-4xl font-extrabold leading-[1.14] tracking-tight">
            Water is released only after it passes.
          </h2>
          <p className="text-sm sm:text-[15px] text-[#9AB3BC] mt-3 leading-relaxed">
            We test before dispatch, keep sources apart and file every document
            in one place.
          </p>
        </div>

        {/* 3 Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 lg:gap-10 mb-10 sm:mb-12">
          {QUALITY_PILLARS.map((pillar) => (
            <div key={pillar.title} className="space-y-2 min-w-0">
              <h3 className="text-[15px] sm:text-[16px] font-extrabold text-white">
                {pillar.title}
              </h3>
              <p className="text-xs sm:text-[13px] text-[#9AB3BC] leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

        {/* White Batch Quality Certificate Card with Amber Left Strip */}
        <button
          type="button"
          onClick={onOpenLabReport}
          className="w-full text-left bg-white text-[#0D2C37] rounded-xl border-l-[6px] border-[#EDAD1D] px-4 py-4 sm:px-8 sm:py-6 shadow-[0_14px_32px_rgba(0,0,0,0.2)] hover:bg-[#FCFDFE] transition-colors cursor-pointer"
        >
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-4 gap-x-4 sm:gap-x-6">
            <div className="min-w-0">
              <div className="text-[11px] font-medium text-[#6C848D]">
                Certificate
              </div>
              <div className="text-xs sm:text-sm font-extrabold text-[#0D2C37] mt-1">
                Batch quality certificate
              </div>
            </div>

            <div className="min-w-0">
              <div className="text-[11px] font-medium text-[#6C848D]">pH</div>
              <div className="text-xs sm:text-sm font-extrabold text-[#0D2C37] mt-1">
                {LAB_CERTIFICATE.ph}
              </div>
            </div>

            <div className="min-w-0">
              <div className="text-[11px] font-medium text-[#6C848D]">TDS</div>
              <div className="text-xs sm:text-sm font-extrabold text-[#0D2C37] mt-1">
                {LAB_CERTIFICATE.tds}
              </div>
            </div>

            <div className="min-w-0">
              <div className="text-[11px] font-medium text-[#6C848D]">
                Turbidity
              </div>
              <div className="text-xs sm:text-sm font-extrabold text-[#0D2C37] mt-1">
                {LAB_CERTIFICATE.turbidity}
              </div>
            </div>

            <div className="col-span-2 sm:col-span-4 pt-2.5 border-t border-[#E6EFEF] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <div className="text-[11px] font-medium text-[#6C848D]">
                  Status
                </div>
                <div className="text-xs sm:text-sm font-extrabold text-[#0D2C37] mt-0.5">
                  {LAB_CERTIFICATE.status}
                </div>
              </div>
              <span className="text-xs font-bold text-[#0E87A5]">
                Open NABL batch report →
              </span>
            </div>
          </div>
        </button>
      </div>
    </section>
  );
}
