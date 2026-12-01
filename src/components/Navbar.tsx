import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useContent } from '../lib/contentStore';
import { resolveAssetUrl } from '../lib/utils';

export const Navbar: React.FC = () => {
  const { content, lang, setLang, ui } = useContent();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: '#mon-histoire', label: ui.nav.story },
    { href: '#parcours', label: ui.nav.education },
    { href: '#experiences', label: ui.nav.experience },
    { href: '#passions', label: ui.nav.passions },
    { href: '#ambitions', label: ui.nav.ambitions },
  ];

  const signatureUrl = resolveAssetUrl(content.profile.signatureLight);

  return (
    <header className="sticky top-0 z-40 border-b border-[#D2D2D7]/70 bg-[#FFFFFF]/88 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-8 px-4 sm:h-16 sm:px-6 lg:px-8">
        {/* Zone 1: Signature Brand Logo */}
        <a
          href="#top"
          aria-label={content.profile.firstName}
          className="flex shrink-0 items-center py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D1D1F]"
        >
          <img
            src={signatureUrl}
            alt={content.profile.firstName}
            referrerPolicy="no-referrer"
            className="h-7 w-auto object-contain sm:h-8"
          />
        </a>

        {/* Zone 2: Concise single-line desktop nav */}
        <nav
          aria-label="Navigation principale"
          className="hidden items-center gap-7 md:flex"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 text-[13px] font-medium tracking-[-0.01em] text-[#86868B] transition-colors duration-200 hover:text-[#1D1D1F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D1D1F]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Switcher + Mobile Menu Button */}
        <div className="flex shrink-0 items-center gap-2">
          <div
            role="group"
            aria-label="Language"
            className="inline-flex items-center rounded-lg bg-[#F5F5F7] p-0.5 border border-[#D2D2D7]/60"
          >
            <button
              type="button"
              onClick={() => setLang('fr')}
              aria-pressed={lang === 'fr'}
              className={`min-h-[32px] min-w-[36px] rounded-md px-2.5 text-xs font-medium whitespace-nowrap shrink-0 transition-all duration-150 ${
                lang === 'fr'
                  ? 'bg-[#FFFFFF] text-[#1D1D1F] shadow-xs'
                  : 'text-[#86868B] hover:text-[#1D1D1F]'
              }`}
            >
              FR
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`min-h-[32px] min-w-[36px] rounded-md px-2.5 text-xs font-medium whitespace-nowrap shrink-0 transition-all duration-150 ${
                lang === 'en'
                  ? 'bg-[#FFFFFF] text-[#1D1D1F] shadow-xs'
                  : 'text-[#86868B] hover:text-[#1D1D1F]'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#1D1D1F] transition-colors hover:bg-[#F5F5F7] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" strokeWidth={1.75} /> : <Menu className="h-5 w-5" strokeWidth={1.75} />}
          </button>
        </div>
      </div>

      {/* Compact Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Navigation mobile"
          className="border-t border-[#D2D2D7]/60 bg-[#FFFFFF] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col divide-y divide-[#D2D2D7]/40">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center justify-between text-[15px] font-medium text-[#1D1D1F] transition-colors hover:text-[#86868B]"
              >
                <span>{item.label}</span>
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};
