import { PARTNER_TIERS } from "../data/traceWaterData";

export function PartnerGrid({ onOpenPartner }) {
  return (
    <section
      id="network"
      className="bg-[#F7FAFA] py-12 sm:py-22 overflow-x-clip"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        {/* Header */}
        <div className="max-w-xl mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0D2C37] tracking-tight">
            Join the Trace Water network.
          </h2>
          <p className="text-sm sm:text-[15px] text-[#526D76] mt-3 leading-relaxed">
            Supply water, move it or host a filling point. We bring you verified
            demand across Mumbai and Thane.
          </p>
        </div>

        {/* 3 Partner Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {PARTNER_TIERS.map((tier) => (
            <div
              key={tier.id}
              className="bg-white rounded-2xl border border-[#DCE7E8] p-5 sm:p-7 flex flex-col justify-between shadow-[0_4px_18px_rgba(13,44,55,0.03)] min-w-0"
            >
              <div>
                <h3 className="text-base sm:text-[17px] font-extrabold text-[#0D2C37]">
                  {tier.title}
                </h3>
                <p className="text-xs sm:text-[13.5px] text-[#526D76] mt-2 leading-relaxed">
                  {tier.description}
                </p>
              </div>

              <div className="mt-6 sm:mt-7">
                <button
                  type="button"
                  onClick={() => onOpenPartner(tier.roleName)}
                  className="w-full sm:w-auto text-center rounded-full bg-white hover:bg-[#0D2C37] text-[#0D2C37] hover:text-white border-[1.5px] border-[#0D2C37] font-bold text-xs px-5 py-2.5 transition-colors cursor-pointer"
                >
                  {tier.cta}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
