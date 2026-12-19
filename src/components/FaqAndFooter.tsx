import React, { useState } from 'react';
import { ChevronDown, BookText, Mail, Send, Check } from 'lucide-react';
import { FAQ_ITEMS, FAQ_ITEMS_EN } from '../data/baobabData';
import { BaobabLogoIcon } from './BaobabBrand';
import { useLanguage } from '../context/LanguageContext';
import { SteampunkCopperFrame } from './SteampunkCopperFrame';
import { WINDOWS_DOWNLOAD_URL } from '../data/baobabData';

interface FaqAndFooterProps {
  onOpenGuide: () => void;
}

export function FaqAndFooter({ onOpenGuide }: FaqAndFooterProps) {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const faqList = isEn ? FAQ_ITEMS_EN : FAQ_ITEMS;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('support@baobab-archive.ua');
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    }
  };

  return (
    <>
      {/* Block 8: FAQ Accordion */}
      <section
        id="faq"
        className="relative z-10 border-t border-slate-300/10 py-20 sm:py-28"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <SteampunkCopperFrame>
            <div className="text-center">
            <p className="text-sm font-medium text-amber-400/90">
              {isEn ? 'FAQ' : 'Часті запитання'}
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl">
              {isEn ? 'Answers to Key Questions' : 'Відповіді на головні питання'}
            </h2>
          </div>

          <div className="baobab-glass mt-10 divide-y divide-amber-400/10 overflow-hidden rounded-2xl">
            {faqList.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-amber-500/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-400"
                  >
                    <span className="text-base font-semibold text-slate-100">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-amber-400 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 pt-1 text-sm leading-relaxed text-slate-300 sm:text-base">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="baobab-glass-warm mt-12 rounded-2xl px-6 py-8 text-center sm:px-10 sm:py-10">
            <p className="font-display-serif text-xl font-medium leading-relaxed text-slate-100 sm:text-2xl">
              {isEn
                ? 'Install the app while your older relatives — the keepers of your family history — are still by your side.'
                : 'Встановіть програму, поки поруч старші рідні — носії вашої родинної історії.'}
            </p>
            <p className="mt-2.5 text-base leading-relaxed text-amber-300/95 sm:text-lg">
              {isEn
                ? 'Everyone will thank you for it, especially the generations to come.'
                : 'А дякую вам скажуть усі, особливо наступні покоління.'}
            </p>
          </div>
          </SteampunkCopperFrame>
        </div>
      </section>

      {/* Quiet Refined Footer */}
      <footer className="relative z-10 border-t border-amber-400/15 bg-[#0e0806]/88 py-12 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            {/* Brand + Copyright */}
            <div>
              <a href="#top" className="inline-flex items-center gap-3">
                <BaobabLogoIcon className="h-8 w-8 shrink-0" />
                <div>
                  <span className="font-display-serif text-lg font-semibold text-slate-50">
                    {isEn ? 'Baobab' : 'Баобаб'}
                  </span>
                  <span className="ml-2 text-xs text-slate-400">
                    {isEn ? '· Family Universe' : '· Родинний всесвіт'}
                  </span>
                </div>
              </a>
              <p className="mt-3 text-xs text-slate-400">
                {isEn
                  ? `© ${new Date().getFullYear()} Baobab. Offline desktop software for preserving your family archive on Windows.`
                  : `© ${new Date().getFullYear()} Баобаб. Офлайн-програма для збереження сімейного архіву на Windows.`}
              </p>
            </div>

            {/* Links & Support Contacts */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
              <button
                type="button"
                onClick={onOpenGuide}
                className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap text-slate-300 transition-colors hover:text-amber-300"
              >
                <BookText className="h-4 w-4 text-amber-400" aria-hidden="true" />
                <span>{isEn ? 'User Guide' : 'Інструкція користувача'}</span>
              </button>

              <a
                href={WINDOWS_DOWNLOAD_URL}
                download="Baobab-1.0.0-setup.exe"
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer whitespace-nowrap text-slate-300 transition-colors hover:text-amber-300"
              >
                {isEn ? 'Download for Windows' : 'Завантажити для Windows'}
              </a>

              <a
                href="https://t.me/baobab_archive_support"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 whitespace-nowrap text-slate-300 transition-colors hover:text-amber-300"
              >
                <Send className="h-4 w-4 text-amber-400" aria-hidden="true" />
                <span>{isEn ? 'Telegram Support' : 'Telegram підтримки'}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap text-slate-300 transition-colors hover:text-amber-300"
                title={isEn ? 'Copy support email' : 'Скопіювати email підтримки'}
              >
                {copiedEmail ? (
                  <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                ) : (
                  <Mail className="h-4 w-4 text-amber-400" aria-hidden="true" />
                )}
                <span>
                  {copiedEmail
                    ? isEn
                      ? 'Email copied'
                      : 'Email скопійовано'
                    : 'support@baobab-archive.ua'}
                </span>
              </button>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
