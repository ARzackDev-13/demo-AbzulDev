import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F5F0E6]/95 backdrop-blur-sm border-b-2 border-[#222222]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Badge Logo */}
        <a
          href="#home"
          onClick={handleNavClick}
          className="inline-flex items-center px-3.5 py-1 bg-[#FDB022] text-[#F04438] border-2 border-[#222222] shadow-[3px_3px_0px_#222222] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[4px_4px_0px_#222222] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0px_#222222] transition-all whitespace-nowrap shrink-0"
          style={{ fontFamily: 'var(--font-slab)' }}
          aria-label="Arya Randani Home"
        >
          <span className="text-lg sm:text-xl tracking-wide leading-none">
            {portfolioData.profile.brandMark}
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-semibold text-[#1E1E1E]"
        >
          {portfolioData.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#F04438] transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-[#F04438] hover:after:w-full after:transition-all"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary CTA Button + Mobile Drawer Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2 rounded-full bg-[#1E1E1E] text-[#FFFDF9] text-sm font-bold border-2 border-[#222222] shadow-[3px_3px_0px_#F04438] hover:bg-[#F04438] hover:text-[#FFFDF9] hover:shadow-[3px_3px_0px_#222222] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0px_#222222] transition-all whitespace-nowrap shrink-0"
          >
            Let&apos;s Talk
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 bg-[#FFFDF9] text-[#1E1E1E] border-2 border-[#222222] shadow-[3px_3px_0px_#222222] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0px_#222222]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile Navigation"
          className="md:hidden bg-[#FFFDF9] border-t-2 border-[#222222] px-4 py-4 flex flex-col gap-2"
        >
          {portfolioData.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleNavClick}
              className="px-3 py-2.5 text-base font-bold text-[#1E1E1E] hover:bg-[#F5F0E6] border-2 border-transparent hover:border-[#222222] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={handleNavClick}
            className="mt-2 inline-flex items-center justify-center px-5 py-3 rounded-full bg-[#1E1E1E] text-[#FFFDF9] text-sm font-bold border-2 border-[#222222] shadow-[3px_3px_0px_#F04438]"
          >
            Let&apos;s Talk
          </a>
        </nav>
      )}
    </header>
  );
}
