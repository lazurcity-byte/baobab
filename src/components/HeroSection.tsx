import React, { useEffect, useState } from 'react';
import {
  Download,
  KeyRound,
  Maximize2,
  X,
  Eye,
  ShieldCheck,
  Infinity as InfinityIcon,
  FolderCheck,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SteampunkCopperFrame } from './SteampunkCopperFrame';

const APP_SCREENSHOT_PATH =
  '/assets/aistudio/______________2026-12-18_143032_29868057.png';

interface HeroSectionProps {
  onOpenDownload: () => void;
  onOpenLicense: () => void;
}

export function HeroSection({ onOpenDownload, onOpenLicense }: HeroSectionProps) {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);

  useEffect(() => {
    if (!lightboxOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxOpen]);

  return (
    <section
      id="top"
      className="relative z-10 overflow-x-clip pb-20 pt-12 sm:pb-28 sm:pt-16 lg:pt-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SteampunkCopperFrame>
          {/* Hero Copy */}
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-medium text-amber-400/90">
              {isEn
                ? 'Offline app for Windows 10 / 11 · No subscriptions, no cloud'
                : 'Офлайн-програма для Windows 10 / 11 · Без підписок і хмар'}
            </p>
            <h1
              className="mt-4 font-semibold tracking-tight text-slate-50"
              style={{ fontSize: 'clamp(2.25rem, 4.4vw, 3.75rem)', lineHeight: 1.1 }}
            >
              {isEn
                ? 'Baobab: Preserving Your Family Universe'
                : 'Баобаб: Збереження вашого родинного всесвіту'}
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {isEn ? (
                <>
                  Plant your family tree.
                  <br />
                  Water it with photos, relive your memories in video.
                  <br />
                  This is your true wealth. The most precious painting in the world — on your wall.
                </>
              ) : (
                <>
                  Посади своє родинне дерево.
                  <br />
                  Поливай світлинами, живи спогадами у відео.
                  <br />
                  Це твоє справжнє багатство. Найдорожча картина у світі — на твоїй стіні.
                </>
              )}
            </p>

            {/* Hero Action Buttons */}
            <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <button
                type="button"
                onClick={onOpenDownload}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2.5 whitespace-nowrap rounded-xl bg-amber-500 px-6 py-3.5 text-sm font-semibold text-[#0B132B] shadow-[0_10px_30px_rgba(245,158,11,0.22)] transition-all duration-150 hover:bg-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 sm:w-auto sm:text-base"
              >
                <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  {isEn
                    ? 'Download for Windows (Free)'
                    : 'Завантажити для Windows (Безкоштовно)'}
                </span>
              </button>
              <button
                type="button"
                onClick={onOpenLicense}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-amber-400/35 bg-[#111D3A]/60 px-6 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur-sm transition-all duration-150 hover:border-amber-400/70 hover:bg-[#18274C]/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 sm:w-auto sm:text-base"
              >
                <KeyRound className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                <span>{isEn ? 'Buy License' : 'Придбати ліцензію'}</span>
              </button>
            </div>
          </div>

          {/* Dominant Focal Anchor: Full-Width Real Baobab Desktop Screenshot + 4 Advantage Cards */}
          <div className="relative mx-auto mt-14 w-full max-w-6xl">
            <div className="overflow-hidden rounded-2xl border border-amber-400/20 bg-[#070E20] shadow-[0_28px_80px_rgba(3,7,18,0.72)]">
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label={
                  isEn
                    ? 'Open fullscreen preview of Baobab app'
                    : 'Відкрити повноекранний перегляд програми Баобаб'
                }
                className="group relative block w-full cursor-zoom-in overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-400"
              >
                <img
                  src={APP_SCREENSHOT_PATH}
                  alt={
                    isEn
                      ? 'Baobab desktop interface — interactive family tree, shared events, and photo/video sorting'
                      : 'Інтерфейс програми Баобаб — родинне дерево, події та сортування фото й відео'
                  }
                  referrerPolicy="no-referrer"
                  className="block h-auto w-full transition-transform duration-300 group-hover:scale-[1.01]"
                />
                <span className="pointer-events-none absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-lg border border-amber-400/40 bg-[#091126]/85 px-3 py-1.5 text-xs font-medium text-amber-200 opacity-0 backdrop-blur-sm transition-opacity duration-150 group-hover:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {isEn ? 'Click to view fullscreen' : 'Натисніть, щоб відкрити на весь екран'}
                  </span>
                </span>
              </button>
            </div>

            {/* Four Floating / Surrounding Advantage Cards */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="baobab-glass rounded-xl p-5 transition-colors hover:border-amber-400/35">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-500/12 text-amber-400">
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-50">
                      {isEn ? 'Visual' : 'Наочно'}
                    </h3>
                    <p className="mt-0.5 text-sm text-slate-300">
                      {isEn ? 'Your entire family at a glance.' : 'Уся родина як на долоні.'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="baobab-glass rounded-xl p-5 transition-colors hover:border-amber-400/35">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-500/12 text-amber-400">
                    <InfinityIcon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-50">
                      {isEn ? 'Forever' : 'Назавжди'}
                    </h3>
                    <p className="mt-0.5 text-sm text-slate-300">
                      {isEn
                        ? 'Memories easy to pass on to your children.'
                        : 'Пам’ять, яку легко передати дітям.'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="baobab-glass rounded-xl p-5 transition-colors hover:border-amber-400/35">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-500/12 text-amber-400">
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-50">
                      {isEn ? 'Private' : 'Безпечно'}
                    </h3>
                    <p className="mt-0.5 text-sm text-slate-300">
                      {isEn
                        ? 'Local archive with zero cloud risks.'
                        : 'Локальний архів без хмарних загроз.'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="baobab-glass rounded-xl p-5 transition-colors hover:border-amber-400/35">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-500/12 text-amber-400">
                    <FolderCheck className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-50">
                      {isEn ? 'Organized' : 'Упорядковано'}
                    </h3>
                    <p className="mt-0.5 text-sm text-slate-300">
                      {isEn ? 'Order across all your media files.' : 'Порядок у ваших медіафайлах.'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </SteampunkCopperFrame>
      </div>

      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={
            isEn
              ? 'Fullscreen preview of Baobab app'
              : 'Повноекранний перегляд програми Баобаб'
          }
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#040813]/90 p-4 backdrop-blur-md sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-6xl overflow-hidden rounded-2xl border border-amber-400/35 bg-[#070E20] shadow-[0_32px_90px_rgba(0,0,0,0.85)]"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label={isEn ? 'Close preview' : 'Закрити перегляд'}
              className="absolute right-3 top-3 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-slate-300/20 bg-[#0B132B]/90 text-slate-200 backdrop-blur-sm transition-colors hover:border-amber-400/60 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={APP_SCREENSHOT_PATH}
              alt={
                isEn
                  ? 'Fullscreen Baobab interface — family tree, events, and photo/video sorting'
                  : 'Повноекранний інтерфейс програми Баобаб — родинне дерево, події та сортування фото й відео'
              }
              referrerPolicy="no-referrer"
              className="max-h-[90vh] w-full object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
