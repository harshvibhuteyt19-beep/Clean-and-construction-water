import { Check } from "lucide-react";

const FLOATING_BADGES = [
  { label: "Source verified", position: "sm:top-4 sm:left-0" },
  { label: "Lab gate passed", position: "sm:top-16 sm:right-0" },
  { label: "Tanker sealed", position: "sm:bottom-18 sm:left-0" },
  { label: "Receipt logged", position: "sm:bottom-4 sm:right-2" },
];

export function HeroSection({ onOpenOrder, onOpenPartner }) {
  return (
    <section
      id="top"
      className="bg-[#F7FAFA] py-10 sm:py-20 lg:py-24 overflow-x-clip"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 space-y-5 sm:space-y-6 min-w-0">
            <h1 className="text-[38px] sm:text-[54px] lg:text-[62px] font-extrabold text-[#0D2C37] leading-[1.04] tracking-tight">
              Every drop,
              <br />
              accounted
              <br />
              for.
            </h1>

            <p className="text-[15px] sm:text-[17px] text-[#4C6770] max-w-md leading-relaxed">
              Bulk treated water for Mumbai and Thane, with a certificate, a
              sealed tanker and a lab result behind every delivery.
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1 sm:pt-2">
              <button
                type="button"
                onClick={() => onOpenOrder()}
                className="w-full sm:w-auto text-center rounded-full bg-[#0D2C37] hover:bg-[#143E4D] text-white text-xs sm:text-[13px] font-semibold px-6 py-3.5 transition-colors cursor-pointer"
              >
                Order water or get a quote
              </button>

              <button
                type="button"
                onClick={() => onOpenPartner()}
                className="w-full sm:w-auto text-center rounded-full bg-transparent hover:bg-white text-[#0D2C37] border-[1.5px] border-[#0D2C37] text-xs sm:text-[13px] font-semibold px-6 py-3.5 transition-colors cursor-pointer"
              >
                Become a partner
              </button>
            </div>
          </div>

          {/* Right Concentric Ring + Droplet Visual */}
          <div className="lg:col-span-6 flex flex-col items-center min-w-0">
            <div className="relative w-full max-w-[260px] sm:max-w-[390px] aspect-square flex items-center justify-center">
              {/* Outer Concentric Ring */}
              <div className="w-[84%] h-[84%] rounded-full bg-[#DCE9EB]/75 flex items-center justify-center">
                {/* Inner Concentric Ring */}
                <div className="w-[70%] h-[70%] rounded-full bg-[#C4DFE3]/80 flex items-center justify-center shadow-inner">
                  {/* Center Water Droplet Graphic */}
                  <svg
                    className="w-24 h-30 sm:w-36 sm:h-44 drop-shadow-[0_14px_24px_rgba(14,135,165,0.22)]"
                    viewBox="0 0 120 156"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-label="Verified water droplet seal"
                  >
                    <path
                      d="M60 4C60 4 8 64.5 8 99.5C8 128.495 31.2812 152 60 152C88.7188 152 112 128.495 112 99.5C112 64.5 60 4 60 4Z"
                      fill="url(#hero-droplet-gradient)"
                    />
                    <path
                      d="M36 96C36 112 46 125 60 128"
                      stroke="rgba(255,255,255,0.45)"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M44 96L55.5 107.5L78 82"
                      stroke="white"
                      strokeWidth="7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <defs>
                      <linearGradient
                        id="hero-droplet-gradient"
                        x1="60"
                        y1="4"
                        x2="60"
                        y2="152"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop stopColor="#4BC3DC" />
                        <stop offset="1" stopColor="#0E87A5" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
              </div>

              {/* Desktop / Tablet Floating Badges */}
              {FLOATING_BADGES.map((badge) => (
                <div
                  key={badge.label}
                  className={`hidden sm:inline-flex absolute ${badge.position} bg-white rounded-full px-3.5 py-2 shadow-[0_8px_24px_rgba(13,44,55,0.08)] border border-[#E5EEEF] items-center gap-2`}
                >
                  <span className="w-4.5 h-4.5 rounded-full bg-[#EDAD1D] flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 text-[#0D2C37] stroke-[3]" />
                  </span>
                  <span className="text-xs font-semibold text-[#0D2C37] whitespace-nowrap">
                    {badge.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Mobile Clean 2x2 Badge Grid (prevents badges overflowing narrow viewports) */}
            <div className="grid sm:hidden grid-cols-2 gap-2.5 w-full mt-4">
              {FLOATING_BADGES.map((badge) => (
                <div
                  key={badge.label}
                  className="bg-white rounded-full px-3 py-2 shadow-[0_4px_14px_rgba(13,44,55,0.06)] border border-[#E5EEEF] flex items-center gap-2 min-w-0"
                >
                  <span className="w-4 h-4 rounded-full bg-[#EDAD1D] flex items-center justify-center shrink-0">
                    <Check className="w-2.5 h-2.5 text-[#0D2C37] stroke-[3]" />
                  </span>
                  <span className="text-[11px] font-semibold text-[#0D2C37] truncate">
                    {badge.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
