import { useState } from "react";
import { Menu, X } from "lucide-react";

export function Navbar({ onOpenOrder }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: "Water types", href: "#water-types" },
    { label: "How it's traced", href: "#checkpoints" },
    { label: "Get a quote", href: "#quote" },
    { label: "Industries", href: "#industries" },
    { label: "Join the network", href: "#network" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F7FAFA]/95 backdrop-blur-md border-b border-[#DFEAEB]">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-3">
        {/* Brand Logo */}
        <a href="#top" className="flex items-center gap-2 shrink-0 min-w-0">
          <svg
            width="20"
            height="24"
            viewBox="0 0 24 30"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="shrink-0"
          >
            <path
              d="M12 1.5C12 1.5 2 13.2 2 19.8C2 25.1574 6.47715 29.5 12 29.5C17.5228 29.5 22 25.1574 22 19.8C22 13.2 12 1.5 12 1.5Z"
              fill="url(#nav-droplet-grad)"
            />
            <path
              d="M7.5 19.5C7.5 22.3 9.5 24.4 12.2 24.7"
              stroke="white"
              strokeWidth="1.9"
              strokeLinecap="round"
            />
            <defs>
              <linearGradient
                id="nav-droplet-grad"
                x1="12"
                y1="1.5"
                x2="12"
                y2="29.5"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#35B8D4" />
                <stop offset="1" stopColor="#0E87A5" />
              </linearGradient>
            </defs>
          </svg>
          <span className="text-base sm:text-[17px] font-extrabold text-[#0D2C37] tracking-tight truncate">
            Trace Water
          </span>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-7 text-[13.5px] font-medium text-[#526D76]">
          {navLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="hover:text-[#0D2C37] transition-colors py-1"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop Right CTA */}
        <div className="hidden lg:flex items-center shrink-0">
          <button
            type="button"
            onClick={() => onOpenOrder()}
            className="rounded-full bg-[#0D2C37] hover:bg-[#143E4D] text-white text-[13px] font-semibold px-5 py-2.5 transition-colors cursor-pointer"
          >
            Order water
          </button>
        </div>

        {/* Mobile Actions */}
        <div className="flex lg:hidden items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onOpenOrder()}
            className="rounded-full bg-[#0D2C37] hover:bg-[#143E4D] text-white text-xs font-semibold px-3.5 py-2 transition-colors cursor-pointer whitespace-nowrap"
          >
            Order water
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation menu"
            className="p-2 rounded-lg border border-[#CEDCDD] bg-white text-[#0D2C37] hover:bg-[#F1F6F7] cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-4 h-4" />
            ) : (
              <Menu className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#DFEAEB] bg-white px-4 py-4 space-y-1.5 shadow-lg">
          {navLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 rounded-xl text-sm font-medium text-[#37515A] hover:bg-[#F1F6F7] hover:text-[#0D2C37]"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-2 border-t border-[#EAF1F2]">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenOrder();
              }}
              className="w-full rounded-full bg-[#0D2C37] text-white text-xs font-semibold py-3 text-center"
            >
              Order water or get a quote
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
