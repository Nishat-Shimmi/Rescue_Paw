import {useState} from 'react';
import {AlertTriangle, Menu, X} from 'lucide-react';
import {COPY, Language} from '../data/content';

interface NavbarProps {
  lang: Language;
  onReportClick: () => void;
}

export function Navbar({lang, onReportClick}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = COPY[lang].nav;

  const navItems = [
    {href: '#how-it-works', label: t.howItWorks},
    {href: '#features', label: t.features},
    {href: '#citizens-volunteers', label: t.citizens},
    {href: '#success-stories', label: t.stories},
    {href: '#final-cta', label: t.partner},
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-neutral-200/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#hero"
          className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-[#111827] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] rounded-lg"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 32 32"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <path
              d="M16 2.5L5 7.2V15.4C5 22.3 9.7 28.4 16 30C22.3 28.4 27 22.3 27 15.4V7.2L16 2.5Z"
              fill="#0F766E"
            />
            <circle cx="11.5" cy="14" r="1.6" fill="#FFF7ED" />
            <circle cx="16" cy="12" r="1.7" fill="#FFF7ED" />
            <circle cx="20.5" cy="14" r="1.6" fill="#FFF7ED" />
            <path
              d="M12.2 19.6C12.2 17.6 13.9 16.2 16 16.2C18.1 16.2 19.8 17.6 19.8 19.6C19.8 21.1 18.5 22 16 22C13.5 22 12.2 21.1 12.2 19.6Z"
              fill="#F97316"
            />
          </svg>
          <span className="font-display">PawGuard BD</span>
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#111827]/75"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#0F766E] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] rounded"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary CTA always visible + compact mobile menu trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onReportClick}
            className="inline-flex items-center gap-2 rounded-2xl bg-[#F97316] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-sm hover:bg-[#EA580C] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2 min-h-[40px]"
          >
            <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t.reportCta}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex md:hidden items-center justify-center rounded-xl border border-neutral-200 p-2 text-[#111827] hover:bg-neutral-100 transition-colors min-h-[40px] min-w-[40px]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer (only rendered when user toggles menu) */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile"
          className="md:hidden border-t border-neutral-200 bg-white px-4 py-3 space-y-1 shadow-md"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block rounded-xl px-3 py-2.5 text-sm font-medium text-[#111827] hover:bg-[#FFF7ED] hover:text-[#0F766E] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
