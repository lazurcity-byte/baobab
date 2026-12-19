import React from 'react';
import { Check, Download, KeyRound } from 'lucide-react';
import { useNbuLicensePrice } from '../hooks/useNbuLicensePrice';
import { useLanguage, Language } from '../context/LanguageContext';
import { SteampunkCopperFrame } from './SteampunkCopperFrame';
import { WINDOWS_DOWNLOAD_URL } from '../data/baobabData';

interface PricingSectionProps {
  onOpenLicense: () => void;
}

const FREE_FEATURES: Record<Language, string[]> = {
  uk: [
    'Перегляд демо-дерева та тестування інтерфейсу',
    'Створення власного родинного дерева (10 людей безкоштовно)',
    'Додавання / сортування фото й відео (10 файлів безкоштовно)',
    'Створення початкового архіву',
    'Робота повністю офлайн на Windows',
    'Усі інші функції працюють на 100%',
  ],
  en: [
    'Explore the demo family tree and test the interface',
    'Build your own family tree (up to 10 people free)',
    'Add & sort photos and videos (up to 10 files free)',
    'Create your starter local archive',
    'Works 100% offline on Windows',
    'All other features work at 100%',
  ],
};

const FULL_FEATURES: Record<Language, string[]> = {
  uk: [
    'Необмежена кількість родичів та поколінь',
    'Безлімітне розумне сортування фото й відео по папках',
    'Експорт дерева у високій якості для друку плаката',
    'Авто-бекапи та режим захисту «Замок»',
    'Довічна ліцензія для вашого ПК',
  ],
  en: [
    'Unlimited relatives and generations',
    'Unlimited smart photo & video sorting into folders',
    'High-resolution tree export for wall poster printing',
    'Daily auto-backups & Read-Only Lock protection',
    'Lifetime license for your PC',
  ],
};

export function PricingSection({ onOpenLicense }: PricingSectionProps) {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const { uahPrice, usdPrice, rate, exchangeDate } = useNbuLicensePrice();
  const formattedRate = isEn ? rate.toFixed(2) : rate.toFixed(2).replace('.', ',');

  return (
    <section
      id="pricing"
      className="relative z-10 border-t border-slate-300/10 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-medium text-amber-400/90">
            {isEn ? 'Versions & License' : 'Версії та ліцензія'}
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl">
            {isEn
              ? 'Start preserving your family story today'
              : 'Почніть створювати історію своєї родини просто зараз'}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            {isEn
              ? 'Future generations will thank you. The formula is simple: Photos + Context + Local Security = Timeless Family Legacy.'
              : 'Наступні покоління скажуть вам дякую. Формула проста: Світлини + Контекст + Локальна Безпека = Безсмертний Родинний Спадок.'}
          </p>
        </div>

        {/* Two Version Cards */}
        <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
          {/* Card 1: Trial / Free Version */}
          <SteampunkCopperFrame compact contentClassName="justify-between">
            <div>
              <p className="text-xs font-medium text-slate-400">
                {isEn ? 'Try the app first' : 'Для знайомства з програмою'}
              </p>
              <h3 className="mt-2 font-display-serif text-2xl font-semibold text-slate-50">
                {isEn ? 'Free Trial' : 'Ознайомча версія'}
              </h3>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-3xl font-bold text-slate-50 tabular-nums">
                  {isEn ? 'Free' : 'Безкоштовно'}
                </span>
                <span className="text-sm text-slate-400">
                  {isEn ? '· no sign-up required' : '· без реєстрації'}
                </span>
              </div>

              <ul className="mt-7 space-y-3.5 border-t border-slate-300/10 pt-6">
                {FREE_FEATURES[lang].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-slate-200"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-slate-300/10 text-amber-400">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-4">
              <a
                href={WINDOWS_DOWNLOAD_URL}
                download="Baobab-1.0.0-setup.exe"
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-amber-400/40 bg-[#18274C]/80 px-5 py-3.5 text-sm font-semibold text-slate-50 transition-all duration-150 hover:border-amber-400 hover:bg-[#1E315E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
              >
                <Download className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                <span>
                  {isEn
                    ? 'Download .exe (Windows 10/11)'
                    : 'Завантажити .exe (Windows 10/11)'}
                </span>
              </a>
              <p className="mt-3 text-center text-xs leading-relaxed text-slate-400">
                {isEn
                  ? 'Windows 10/11 (64-bit). If Windows shows a SmartScreen prompt, click “More info” → “Run anyway”.'
                  : 'Windows 10/11 (64-bit). Якщо Windows покаже вікно SmartScreen — натисніть «Докладніше» → «Виконати в будь-якому разі».'}
              </p>
            </div>
          </SteampunkCopperFrame>

          {/* Card 2: Full Family License */}
          <SteampunkCopperFrame compact variant="warm" contentClassName="justify-between">
            <div>
              <p className="text-xs font-semibold text-amber-300">
                {isEn
                  ? 'Recommended · One-time payment, no subscriptions'
                  : 'Рекомендовано · Разова оплата, без підписок'}
              </p>
              <h3 className="mt-2 font-display-serif text-2xl font-semibold text-slate-50">
                {isEn ? 'Full License' : 'Повна ліцензія'}
              </h3>
              <div className="mt-4 flex flex-wrap items-baseline gap-2.5">
                {isEn ? (
                  <>
                    <span className="text-3xl font-bold text-amber-300 tabular-nums">
                      ${usdPrice}
                    </span>
                    <span className="text-sm text-slate-300 tabular-nums">
                      (or {uahPrice} UAH) — pay once, own forever
                    </span>
                  </>
                ) : (
                  <>
                    <span className="text-3xl font-bold text-amber-300 tabular-nums">
                      {uahPrice} грн
                    </span>
                    <span className="text-sm text-slate-300 tabular-nums">
                      (або ${usdPrice}) — один раз назавжди
                    </span>
                  </>
                )}
              </div>
              <p className="mt-1.5 text-xs text-slate-400 tabular-nums">
                {isEn
                  ? `NBU official rate on ${exchangeDate}: ${formattedRate} UAH/$`
                  : `За курсом НБУ на ${exchangeDate}: ${formattedRate} грн/$`}
              </p>

              <ul className="mt-7 space-y-3.5 border-t border-amber-400/20 pt-6">
                {FULL_FEATURES[lang].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-slate-100"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-amber-500 text-[#0B132B]">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-4">
              <button
                type="button"
                onClick={onOpenLicense}
                className="flex w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-amber-500 px-5 py-3.5 text-sm font-semibold text-[#0B132B] shadow-[0_10px_28px_rgba(245,158,11,0.25)] transition-all duration-150 hover:bg-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200"
              >
                <KeyRound className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{isEn ? 'Get License Key' : 'Отримати ліцензійний ключ'}</span>
              </button>
              <p className="mt-3 text-center text-xs text-slate-300">
                {isEn
                  ? 'Instant key delivery via Email · Offline activation'
                  : 'Миттєва доставка ключа на Email · Активація працює офлайн'}
              </p>
            </div>
          </SteampunkCopperFrame>
        </div>
      </div>
    </section>
  );
}
