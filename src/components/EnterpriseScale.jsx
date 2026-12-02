import { ENTERPRISE_SITES } from "../data/traceWaterData";

export function EnterpriseScale({ onOpenOrder }) {
  return (
    <section
      id="industries"
      className="bg-[#F7FAFA] py-12 sm:py-22 overflow-x-clip"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        {/* Heading */}
        <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0D2C37] tracking-tight mb-8 sm:mb-12">
          Built for sites that can&apos;t run dry.
        </h2>

        {/* 2x2 Clean Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6 sm:gap-y-8">
          {ENTERPRISE_SITES.map((item) => (
            <div
              key={item.title}
              className="border-t border-[#CEDCDD] pt-4 space-y-1.5 sm:space-y-2 min-w-0"
            >
              <h3 className="text-[15px] sm:text-[16px] font-extrabold text-[#0D2C37]">
                {item.title}
              </h3>
              <p className="text-xs sm:text-[13.5px] text-[#526D76] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Dark Enterprise Consultation Strip */}
        <div className="mt-10 sm:mt-12 rounded-2xl bg-[#0D2C37] text-white px-5 py-6 sm:px-8 sm:py-7 flex flex-col md:flex-row md:items-center justify-between gap-5 shadow-[0_14px_36px_rgba(13,44,55,0.14)]">
          <div className="space-y-1 min-w-0">
            <h3 className="text-base sm:text-xl font-extrabold tracking-tight">
              Managing several sites across Mumbai and Thane?
            </h3>
            <p className="text-xs sm:text-[13px] text-[#A2BCC4]">
              Get one account manager, shared compliance records and priority
              dispatch.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenOrder({ isEnterprise: true })}
            className="w-full md:w-auto text-center rounded-full bg-[#EDAD1D] hover:bg-[#DF9E0F] text-[#0D2C37] font-bold text-xs sm:text-[13px] px-6 py-3 transition-colors shrink-0 cursor-pointer"
          >
            Book an enterprise consult
          </button>
        </div>
      </div>
    </section>
  );
}
