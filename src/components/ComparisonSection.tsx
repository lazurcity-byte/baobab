import React from 'react';
import { Check, X, AlertTriangle } from 'lucide-react';
import { useLanguage, Language } from '../context/LanguageContext';
import { SteampunkCopperFrame } from './SteampunkCopperFrame';

interface ComparisonRow {
  criterion: string;
  cloud: { status: 'no' | 'partial' | 'yes'; note: string };
  online: { status: 'no' | 'partial' | 'yes'; note: string };
  baobab: { status: 'no' | 'partial' | 'yes'; note: string };
}

const ROWS_BY_LANG: Record<Language, ComparisonRow[]> = {
  uk: [
    {
      criterion: 'Наочність родинних зв’язків',
      cloud: { status: 'no', note: 'Лише звичайні папки' },
      online: { status: 'yes', note: 'Є онлайн-дерево' },
      baobab: { status: 'yes', note: 'Інтерактивне дерево та «Підсвітити рідню»' },
    },
    {
      criterion: 'Конфіденційність (Локальне збереження)',
      cloud: { status: 'partial', note: 'Синхронізація у хмарі' },
      online: { status: 'no', note: 'Дані на чужих серверах' },
      baobab: { status: 'yes', note: 'Повністю офлайн на вашому ПК' },
    },
    {
      criterion: 'Відсутність щомісячних платежів',
      cloud: { status: 'no', note: 'Платна підписка за гігабайти' },
      online: { status: 'no', note: 'Дорогі щорічні тарифи' },
      baobab: { status: 'yes', note: 'Разова покупка назавжди' },
    },
    {
      criterion: 'Зручне сортування тисяч файлів',
      cloud: { status: 'partial', note: 'Повільна ручна робота' },
      online: { status: 'no', note: 'Важко вантажити масиви' },
      baobab: { status: 'yes', note: 'Миттєво, без інтернету' },
    },
  ],
  en: [
    {
      criterion: 'Visual Family Connections',
      cloud: { status: 'no', note: 'Plain folders only' },
      online: { status: 'yes', note: 'Online tree available' },
      baobab: { status: 'yes', note: 'Interactive tree & “Highlight Relatives”' },
    },
    {
      criterion: 'Privacy (Local Storage)',
      cloud: { status: 'partial', note: 'Synced to the cloud' },
      online: { status: 'no', note: 'Stored on third-party servers' },
      baobab: { status: 'yes', note: '100% offline on your own PC' },
    },
    {
      criterion: 'No Monthly Subscriptions',
      cloud: { status: 'no', note: 'Ongoing fees for storage space' },
      online: { status: 'no', note: 'Expensive annual plans' },
      baobab: { status: 'yes', note: 'One-time purchase forever' },
    },
    {
      criterion: 'Fast Sorting of Thousands of Files',
      cloud: { status: 'partial', note: 'Slow manual organizing' },
      online: { status: 'no', note: 'Hard to upload large archives' },
      baobab: { status: 'yes', note: 'Instant sorting, no internet needed' },
    },
  ],
};

function StatusCell({
  status,
  note,
  highlight = false,
  isEn = false,
}: {
  status: 'no' | 'partial' | 'yes';
  note: string;
  highlight?: boolean;
  isEn?: boolean;
}) {
  return (
    <div className="flex items-start gap-2.5">
      {status === 'yes' && (
        <span
          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md ${
            highlight
              ? 'bg-amber-500 text-[#0B132B]'
              : 'bg-emerald-500/15 text-emerald-300'
          }`}
          aria-label={isEn ? 'Yes' : 'Так'}
        >
          <Check className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      )}
      {status === 'partial' && (
        <span
          className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-amber-500/15 text-amber-300"
          aria-label={isEn ? 'Partial' : 'Частково'}
        >
          <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      )}
      {status === 'no' && (
        <span
          className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-rose-500/15 text-rose-300"
          aria-label={isEn ? 'No' : 'Ні'}
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      )}
      <span
        className={`text-sm leading-snug ${
          highlight ? 'font-medium text-slate-50' : 'text-slate-300'
        }`}
      >
        {note}
      </span>
    </div>
  );
}

export function ComparisonSection() {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const rows = ROWS_BY_LANG[lang];

  return (
    <section
      id="comparison"
      className="relative z-10 border-t border-slate-300/10 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SteampunkCopperFrame>
          <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-medium text-amber-400/90">
            {isEn ? 'Comparison' : 'Порівняння підходів'}
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl">
            {isEn ? 'Why Baobab?' : 'Чому саме «Баобаб»?'}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            {isEn
              ? 'Compare three ways to preserve your family archive across key reliability and usability criteria.'
              : 'Порівняйте три способи збереження родинного архіву за ключовими критеріями надійності та зручності.'}
          </p>
        </div>

        {/* Desktop & Tablet Responsive Table */}
        <div className="mt-12 overflow-x-auto pb-2">
          <div className="baobab-glass min-w-[740px] overflow-hidden rounded-2xl">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-amber-400/15 bg-[#120a07]/85">
                  <th className="w-[26%] px-6 py-5 text-sm font-semibold text-slate-200">
                    {isEn ? 'Criterion' : 'Критерій'}
                  </th>
                  <th className="w-[23%] px-5 py-5 text-sm font-semibold text-slate-300">
                    {isEn ? 'Cloud Drives' : 'Хмарні диски'}
                    <span className="mt-0.5 block text-xs font-normal text-slate-400">
                      Google Drive, iCloud
                    </span>
                  </th>
                  <th className="w-[24%] px-5 py-5 text-sm font-semibold text-slate-300">
                    {isEn ? 'Online Genealogy' : 'Онлайн-генеалогія'}
                    <span className="mt-0.5 block text-xs font-normal text-slate-400">
                      MyHeritage, Ancestry
                    </span>
                  </th>
                  <th className="w-[27%] border-l border-t-2 border-amber-500/65 bg-amber-500/[0.09] px-6 py-5 text-sm font-semibold text-amber-200">
                    {isEn ? 'Baobab App' : 'Програма «Баобаб»'}
                    <span className="mt-0.5 block text-xs font-normal text-amber-300/80">
                      {isEn ? 'Offline for Windows' : 'Офлайн для Windows'}
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-300/10">
                {rows.map((row) => (
                  <tr
                    key={row.criterion}
                    className="transition-colors hover:bg-[#18274C]/35"
                  >
                    <td className="px-6 py-5 text-sm font-medium text-slate-100">
                      {row.criterion}
                    </td>
                    <td className="px-5 py-5">
                      <StatusCell
                        status={row.cloud.status}
                        note={row.cloud.note}
                        isEn={isEn}
                      />
                    </td>
                    <td className="px-5 py-5">
                      <StatusCell
                        status={row.online.status}
                        note={row.online.note}
                        isEn={isEn}
                      />
                    </td>
                    <td className="border-l border-amber-500/40 bg-amber-500/[0.05] px-6 py-5">
                      <StatusCell
                        status={row.baobab.status}
                        note={row.baobab.note}
                        highlight
                        isEn={isEn}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        </SteampunkCopperFrame>
      </div>
    </section>
  );
}
