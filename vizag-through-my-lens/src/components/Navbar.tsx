import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { VIZAG_CHAPTERS } from '../types/journal';

interface NavbarProps {
  isCuratorMode: boolean;
  onOpenCurator: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ isCuratorMode, onOpenCurator }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#FAF7F2]/92 backdrop-blur-md border-b border-[#172632]/10 text-[#172632]'
          : 'bg-gradient-to-b from-[#091826]/70 to-transparent text-[#FAF7F2]'
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-5 md:px-10 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-editorial text-xl md:text-2xl font-semibold tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D98A5F] rounded"
        >
          Vizag Through My Lens
        </a>

        {/* Zone 2: Clean Single-Line Nav Links */}
        <nav
          aria-label="Journal chapters"
          className="hidden lg:flex items-center gap-7 text-sm font-medium"
        >
          <a
            href="#my-note"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('my-note');
            }}
            className={`relative py-1 whitespace-nowrap shrink-0 transition-opacity hover:opacity-80 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 hover:after:w-full after:transition-all after:duration-200 ${
              scrolled
                ? 'text-[#172632] after:bg-[#0F3D56]'
                : 'text-[#FAF7F2]/95 after:bg-[#E7A977]'
            }`}
          >
            From My Heart
          </a>
          {VIZAG_CHAPTERS.map((chapter) => (
            <a
              key={chapter.id}
              href={`#${chapter.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(chapter.id);
              }}
              className={`relative py-1 whitespace-nowrap shrink-0 transition-opacity hover:opacity-80 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 hover:after:w-full after:transition-all after:duration-200 ${
                scrolled
                  ? 'text-[#172632] after:bg-[#0F3D56]'
                  : 'text-[#FAF7F2]/95 after:bg-[#E7A977]'
              }`}
            >
              {chapter.navLabel}
            </a>
          ))}
          <a
            href="#thank-you-vizag"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('thank-you-vizag');
            }}
            className={`relative py-1 whitespace-nowrap shrink-0 transition-opacity hover:opacity-80 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 hover:after:w-full after:transition-all after:duration-200 ${
              scrolled
                ? 'text-[#172632] after:bg-[#0F3D56]'
                : 'text-[#FAF7F2]/95 after:bg-[#E7A977]'
            }`}
          >
            Thank You, Vizag
          </a>
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Drawer Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCurator}
            className={`px-4 py-2 text-xs font-medium tracking-wide rounded-md transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D98A5F] ${
              scrolled
                ? 'bg-[#0F3D56] text-[#FAF7F2] hover:bg-[#1B5E7A]'
                : 'bg-[#FAF7F2] text-[#0F3D56] hover:bg-[#F4EFE6]'
            }`}
          >
            {isCuratorMode ? 'Curator Studio' : 'Add Photos'}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden p-2 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D98A5F]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FAF7F2] text-[#172632] border-b border-[#172632]/10 px-6 py-5 shadow-lg">
          <nav className="flex flex-col gap-3" aria-label="Mobile chapters">
            <a
              href="#my-note"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('my-note');
              }}
              className="flex items-baseline justify-between py-2 border-b border-[#172632]/8 text-sm font-medium text-[#172632]"
            >
              <span>From My Heart</span>
              <span className="text-xs text-[#526370] italic font-editorial">
                Foreword
              </span>
            </a>
            {VIZAG_CHAPTERS.map((chapter) => (
              <a
                key={chapter.id}
                href={`#${chapter.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(chapter.id);
                }}
                className="flex items-baseline justify-between py-2 border-b border-[#172632]/8 text-sm font-medium text-[#172632]"
              >
                <span>{chapter.navLabel}</span>
                <span className="text-xs text-[#526370] italic font-editorial">
                  {chapter.subtitle}
                </span>
              </a>
            ))}
            <a
              href="#thank-you-vizag"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('thank-you-vizag');
              }}
              className="flex items-baseline justify-between py-2 border-b border-[#172632]/8 text-sm font-medium text-[#172632]"
            >
              <span>Thank You, Vizag</span>
              <span className="text-xs text-[#526370] italic font-editorial">
                Final Page
              </span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
