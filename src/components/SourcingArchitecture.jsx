import { WATER_TYPES_LIST } from "../data/traceWaterData";

export function SourcingArchitecture({ onSelectVertical, onOpenStations }) {
  return (
    <section
      id="water-types"
      className="bg-[#E8F0F1] py-12 sm:py-22 overflow-x-clip"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        {/* Header */}
        <div className="max-w-xl mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0D2C37] leading-[1.14] tracking-tight">
            Four kinds of water, each sourced for its job.
          </h2>
          <p className="text-sm sm:text-[15px] text-[#526D76] mt-3 leading-relaxed">
            Pick by purpose. Each type has its own supply chain, so treated STP
            water never shares a tank with potable water.
          </p>
        </div>

        {/* Horizontal Editorial Rows */}
        <div className="border-t-2 border-[#0D2C37]">
          {WATER_TYPES_LIST.map((item) => (
            <div
              key={item.id}
              className="grid grid-cols-1 md:grid-cols-12 gap-2.5 md:gap-8 py-5 sm:py-7 border-b border-[#C9DADB] items-baseline"
            >
              <div className="md:col-span-4 min-w-0">
                <h3 className="text-base sm:text-lg font-extrabold text-[#0D2C37]">
                  {item.title}
                </h3>
              </div>

              <div className="md:col-span-6 min-w-0">
                <p className="text-xs sm:text-[13.5px] text-[#526D76] leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="md:col-span-2 md:text-right pt-1 md:pt-0">
                <button
                  type="button"
                  onClick={() =>
                    item.actionType === "stations"
                      ? onOpenStations()
                      : onSelectVertical(item.standardId)
                  }
                  className="text-xs sm:text-[13px] font-bold text-[#0E87A5] hover:text-[#0D2C37] transition-colors cursor-pointer"
                >
                  {item.cta}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
