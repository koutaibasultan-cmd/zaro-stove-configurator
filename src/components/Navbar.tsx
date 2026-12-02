import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#features', label: 'المزايا' },
  { href: '#manufacturing', label: 'التصنيع' },
  { href: '#customizer', label: 'صمّم صوبتك' },
  { href: '#branches', label: 'الفروع' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#111111]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#top"
          className="text-2xl font-extrabold tracking-tight text-[#111111] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8EC840]"
        >
          ZARO
        </a>

        {/* Zone 2: 4 concise single-line text nav links */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden md:flex items-center gap-8 text-sm font-semibold text-[#111111]/75"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#111111] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#8EC840] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8EC840]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary CTA action (desktop) + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#customizer"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-bold text-[#111111] bg-[#8EC840] hover:bg-[#7fb834] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
          >
            صمّم صوبتك
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#111111]/15 text-[#111111] hover:bg-[#111111]/5 transition-colors focus-visible:outline-2 focus-visible:outline-[#8EC840]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-b border-[#111111]/10 px-4 py-4">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-3 text-base font-semibold text-[#111111] hover:bg-[#111111]/5 rounded-lg transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#customizer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 flex items-center justify-center px-4 py-3 text-sm font-bold text-[#111111] bg-[#8EC840] hover:bg-[#7fb834] rounded-lg transition-colors"
            >
              صمّم صوبتك واحصل على عرض سعر
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
