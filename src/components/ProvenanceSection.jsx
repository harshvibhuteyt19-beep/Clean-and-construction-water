import { CHECKPOINTS } from "../data/traceWaterData";

export function ProvenanceSection() {
  return (
    <section
      id="checkpoints"
      className="bg-[#F7FAFA] py-12 sm:py-22 overflow-x-clip"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        {/* Header */}
        <div className="max-w-lg mb-10 sm:mb-14">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0D2C37] leading-[1.14] tracking-tight">
            From source to site, four checkpoints.
          </h2>
          <p className="text-sm sm:text-[15px] text-[#526D76] mt-3 leading-relaxed">
            No step is taken on trust. Each one produces a record you can open
            later.
          </p>
        </div>

        {/* 4-Step Horizontal Timeline */}
        <div className="relative">
          {/* Connecting Line across step circles on desktop */}
          <div
            className="hidden lg:block absolute top-4 left-4 right-[22%] h-px bg-[#C9DADB]"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 relative">
            {CHECKPOINTS.map((item) => (
              <div key={item.step} className="space-y-3 sm:space-y-4 min-w-0">
                <div className="w-8 h-8 rounded-full bg-[#0D2C37] text-white text-xs font-bold flex items-center justify-center relative z-10">
                  {item.step}
                </div>
                <div className="space-y-1.5 sm:space-y-2">
                  <h3 className="text-[15px] font-extrabold text-[#0D2C37] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#526D76] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
