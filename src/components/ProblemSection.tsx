import React from 'react';
import { FolderX, HelpCircle, GitBranch, FolderKanban, CalendarHeart } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SteampunkCopperFrame } from './SteampunkCopperFrame';

export function ProblemSection() {
  const { lang } = useLanguage();
  const isEn = lang === 'en';

  return (
    <section
      id="problem"
      className="relative z-10 border-t border-slate-300/10 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SteampunkCopperFrame>
          <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-medium text-amber-400/90">
            {isEn ? 'Problem & Solution' : 'Проблема і рішення'}
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl">
            {isEn ? 'The Illusion of Digital Preservation' : 'Ілюзія цифрового збереження'}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            {isEn
              ? 'Why thousands of files sitting in folders aren’t a real family archive yet.'
              : 'Чому тисячі файлів у ваших папках — це ще не родинний архів.'}
          </p>
        </div>

        {/* Two Problem Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Card 1: Digital Noise */}
          <div className="baobab-glass flex flex-col justify-between rounded-2xl p-6 sm:p-8">
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/12 text-amber-400">
                  <FolderX className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-semibold text-slate-50">
                  {isEn ? 'Digital Noise' : 'Цифровий шум'}
                </h3>
              </div>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                {isEn ? (
                  <>
                    Photos without captions, dates, or context quickly turn into endless{' '}
                    <code className="rounded bg-[#0B132B] px-1.5 py-0.5 font-mono text-sm text-amber-300">
                      IMG_20211121.JPG
                    </code>{' '}
                    and{' '}
                    <code className="rounded bg-[#0B132B] px-1.5 py-0.5 font-mono text-sm text-amber-300">
                      New Folder (3)
                    </code>
                    .
                  </>
                ) : (
                  <>
                    Світлини без підписів, дат та розуміння «хто це» швидко перетворюються на
                    нескінченні{' '}
                    <code className="rounded bg-[#0B132B] px-1.5 py-0.5 font-mono text-sm text-amber-300">
                      IMG_20211121.JPG
                    </code>{' '}
                    та{' '}
                    <code className="rounded bg-[#0B132B] px-1.5 py-0.5 font-mono text-sm text-amber-300">
                      New Folder (3)
                    </code>
                    .
                  </>
                )}
              </p>
            </div>

            {/* Subtle chaotic file snippet visual */}
            <div className="mt-6 space-y-2 border-t border-slate-300/10 pt-5 font-mono text-xs text-slate-400">
              <div className="flex items-center justify-between rounded-lg bg-[#0B132B]/70 px-3 py-2">
                <span>New Folder (3)\DSC04912_copy.JPG</span>
                <span className="text-slate-500">{isEn ? 'no caption' : 'без підпису'}</span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-[#0B132B]/70 px-3 py-2">
                <span>
                  {isEn
                    ? 'Phone_Photos_2\\IMG_20211121.JPG'
                    : 'Фото_з_телефону_2\\IMG_20211121.JPG'}
                </span>
                <span className="text-slate-500">{isEn ? 'who is this?' : 'хто на фото?'}</span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-[#0B132B]/70 px-3 py-2">
                <span>
                  {isEn ? 'Misc_Sort_Later\\SCAN_009.JPG' : 'Різне_розібрати_потім\\SCAN_009.JPG'}
                </span>
                <span className="text-slate-500">{isEn ? 'unknown year' : 'невідомий рік'}</span>
              </div>
            </div>
          </div>

          {/* Card 2: Loss of Context */}
          <div className="baobab-glass flex flex-col justify-between rounded-2xl p-6 sm:p-8">
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/12 text-amber-400">
                  <HelpCircle className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-semibold text-slate-50">
                  {isEn ? 'Loss of Context' : 'Втрата контексту'}
                </h3>
              </div>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                {isEn
                  ? 'Two generations later, no one remembers who is in those photos or the story behind them. Context disappears forever.'
                  : 'Через два покоління ніхто не згадає, хто зображений на цих фото і яка історія за ними стоїть. Контекст втрачається назавжди.'}
              </p>
            </div>

            {/* Subtle fading memory timeline visual */}
            <div className="mt-6 grid grid-cols-3 gap-3 border-t border-slate-300/10 pt-5 text-xs">
              <div className="rounded-lg bg-[#0B132B]/70 p-3">
                <p className="font-semibold text-slate-200">{isEn ? 'Today' : 'Сьогодні'}</p>
                <p className="mt-1 text-slate-400">
                  {isEn
                    ? 'You remember every face and occasion'
                    : 'Ви пам’ятаєте кожну людину та подію'}
                </p>
              </div>
              <div className="rounded-lg bg-[#0B132B]/55 p-3">
                <p className="font-semibold text-slate-300">
                  {isEn ? 'In 25 years' : 'Через 25 років'}
                </p>
                <p className="mt-1 text-slate-400">
                  {isEn ? 'Only a few scattered names remain' : 'Лишаються лише поодинокі імена'}
                </p>
              </div>
              <div className="rounded-lg bg-[#0B132B]/40 p-3">
                <p className="font-semibold text-slate-400">
                  {isEn ? 'For grandchildren' : 'Онукам'}
                </p>
                <p className="mt-1 text-slate-500">
                  {isEn
                    ? 'Unfamiliar faces with no story left'
                    : 'Незнайомі обличчя без жодної історії'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Transition Conclusion Plate */}
        <div className="baobab-glass-warm mt-8 rounded-2xl p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-base leading-relaxed text-slate-100 sm:text-lg">
                {isEn ? (
                  <>
                    Baobab unites three foundational memory tools in a single workspace:{' '}
                    <strong className="font-semibold text-amber-300">Genealogy Tree</strong>,{' '}
                    <strong className="font-semibold text-amber-300">Media Sorter</strong>, and{' '}
                    <strong className="font-semibold text-amber-300">
                      Memorable Dates &amp; Birthdays
                    </strong>
                    . The result is one cohesive ecosystem where every photo instantly finds its
                    hero and its place in family history.
                  </>
                ) : (
                  <>
                    «Баобаб» об’єднує три фундаментальні інструменти пам’яті в одному вікні:{' '}
                    <strong className="font-semibold text-amber-300">Генеалогічне дерево</strong>,{' '}
                    <strong className="font-semibold text-amber-300">Сортувальник медіа</strong> та{' '}
                    <strong className="font-semibold text-amber-300">
                      Пам’ятні дати та дні народження
                    </strong>
                    . Результат — єдина екосистема, де кожна фотографія миттєво знаходить свого
                    героя та своє місце в історії.
                  </>
                )}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:col-span-5">
              <div className="rounded-xl border border-amber-400/20 bg-[#0B132B]/75 p-4">
                <GitBranch className="h-5 w-5 text-amber-400" aria-hidden="true" />
                <p className="mt-2.5 text-sm font-semibold text-slate-50">
                  {isEn ? 'Genealogy Tree' : 'Генеалогічне дерево'}
                </p>
              </div>
              <div className="rounded-xl border border-amber-400/20 bg-[#0B132B]/75 p-4">
                <FolderKanban className="h-5 w-5 text-amber-400" aria-hidden="true" />
                <p className="mt-2.5 text-sm font-semibold text-slate-50">
                  {isEn ? 'Media Sorter' : 'Сортувальник медіа'}
                </p>
              </div>
              <div className="rounded-xl border border-amber-400/20 bg-[#0B132B]/75 p-4">
                <CalendarHeart className="h-5 w-5 text-amber-400" aria-hidden="true" />
                <p className="mt-2.5 text-sm font-semibold text-slate-50">
                  {isEn ? 'Memorable Dates & Birthdays' : 'Пам’ятні дати та дні народження'}
                </p>
              </div>
            </div>
            </div>
          </div>
        </SteampunkCopperFrame>
      </div>
    </section>
  );
}
