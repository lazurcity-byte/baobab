import React, { useEffect, useState } from 'react';
import {
  X,
  Download,
  CheckCircle2,
  Monitor,
  HardDrive,
  WifiOff,
  KeyRound,
  CreditCard,
  Globe,
  Smartphone,
  BookText,
  ShieldCheck,
  ExternalLink,
} from 'lucide-react';
import { BaobabLogoIcon } from './BaobabBrand';
import { useNbuLicensePrice } from '../hooks/useNbuLicensePrice';
import { useLanguage } from '../context/LanguageContext';
import { WINDOWS_DOWNLOAD_URL } from '../data/baobabData';

/* ---------- Shared Modal Backdrop Shell ---------- */
function ModalShell({
  open,
  onClose,
  title,
  subtitle,
  maxWidthClass = 'max-w-xl',
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  maxWidthClass?: string;
  children: React.ReactNode;
}) {
  const { lang } = useLanguage();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#050915]/80 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="baobab-modal-title"
      onClick={onClose}
    >
      <div
        className={`relative max-h-[92vh] w-full ${maxWidthClass} overflow-y-auto rounded-2xl border border-amber-400/25 bg-[#0E1833] p-6 shadow-[0_28px_80px_rgba(0,0,0,0.7)] sm:p-7`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-300/10 pb-4">
          <div className="flex items-center gap-3">
            <BaobabLogoIcon className="h-8 w-8 shrink-0" />
            <div>
              <h3
                id="baobab-modal-title"
                className="font-display-serif text-xl font-semibold text-slate-50"
              >
                {title}
              </h3>
              {subtitle && (
                <p className="mt-0.5 text-xs text-slate-400">{subtitle}</p>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'en' ? 'Close modal' : 'Закрити вікно'}
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-slate-300/15 bg-[#111D3A] text-slate-300 transition-colors hover:border-amber-400/50 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5">{children}</div>
      </div>
    </div>
  );
}

/* ---------- 1. Download Modal ---------- */
export function DownloadModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const [edition, setEdition] = useState<'installer' | 'portable'>('installer');
  const [downloadState, setDownloadState] = useState<'idle' | 'downloading' | 'done'>('idle');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!open) {
      setDownloadState('idle');
      setProgress(0);
    }
  }, [open]);

  useEffect(() => {
    if (downloadState !== 'downloading') return;
    const timer = window.setInterval(() => {
      setProgress((prev) => {
        const next = prev + 18;
        if (next >= 100) {
          window.clearInterval(timer);
          setDownloadState('done');
          return 100;
        }
        return next;
      });
    }, 180);
    return () => window.clearInterval(timer);
  }, [downloadState]);

  const fileName =
    edition === 'installer' ? 'Baobab_Setup_x64.exe' : 'Baobab_Portable_x64.zip';
  const fileSize =
    edition === 'installer'
      ? isEn
        ? '108 MB'
        : '108 МБ'
      : isEn
        ? '74 MB'
        : '74 МБ';

  const startSimulatedDownload = () => {
    setProgress(8);
    setDownloadState('downloading');
  };

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title={isEn ? 'Download Baobab for Windows' : 'Завантажити «Баобаб» для Windows'}
      subtitle={
        isEn
          ? 'Free trial with demo tree · Works 100% offline'
          : 'Ознайомча версія з демо-деревом · Повністю офлайн'
      }
    >
      {/* Edition Selector */}
      <div className="space-y-2.5">
        <p className="text-xs font-medium text-slate-300">
          {isEn ? 'Choose build format:' : 'Оберіть формат збірки:'}
        </p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => {
              setEdition('installer');
              setDownloadState('idle');
              setProgress(0);
            }}
            className={`cursor-pointer rounded-xl border p-4 text-left transition-colors ${
              edition === 'installer'
                ? 'border-amber-400/75 bg-[#18274C]'
                : 'border-slate-300/12 bg-[#111D3A]/65 hover:border-amber-400/35'
            }`}
          >
            <p className="text-sm font-semibold text-slate-100">
              {isEn ? 'Windows Installer (.exe)' : 'Інсталятор Windows (.exe)'}
            </p>
            <p className="mt-1 text-xs text-slate-400">
              {isEn
                ? 'Recommended · 108 MB · desktop shortcut'
                : 'Рекомендовано · 108 МБ · ярлик на робочому столі'}
            </p>
          </button>

          <button
            type="button"
            onClick={() => {
              setEdition('portable');
              setDownloadState('idle');
              setProgress(0);
            }}
            className={`cursor-pointer rounded-xl border p-4 text-left transition-colors ${
              edition === 'portable'
                ? 'border-amber-400/75 bg-[#18274C]'
                : 'border-slate-300/12 bg-[#111D3A]/65 hover:border-amber-400/35'
            }`}
          >
            <p className="text-sm font-semibold text-slate-100">
              {isEn ? 'Portable Version (.zip)' : 'Портативна версія (.zip)'}
            </p>
            <p className="mt-1 text-xs text-slate-400">
              {isEn
                ? 'No installation · 74 MB · runs even from USB'
                : 'Без встановлення · 74 МБ · запуск навіть з флешки'}
            </p>
          </button>
        </div>
      </div>

      {/* System Requirements */}
      <div className="mt-5 rounded-xl border border-slate-300/10 bg-[#0B132B]/75 p-4">
        <p className="text-xs font-semibold text-slate-200">
          {isEn ? 'System Requirements' : 'Системні вимоги'}
        </p>
        <div className="mt-3 grid grid-cols-1 gap-2.5 text-xs text-slate-300 sm:grid-cols-3">
          <div className="flex items-center gap-2">
            <Monitor className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
            <span>Windows 10 / 11 (64-bit)</span>
          </div>
          <div className="flex items-center gap-2">
            <HardDrive className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
            <span>{isEn ? '200 MB+ disk space' : 'Від 200 МБ на диску'}</span>
          </div>
          <div className="flex items-center gap-2">
            <WifiOff className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
            <span>{isEn ? 'No internet needed' : 'Інтернет не потрібен'}</span>
          </div>
        </div>
      </div>

      {/* Download Progress / Trigger */}
      <div className="mt-6">
        {downloadState === 'idle' && (
          <a
            href={WINDOWS_DOWNLOAD_URL}
            download="Baobab-1.0.0-setup.exe"
            target="_blank"
            rel="noopener noreferrer"
            onClick={startSimulatedDownload}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-3.5 text-sm font-semibold text-[#0B132B] transition-colors hover:bg-amber-400"
          >
            <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              {isEn
                ? `Start downloading ${fileName} (${fileSize})`
                : `Почати завантаження ${fileName} (${fileSize})`}
            </span>
          </a>
        )}

        {downloadState === 'downloading' && (
          <div className="rounded-xl border border-amber-400/30 bg-[#111D3A] p-4">
            <div className="flex items-center justify-between text-xs">
              <span className="font-mono text-slate-200">{fileName}</span>
              <span className="font-semibold text-amber-300 tabular-nums">
                {progress}%
              </span>
            </div>
            <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#0B132B]">
              <div
                className="h-full rounded-full bg-amber-500 transition-all duration-150"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="mt-2 text-xs text-slate-400">
              {isEn
                ? 'Preparing and downloading the Windows 64-bit installer…'
                : 'Підготовка та завантаження інсталятора для Windows 64-bit…'}
            </p>
          </div>
        )}

        {downloadState === 'done' && (
          <div className="rounded-xl border border-emerald-400/35 bg-emerald-500/10 p-4">
            <div className="flex items-start gap-3">
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400"
                aria-hidden="true"
              />
              <div>
                <p className="text-sm font-semibold text-slate-50">
                  {isEn
                    ? `Download of ${fileName} started!`
                    : `Завантаження ${fileName} розпочато!`}
                </p>
                <ol className="mt-2 list-decimal space-y-1 pl-4 text-xs leading-relaxed text-slate-300">
                  <li>
                    {isEn
                      ? 'Run the downloaded file on your Windows 10 or 11 PC.'
                      : 'Запустіть завантажений файл на вашому ПК з Windows 10 або 11.'}
                  </li>
                  <li>
                    {isEn ? (
                      <>
                        Choose the <span className="font-mono text-amber-300">FamilyArchive</span>{' '}
                        folder to store your archive.
                      </>
                    ) : (
                      <>
                        Оберіть папку <span className="font-mono text-amber-300">FamilyArchive</span>{' '}
                        для зберігання архіву.
                      </>
                    )}
                  </li>
                  <li>
                    {isEn
                      ? 'Explore the built-in demo tree or start building your own family branch.'
                      : 'Відкрийте вбудоване демо-дерево або створіть власну гілку роду.'}
                  </li>
                </ol>
                <a
                  href={WINDOWS_DOWNLOAD_URL}
                  download="Baobab-1.0.0-setup.exe"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={startSimulatedDownload}
                  className="mt-3 inline-block cursor-pointer text-xs font-medium text-amber-300 underline underline-offset-4 hover:text-amber-200"
                >
                  {isEn ? 'Download file again' : 'Завантажити файл повторно'}
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </ModalShell>
  );
}

/* ---------- 2. License Order Modal ---------- */
export function LicenseModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const { uahPrice, usdPrice } = useNbuLicensePrice();
  const [email, setEmail] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'ua_card' | 'apple_google' | 'intl'>(
    isEn ? 'intl' : 'ua_card'
  );
  const [error, setError] = useState<string | null>(null);
  const [orderSubmitted, setOrderSubmitted] = useState(false);

  useEffect(() => {
    if (!open) {
      setError(null);
      setOrderSubmitted(false);
    } else {
      setPaymentMethod(isEn ? 'intl' : 'ua_card');
    }
  }, [open, isEn]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!trimmed) {
      setError(
        isEn
          ? 'Please enter your email address to receive your license key.'
          : 'Будь ласка, введіть вашу електронну пошту для отримання ключа.'
      );
      return;
    }
    if (!emailPattern.test(trimmed)) {
      setError(
        isEn
          ? 'Please check the email format — e.g. name@gmail.com.'
          : 'Перевірте формат Email — наприклад, name@gmail.com.'
      );
      return;
    }
    setError(null);
    setOrderSubmitted(true);
  };

  const uahLabel = isEn ? `${uahPrice} UAH` : `${uahPrice} грн`;

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title={isEn ? 'Baobab Full License' : 'Повна ліцензія «Баобаб»'}
      subtitle={
        isEn
          ? `One-time payment $${usdPrice} (or ${uahPrice} UAH) · Lifetime key, no subscriptions`
          : `Разова оплата ${uahPrice} грн (або $${usdPrice}) · Довічний ключ без підписок`
      }
    >
      {orderSubmitted ? (
        <div className="space-y-5">
          <div className="rounded-xl border border-emerald-400/35 bg-emerald-500/10 p-5">
            <div className="flex items-start gap-3">
              <CheckCircle2
                className="mt-0.5 h-6 w-6 shrink-0 text-emerald-400"
                aria-hidden="true"
              />
              <div>
                <h4 className="text-base font-semibold text-slate-50">
                  {isEn ? 'Order created!' : 'Замовлення сформовано!'}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                  {isEn ? (
                    <>
                      Payment instructions and your personal license key will be sent to{' '}
                      <span className="font-semibold text-amber-300">{email}</span>.
                    </>
                  ) : (
                    <>
                      Інструкція для завершення оплати та ваш персональний ліцензійний ключ
                      будуть надіслані на{' '}
                      <span className="font-semibold text-amber-300">{email}</span>.
                    </>
                  )}
                </p>
                <p className="mt-2 font-mono text-xs text-slate-400">
                  {isEn ? 'Order ID: BB-2026-4819' : 'Номер заявки: BB-2026-4819'}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-300/12 bg-[#0B132B]/75 p-4 text-xs leading-relaxed text-slate-300">
            <p className="font-semibold text-amber-300">
              {isEn ? 'How to activate your key in Baobab:' : 'Як активувати ключ у програмі:'}
            </p>
            <ol className="mt-2 list-decimal space-y-1 pl-4">
              <li>
                {isEn
                  ? 'Open the installed Baobab app on Windows.'
                  : 'Відкрийте встановлену програму «Баобаб» на Windows.'}
              </li>
              <li>
                {isEn
                  ? 'Go to Settings → Activate License.'
                  : 'Перейдіть у меню «Налаштування → Активувати ліцензію».'}
              </li>
              <li>
                {isEn
                  ? 'Paste the key from your email — activation works completely offline.'
                  : 'Вставте отриманий ключ із листа — активація працює навіть офлайн.'}
              </li>
            </ol>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-full cursor-pointer rounded-xl bg-amber-500 px-5 py-3 text-sm font-semibold text-[#0B132B] transition-colors hover:bg-amber-400"
          >
            {isEn ? 'Return to page' : 'Повернутися на сторінку'}
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          {/* Email input */}
          <div>
            <label
              htmlFor="license-email"
              className="block text-xs font-semibold text-slate-200"
            >
              {isEn
                ? 'Email address for your license key'
                : 'Email, куди надіслати ліцензійний ключ'}
            </label>
            <input
              id="license-email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError(null);
              }}
              placeholder={isEn ? 'family.archive@gmail.com' : 'kovalenko.family@gmail.com'}
              className="mt-2 w-full rounded-xl border border-slate-300/20 bg-[#0B132B] px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400/30"
            />
            {error && (
              <p className="mt-1.5 text-xs font-medium text-rose-300">{error}</p>
            )}
          </div>

          {/* Payment Method Selector */}
          <div>
            <p className="text-xs font-semibold text-slate-200">
              {isEn
                ? 'Payment method (Worldwide & Ukraine):'
                : 'Спосіб оплати (Україна та світ):'}
            </p>
            <div className="mt-2.5 space-y-2">
              <button
                type="button"
                onClick={() => setPaymentMethod('ua_card')}
                className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-colors ${
                  paymentMethod === 'ua_card'
                    ? 'border-amber-400/75 bg-[#18274C]'
                    : 'border-slate-300/12 bg-[#111D3A]/60 hover:border-amber-400/35'
                }`}
              >
                <div className="flex items-center gap-3">
                  <CreditCard className="h-4 w-4 text-amber-400" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-medium text-slate-100">
                      {isEn
                        ? 'Ukrainian Bank Card (Monobank / Privat24)'
                        : 'Українська картка (Monobank / Privat24)'}
                    </p>
                    <p className="text-[11px] text-slate-400">
                      {isEn ? 'Pay in UAH with zero fees' : 'Оплата у гривні без комісії'}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 text-sm font-semibold text-amber-300 tabular-nums">
                  {uahLabel}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('apple_google')}
                className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-colors ${
                  paymentMethod === 'apple_google'
                    ? 'border-amber-400/75 bg-[#18274C]'
                    : 'border-slate-300/12 bg-[#111D3A]/60 hover:border-amber-400/35'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Smartphone className="h-4 w-4 text-amber-400" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-medium text-slate-100">
                      Apple Pay / Google Pay
                    </p>
                    <p className="text-[11px] text-slate-400">
                      {isEn ? 'Fast one-tap checkout' : 'Швидка оплата в один дотик'}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 text-sm font-semibold text-amber-300 tabular-nums">
                  {isEn ? `$${usdPrice}` : uahLabel}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('intl')}
                className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-colors ${
                  paymentMethod === 'intl'
                    ? 'border-amber-400/75 bg-[#18274C]'
                    : 'border-slate-300/12 bg-[#111D3A]/60 hover:border-amber-400/35'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Globe className="h-4 w-4 text-amber-400" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-medium text-slate-100">
                      {isEn
                        ? 'International Card (Visa / Mastercard)'
                        : 'Міжнародна картка (Visa / Mastercard)'}
                    </p>
                    <p className="text-[11px] text-slate-400">
                      {isEn
                        ? 'For customers worldwide (USD / EUR)'
                        : 'Для користувачів за кордоном (USD / EUR)'}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 text-sm font-semibold text-amber-300 tabular-nums">
                  ${usdPrice}
                </span>
              </button>
            </div>
          </div>

          {/* Activation Hint */}
          <div className="rounded-xl border border-slate-300/10 bg-[#0B132B]/75 p-4 text-xs leading-relaxed text-slate-300">
            <div className="flex items-center gap-2 font-semibold text-slate-100">
              <ShieldCheck className="h-4 w-4 text-amber-400" aria-hidden="true" />
              <span>
                {isEn
                  ? 'How do I activate the key in Baobab?'
                  : 'Як активувати ключ у програмі «Баобаб»?'}
              </span>
            </div>
            <p className="mt-1.5 text-slate-400">
              {isEn
                ? 'Open the app → Settings → Activate License → paste the key from your email. Verification works locally with no cloud lock-in.'
                : 'Відкрийте програму → «Налаштування» → «Активувати ліцензію» → вставте ключ із листа. Перевірка ключа працює локально, без прив’язки до хмари.'}
            </p>
          </div>

          <button
            type="submit"
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-3.5 text-sm font-semibold text-[#0B132B] transition-colors hover:bg-amber-400"
          >
            <KeyRound className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              {isEn ? 'Proceed to Payment · ' : 'Перейти до оплати · '}
              {paymentMethod === 'intl' || (isEn && paymentMethod === 'apple_google')
                ? `$${usdPrice}`
                : uahLabel}
            </span>
          </button>
        </form>
      )}
    </ModalShell>
  );
}

/* ---------- 3. Official PDF User Guide Modal ---------- */
const MANUAL_PDF_UK = '/assets/aistudio/Baobab_Manual_UK_4p.pdf';
const MANUAL_PDF_EN = '/assets/aistudio/Baobab_Manual_EN_a7638c41.pdf';

export function GuideModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const pdfPath = isEn ? MANUAL_PDF_EN : MANUAL_PDF_UK;
  const downloadFileName = isEn ? 'Baobab_Manual_EN.pdf' : 'Baobab_Manual_UK.pdf';

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title={isEn ? 'Baobab User Manual' : 'Інструкція користувача «Баобаб»'}
      subtitle={
        isEn
          ? 'Baobab · Reference Guide to Controls & Workflows (PDF, 2 pages)'
          : 'ПЗ «Баобаб» · Довідник елементів інтерфейсу та функцій (PDF, 4 стор.)'
      }
      maxWidthClass="max-w-4xl"
    >
      <div className="space-y-4">
        <div className="overflow-hidden rounded-xl border border-slate-300/15 bg-white shadow-[0_14px_40px_rgba(0,0,0,0.45)]">
          <iframe
            key={pdfPath}
            src={`${pdfPath}#view=FitH`}
            title={
              isEn
                ? 'Baobab User Manual (PDF)'
                : 'Інструкція користувача ПЗ Баобаб (PDF)'
            }
            className="block h-[62vh] min-h-[400px] w-full border-0 bg-white"
          />
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <a
            href={pdfPath}
            download={downloadFileName}
            className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-sm font-semibold text-[#0B132B] transition-colors hover:bg-amber-400"
          >
            <BookText className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              {isEn
                ? 'Download User Manual (.pdf)'
                : 'Завантажити інструкцію на ПК (.pdf)'}
            </span>
          </a>
          <a
            href={pdfPath}
            target="_blank"
            rel="noopener noreferrer"
            className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-amber-400/35 bg-[#111D3A]/80 px-5 py-3 text-sm font-semibold text-slate-100 transition-colors hover:border-amber-400/70 hover:bg-[#18274C]"
          >
            <ExternalLink className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
            <span>
              {isEn ? 'Open PDF in new tab' : 'Відкрити PDF у новій вкладці'}
            </span>
          </a>
        </div>
      </div>
    </ModalShell>
  );
}
