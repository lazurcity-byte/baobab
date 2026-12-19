import React, { useState, useEffect } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { BaobabLogoIcon } from './BaobabBrand';
import { useLanguage } from '../context/LanguageContext';

const MANUAL_PDF_UK = '/assets/aistudio/Baobab_Manual_UK_4p.pdf';
const MANUAL_PDF_EN = '/assets/aistudio/Baobab_Manual_EN_a7638c41.pdf';

const NAV_LINKS = {
  uk: [
    { href: '#problem', label: 'Проблема і рішення' },
    { href: '#features', label: 'Можливості' },
    { href: '#sorting', label: 'Як працює' },
    { href: '#comparison', label: 'Порівняння' },
    { href: '#pricing', label: 'Завантажити / Купити' },
  ],
  en: [
    { href: '#problem', label: 'Problem & Solution' },
    { href: '#features', label: 'Features' },
    { href: '#sorting', label: 'How It Works' },
    { href: '#comparison', label: 'Comparison' },
    { href: '#pricing', label: 'Download / Buy' },
  ],
} as const;

export function Navbar() {
  const { lang, setLang } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = NAV_LINKS[lang];
  const isEn = lang === 'en';
  const manualPdfPath = isEn ? MANUAL_PDF_EN : MANUAL_PDF_UK;
  const manualDownloadName = isEn ? 'Baobab_Manual_EN.pdf' : 'Baobab_Manual_UK.pdf';

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'border-b border-amber-400/15 bg-[#120a07]/88 backdrop-blur-md'
          : 'border-b border-transparent bg-[#120a07]/55 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
        {/* Brand */}
        <a
          href="#top"
          className="group flex shrink-0 items-center gap-3 whitespace-nowrap rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/70"
        >
          <BaobabLogoIcon className="h-9 w-9 shrink-0 transition-transform duration-200 group-hover:scale-105" />
          <div className="flex flex-col leading-none">
            <span className="font-display-serif text-lg font-semibold tracking-tight text-slate-50">
              {isEn ? 'Baobab' : 'Баобаб'}
            </span>
            <span className="mt-0.5 text-[11px] font-medium text-amber-400/85">
              {isEn ? 'Family Universe' : 'Родинний всесвіт'}
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav
          aria-label={isEn ? 'Main navigation' : 'Головна навігація'}
          className="hidden items-center gap-5 lg:flex xl:gap-7"
        >
          {links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative shrink-0 whitespace-nowrap rounded py-1 text-sm font-medium text-slate-300 transition-colors duration-150 hover:text-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/70"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Controls: UA/EN Switcher + Primary CTA + Mobile Hamburger */}
        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          {/* Compact Language Switcher */}
          <div
            role="group"
            aria-label={isEn ? 'Select language' : 'Оберіть мову сайту'}
            className="inline-flex shrink-0 items-center rounded-lg border border-slate-300/15 bg-[#111D3A]/85 p-0.5 text-xs font-semibold"
          >
            <button
              type="button"
              onClick={() => setLang('uk')}
              aria-pressed={lang === 'uk'}
              className={`cursor-pointer rounded-md px-2.5 py-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                lang === 'uk'
                  ? 'bg-amber-500 text-[#0B132B]'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              UA
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`cursor-pointer rounded-md px-2.5 py-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                lang === 'en'
                  ? 'bg-amber-500 text-[#0B132B]'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              EN
            </button>
          </div>

          <a
            href={manualPdfPath}
            download={manualDownloadName}
            className="hidden cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-amber-500 px-4 py-2.5 text-sm font-semibold text-[#0B132B] shadow-sm transition-all duration-150 hover:bg-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 sm:inline-flex"
          >
            <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{isEn ? 'Download Manual' : 'Завантажити інструкцію'}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={
              mobileOpen
                ? isEn
                  ? 'Close menu'
                  : 'Закрити меню'
                : isEn
                  ? 'Open menu'
                  : 'Відкрити меню'
            }
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-slate-300/15 bg-[#111D3A]/80 text-slate-200 transition-colors hover:border-amber-400/40 hover:text-amber-300 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-amber-400/15 bg-[#120a07]/96 px-5 pb-6 pt-4 backdrop-blur-xl lg:hidden">
          <nav className="flex flex-col gap-1">
            {links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-3 text-base font-medium text-slate-200 transition-colors hover:bg-[#111D3A] hover:text-amber-300"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href={manualPdfPath}
            download={manualDownloadName}
            onClick={() => setMobileOpen(false)}
            className="mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-amber-500 px-5 py-3 text-sm font-semibold text-[#0B132B] transition-colors hover:bg-amber-400"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>{isEn ? 'Download Manual' : 'Завантажити інструкцію'}</span>
          </a>
        </div>
      )}
    </header>
  );
}
