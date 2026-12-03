import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND } from '../config/brand';

interface HeaderProps {
  onBookCall: () => void;
}

const NAV_LINKS = [
  { label: 'Problems', href: '#problems' },
  { label: 'Services', href: '#services' },
  { label: 'Before & After', href: '#before-after' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'About', href: '#about' },
];

export function Header({ onBookCall }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E4DCD1] bg-[#F9F5F0]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          className="font-display text-xl font-medium tracking-tight text-[#2E2E2E] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#C5621B]"
        >
          {BRAND.name}
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#595550]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 border-b border-transparent transition-colors duration-150 hover:border-[#E07A2F] hover:text-[#2E2E2E]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action (+ mobile menu toggle on small screens) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookCall}
            className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[#2E2E2E] px-4 py-2 text-sm font-medium text-[#F9F5F0] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1C1B1A] cursor-pointer"
          >
            Book a Call
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#E4DCD1] text-[#2E2E2E] transition-colors duration-150 hover:bg-[#EFE8DE] md:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-[#E4DCD1] bg-[#FFFDF9] px-5 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#2E2E2E] transition-colors duration-150 hover:bg-[#F9F5F0]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#faqs"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#2E2E2E] transition-colors duration-150 hover:bg-[#F9F5F0]"
            >
              FAQs
            </a>
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#2E2E2E] transition-colors duration-150 hover:bg-[#F9F5F0]"
            >
              Contact
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
