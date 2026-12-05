import { useState } from "react";
import { Menu, X } from "lucide-react";

export function Navbar({ onOpenOrder, onOpenPortal, activePortalUser }) {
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
          <img
            src="/images/tw-mark.png"
            alt="Trace Water logo"
            className="h-8 sm:h-9 w-auto object-contain shrink-0"
          />
          <span className="text-base sm:text-[18px] font-extrabold tracking-tight truncate">
            <span className="text-[#0D2C37]">Trace</span>
            <span className="text-[#1B98B8]">Water</span>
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

        {/* Desktop Right CTAs */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenPortal('society')}
            className="rounded-full border border-[#0D2C37] text-[#0D2C37] hover:bg-white text-[13px] font-semibold px-4 py-2 transition-colors cursor-pointer"
          >
            {activePortalUser ? `${activePortalUser.name.split(/\s+/)[0]} Dashboard` : 'Sign in'}
          </button>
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
            onClick={() => onOpenPortal('society')}
            className="rounded-full border border-[#0D2C37] text-[#0D2C37] bg-white text-xs font-semibold px-3 py-1.5 transition-colors cursor-pointer whitespace-nowrap"
          >
            {activePortalUser ? 'Dashboard' : 'Sign in'}
          </button>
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
          <div className="pt-2 border-t border-[#EAF1F2] space-y-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenPortal('society');
              }}
              className="w-full rounded-full border border-[#0D2C37] text-[#0D2C37] text-xs font-semibold py-2.5 text-center"
            >
              {activePortalUser ? 'Open Role Dashboard' : 'Register / Login (Society, Transporter, Bulk)'}
            </button>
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
