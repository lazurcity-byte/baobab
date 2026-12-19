import React, { useEffect, useState } from 'react';
import {
  GitBranch,
  Focus,
  BookOpen,
  CalendarHeart,
  Users,
  Search,
  Check,
  Camera,
  Maximize2,
  X,
} from 'lucide-react';
import { ARCHIVE_IMAGES } from '../data/baobabData';
import { ResilientImage } from './BaobabBrand';
import { useLanguage, Language } from '../context/LanguageContext';
import { SteampunkCopperFrame } from './SteampunkCopperFrame';

const HIGHLIGHT_FAMILY_SCREENSHOT =
  '/assets/aistudio/______________2026-12-18_151129_3cf7f340.png';
const PROFILE_SCREENSHOT =
  '/assets/aistudio/______________2026-12-18_152529_305c7d9d.png';
const CALENDAR_DATES_SCREENSHOT =
  '/assets/aistudio/______________2026-12-18_151426_ca2004eb.png';
const KINSHIP_SCREENSHOT =
  '/assets/aistudio/______________2026-12-18_153323_4a5290d5.png';
const SEARCH_SCREENSHOT =
  '/assets/aistudio/______________2026-12-18_154016_f14a0cac.png';

type FeatureTabId = 'tree' | 'focus' | 'profiles' | 'calendar' | 'kinship' | 'search';

interface FeatureTabMeta {
  id: FeatureTabId;
  index: string;
  shortTitle: string;
  title: string;
  subtitle: string;
  points: string[];
  icon: React.ComponentType<{ className?: string }>;
}

const FEATURE_TABS_BY_LANG: Record<Language, FeatureTabMeta[]> = {
  uk: [
    {
      id: 'tree',
      index: '01',
      shortTitle: 'Родинні зв’язки',
      title: 'Картографування ваших родинних зв’язків',
      subtitle: 'Інтерактивне дерево, де історія оживає в один клік.',
      points: [
        'Чітка ієрархія (батьки, діти, подружжя — програма сама будує правильну геометрію)',
        'Компактна інформація (роки життя, статус, місце проживання)',
        'Спільні спогади (окремі блоки для весіль та спільних подорожей)',
      ],
      icon: GitBranch,
    },
    {
      id: 'focus',
      index: '02',
      shortTitle: 'Підсвітити рідню',
      title: 'Підсвітити рідню: Історія однієї лінії',
      subtitle: 'Як не загубитися, коли ваша родина налічує сотні осіб.',
      points: [
        'Ізоляція шуму в один клік',
        'Ідеально для показу дитині її прямих предків',
        'Когнітивна легкість при дослідженні роду',
      ],
      icon: Focus,
    },
    {
      id: 'profiles',
      index: '03',
      shortTitle: 'Живі профілі',
      title: 'Живі профілі: Історії замість сухих дат',
      subtitle:
        'Зберігайте не лише обличчя, але й характер, звички та голос ваших рідних.',
      points: [
        'Запис дівочих прізвищ, місць народження та контактів',
        'Прив’язка всіх життєвих етапів до одного досьє',
        'Простір для текстових спогадів, жартів та улюблених цитат',
      ],
      icon: BookOpen,
    },
    {
      id: 'calendar',
      index: '04',
      shortTitle: 'Календар пам’яті',
      title: 'Календар пам’яті: Архів, що живе разом з вами',
      subtitle: 'Підтримуйте зв’язок з живими і вшановуйте пам’ять тих, хто пішов.',
      points: [
        'Автоматичний підрахунок віку живих родичів',
        'Фільтрація дат на найближчі 60 днів або по місяцях',
        'Делікатні нагадування про річниці та дні пам’яті',
      ],
      icon: CalendarHeart,
    },
    {
      id: 'kinship',
      index: '05',
      shortTitle: 'Спорідненість',
      title: 'Спорідненість: Дізнайтесь, ким доводиться вам родич',
      subtitle: 'Дізнайтесь, ким доводиться вам родич, навіть через кілька поколінь.',
      points: [
        'Миттєвий пошук ступеня спорідненості між будь-якими двома людьми в дереві',
        'Визначення спільного предка та покрокового ланцюжка зв’язків',
        'Візуальне підсвічування родинного шляху прямо на дереві',
      ],
      icon: Users,
    },
    {
      id: 'search',
      index: '06',
      shortTitle: 'Пошук',
      title: 'Пошук по всьому дереву',
      subtitle: 'Пошук по всьому дереву за прізвищем, населеним пунктом, ім’ям чи роком.',
      points: [
        'Миттєвий пошук за прізвищем (включно з дівочим), ім’ям, населеним пунктом або роком',
        'Підсвічування всіх знайдених родичів одночасно прямо на схемі дерева',
        'Швидкий перехід між збігами з точним лічильником результатів',
      ],
      icon: Search,
    },
  ],
  en: [
    {
      id: 'tree',
      index: '01',
      shortTitle: 'Family Connections',
      title: 'Mapping Your Family Connections',
      subtitle: 'An interactive family tree where history comes alive in a single click.',
      points: [
        'Clear hierarchy (parents, children, spouses — Baobab builds clean geometry automatically)',
        'Compact cards (life dates, status, city or town)',
        'Shared memories (dedicated event cards for weddings and family trips)',
      ],
      icon: GitBranch,
    },
    {
      id: 'focus',
      index: '02',
      shortTitle: 'Highlight Relatives',
      title: 'Highlight Relatives: The Story of One Bloodline',
      subtitle: 'Never lose your bearings even when your tree spans hundreds of people.',
      points: [
        'Cut out visual noise in one click',
        'Perfect for showing a child their direct ancestors',
        'Effortless clarity while exploring your roots',
      ],
      icon: Focus,
    },
    {
      id: 'profiles',
      index: '03',
      shortTitle: 'Living Profiles',
      title: 'Living Profiles: Stories Instead of Dry Dates',
      subtitle:
        'Preserve not just faces, but the character, habits, and voice of your loved ones.',
      points: [
        'Record maiden names, birthplaces, and contact details',
        'Link every life milestone and photo album to one rich profile',
        'Dedicated space for stories, family jokes, and favorite quotes',
      ],
      icon: BookOpen,
    },
    {
      id: 'calendar',
      index: '04',
      shortTitle: 'Memory Calendar',
      title: 'Memory Calendar: An Archive That Lives With You',
      subtitle: 'Stay close to the living and honor the memory of those who passed.',
      points: [
        'Automatic age calculation for living relatives',
        'Filter upcoming dates for the next 60 days or by month',
        'Thoughtful reminders for anniversaries and remembrance days',
      ],
      icon: CalendarHeart,
    },
    {
      id: 'kinship',
      index: '05',
      shortTitle: 'Kinship',
      title: 'Kinship: Discover How Any Relative Is Related to You',
      subtitle: 'Instantly find out how two family members are related, even generations apart.',
      points: [
        'Instant relationship lookup between any two people on your tree',
        'Identifies the common ancestor and step-by-step connection chain',
        'Visually highlights the exact kinship path right across the tree',
      ],
      icon: Users,
    },
    {
      id: 'search',
      index: '06',
      shortTitle: 'Search',
      title: 'Search Across the Entire Tree',
      subtitle: 'Search your whole family tree by surname, town, first name, or year.',
      points: [
        'Instant lookup by surname (including maiden name), first name, town, or year',
        'Highlights every matching relative simultaneously on the tree canvas',
        'Jump quickly between matches with an exact result counter',
      ],
      icon: Search,
    },
  ],
};

export function FeaturesSection() {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const [activeTab, setActiveTab] = useState<FeatureTabId>('tree');
  const [selectedMemoryEvent, setSelectedMemoryEvent] = useState<'wedding' | 'trip'>('wedding');
  const [zoomedScreenshot, setZoomedScreenshot] = useState<{
    src: string;
    alt: string;
  } | null>(null);

  useEffect(() => {
    if (!zoomedScreenshot) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomedScreenshot(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomedScreenshot]);

  const featureTabs = FEATURE_TABS_BY_LANG[lang];
  const currentFeature =
    featureTabs.find((t) => t.id === activeTab) ?? featureTabs[0];
  const isScreenshotTab =
    activeTab === 'focus' ||
    activeTab === 'profiles' ||
    activeTab === 'calendar' ||
    activeTab === 'kinship' ||
    activeTab === 'search';

  const zoomHint = isEn ? 'Enlarge screenshot' : 'Збільшити скріншот';

  return (
    <section
      id="features"
      className="relative z-10 border-t border-slate-300/10 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SteampunkCopperFrame>
          {/* Heading */}
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-amber-400/90">
            {isEn ? 'Key Features' : 'Ключові можливості'}
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl">
            {isEn
              ? 'Six tools for your family archive'
              : 'Шість інструментів вашого родинного архіву'}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            {isEn
              ? 'Choose a tab below to explore Baobab’s core tools right on the page.'
              : 'Оберіть розділ нижче, щоб ознайомитися з можливостями програми «Баобаб» просто на сторінці.'}
          </p>
        </div>

        {/* Interactive Feature Tabs Bar */}
        <div
          role="tablist"
          aria-label={isEn ? 'Baobab key features' : 'Ключові можливості Баобаб'}
          className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
        >
          {featureTabs.map((tab) => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab.id)}
                className={`flex cursor-pointer items-center gap-3.5 rounded-xl border px-4 py-3.5 text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                  isSelected
                    ? 'border-amber-400/70 bg-[#18274C]/90 text-slate-50 shadow-[0_10px_30px_rgba(245,158,11,0.12)]'
                    : 'border-slate-300/10 bg-[#111D3A]/55 text-slate-300 hover:border-amber-400/35 hover:bg-[#111D3A]/90'
                }`}
              >
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                    isSelected
                      ? 'bg-amber-500 text-[#0B132B]'
                      : 'bg-amber-500/12 text-amber-400'
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-amber-400/85 tabular-nums">
                    {tab.index}.
                  </p>
                  <p className="truncate text-sm font-semibold">{tab.shortTitle}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Feature Detail + Interactive Stage */}
        <div className="baobab-glass mt-6 grid grid-cols-1 items-stretch gap-8 rounded-2xl p-6 sm:p-8 lg:grid-cols-12 lg:p-10">
          {/* Left Explanation Column */}
          <div className="flex flex-col justify-center lg:col-span-5">
            <p className="text-sm font-medium text-amber-400 tabular-nums">
              {isEn
                ? `Feature ${currentFeature.index} of 06`
                : `Можливість ${currentFeature.index} з 06`}
            </p>
            <h3 className="mt-2 font-display-serif text-2xl font-semibold leading-snug text-slate-50 sm:text-3xl">
              {currentFeature.title}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              {currentFeature.subtitle}
            </p>

            <ul className="mt-6 space-y-3.5">
              {currentFeature.points.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-sm leading-relaxed text-slate-200"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-amber-500/15 text-amber-400">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Interactive Live Preview / Real Screenshot */}
          <div
            className={`flex flex-col justify-center overflow-hidden rounded-xl border border-slate-300/12 lg:col-span-7 ${
              isScreenshotTab ? 'bg-[#070E20] p-0' : 'bg-[#0B132B]/85 p-5 sm:p-6'
            }`}
          >
            {activeTab === 'tree' && (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300/10 pb-3.5">
                  <span className="text-xs font-medium text-slate-300">
                    {isEn ? 'Shared events on a tree branch' : 'Спільні події на гілці дерева'}
                  </span>
                  <div className="flex items-center gap-1.5 rounded-lg bg-[#111D3A] p-1">
                    <button
                      type="button"
                      onClick={() => setSelectedMemoryEvent('wedding')}
                      className={`cursor-pointer whitespace-nowrap rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                        selectedMemoryEvent === 'wedding'
                          ? 'bg-amber-500 text-[#0B132B]'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {isEn ? 'Wedding 1994' : 'Весілля 1994'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedMemoryEvent('trip')}
                      className={`cursor-pointer whitespace-nowrap rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                        selectedMemoryEvent === 'trip'
                          ? 'bg-amber-500 text-[#0B132B]'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {isEn ? 'Carpathians 2023' : 'Карпати 2023'}
                    </button>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-12">
                  <div className="aspect-[4/3] overflow-hidden rounded-xl border border-amber-400/25 sm:col-span-6">
                    <ResilientImage
                      src={
                        selectedMemoryEvent === 'wedding'
                          ? ARCHIVE_IMAGES.wedding
                          : ARCHIVE_IMAGES.carpathians
                      }
                      alt={
                        selectedMemoryEvent === 'wedding'
                          ? isEn
                            ? 'Andriy and Oksana’s wedding in 1994'
                            : 'Весілля Андрія та Оксани у 1994 році'
                          : isEn
                            ? 'Family trip to the Carpathians in 2023'
                            : 'Сімейна подорож у Карпати в 2023 році'
                      }
                    />
                  </div>
                  <div className="flex flex-col justify-between sm:col-span-6">
                    <div>
                      <p className="text-xs font-medium text-amber-400">
                        {selectedMemoryEvent === 'wedding'
                          ? isEn
                            ? 'August 14, 1994 · Poltava'
                            : '14 серпня 1994 · Полтава'
                          : isEn
                            ? 'July 9, 2023 · Carpathians'
                            : '9 липня 2023 · Карпати'}
                      </p>
                      <h4 className="mt-1 text-base font-semibold text-slate-50">
                        {selectedMemoryEvent === 'wedding'
                          ? isEn
                            ? 'Andriy & Oksana’s Wedding in the Family Garden'
                            : 'Весілля Андрія та Оксани у родинному саду'
                          : isEn
                            ? 'Grand Family Reunion Across Three Generations'
                            : 'Велика родинна зустріч трьох поколінь'}
                      </h4>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                        {selectedMemoryEvent === 'wedding'
                          ? isEn
                            ? 'Celebrated beneath the old apple tree in Grandpa Petro’s yard, with relatives arriving from Poltava and Lviv.'
                            : 'Святкували під старою яблунею на подвір’ї дідуся Петра. Зібралися родичі з Полтавщини та Львова.'
                          : isEn
                            ? 'Climbed up to the mountain meadow at sunset. Grandma Halyna saw the Carpathians for the first time with her granddaughter Sofiyka.'
                            : 'Піднялися разом на полонину на заході сонця. Бабуся Галина вперше побачила Карпати разом з онукою Софійкою.'}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center gap-2 border-t border-slate-300/10 pt-3 text-xs text-slate-400">
                      <Camera className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                      <span className="tabular-nums">
                        {selectedMemoryEvent === 'wedding'
                          ? isEn
                            ? 'Linked to 6 profiles · 34 photos'
                            : 'Пов’язано з 6 профілями · 34 світлини'
                          : isEn
                            ? 'Linked to 5 profiles · 82 photos'
                            : 'Пов’язано з 5 профілями · 82 світлини'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'focus' && (
              <button
                type="button"
                onClick={() =>
                  setZoomedScreenshot({
                    src: HIGHLIGHT_FAMILY_SCREENSHOT,
                    alt: isEn
                      ? 'Highlight Relatives mode in Baobab — isolating a direct ancestral line'
                      : 'Режим «Підсвітити рідню» у програмі Баобаб — виділення прямої лінії предків',
                  })
                }
                aria-label={
                  isEn
                    ? 'Enlarge Highlight Relatives screenshot'
                    : 'Розгорнути скріншот режиму Підсвітити рідню'
                }
                className="group relative block h-full w-full cursor-zoom-in overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-400"
              >
                <img
                  src={HIGHLIGHT_FAMILY_SCREENSHOT}
                  alt={
                    isEn
                      ? 'Highlight Relatives mode in Baobab — isolating a direct ancestral line'
                      : 'Режим «Підсвітити рідню» у програмі Баобаб — виділення прямої лінії предків'
                  }
                  referrerPolicy="no-referrer"
                  className="block h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.015]"
                />
                <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg border border-amber-400/40 bg-[#091126]/85 px-3 py-1.5 text-xs font-medium text-amber-200 opacity-0 backdrop-blur-sm transition-opacity duration-150 group-hover:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{zoomHint}</span>
                </span>
              </button>
            )}

            {activeTab === 'profiles' && (
              <button
                type="button"
                onClick={() =>
                  setZoomedScreenshot({
                    src: PROFILE_SCREENSHOT,
                    alt: isEn
                      ? 'Living Profiles relative form window in Baobab'
                      : 'Вікно анкети родича «Живі профілі» у програмі Баобаб',
                  })
                }
                aria-label={
                  isEn
                    ? 'Enlarge Living Profiles screenshot'
                    : 'Розгорнути скріншот вікна Живі профілі'
                }
                className="group relative block h-full w-full cursor-zoom-in overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-400"
              >
                <img
                  src={PROFILE_SCREENSHOT}
                  alt={
                    isEn
                      ? 'Living Profiles relative form window in Baobab'
                      : 'Вікно анкети родича «Живі профілі» у програмі Баобаб'
                  }
                  referrerPolicy="no-referrer"
                  className="block h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.015]"
                />
                <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg border border-amber-400/40 bg-[#091126]/85 px-3 py-1.5 text-xs font-medium text-amber-200 opacity-0 backdrop-blur-sm transition-opacity duration-150 group-hover:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{zoomHint}</span>
                </span>
              </button>
            )}

            {activeTab === 'calendar' && (
              <button
                type="button"
                onClick={() =>
                  setZoomedScreenshot({
                    src: CALENDAR_DATES_SCREENSHOT,
                    alt: isEn
                      ? 'Memorable Dates and Birthdays calendar window in Baobab'
                      : 'Вікно «Пам’ятні дати та дні народження» у програмі Баобаб',
                  })
                }
                aria-label={
                  isEn
                    ? 'Enlarge Memory Calendar screenshot'
                    : 'Розгорнути скріншот вікна Пам’ятні дати та дні народження'
                }
                className="group relative block h-full w-full cursor-zoom-in overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-400"
              >
                <img
                  src={CALENDAR_DATES_SCREENSHOT}
                  alt={
                    isEn
                      ? 'Memorable Dates and Birthdays calendar window in Baobab'
                      : 'Вікно «Пам’ятні дати та дні народження» у програмі Баобаб'
                  }
                  referrerPolicy="no-referrer"
                  className="block h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.015]"
                />
                <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg border border-amber-400/40 bg-[#091126]/85 px-3 py-1.5 text-xs font-medium text-amber-200 opacity-0 backdrop-blur-sm transition-opacity duration-150 group-hover:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{zoomHint}</span>
                </span>
              </button>
            )}

            {activeTab === 'kinship' && (
              <button
                type="button"
                onClick={() =>
                  setZoomedScreenshot({
                    src: KINSHIP_SCREENSHOT,
                    alt: isEn
                      ? 'Kinship tool in Baobab — discovering family relationship and common ancestor'
                      : 'Інструмент «Спорідненість» у програмі Баобаб — визначення ступеня спорідненості та спільного предка',
                  })
                }
                aria-label={
                  isEn
                    ? 'Enlarge Kinship screenshot'
                    : 'Розгорнути скріншот інструменту Спорідненість'
                }
                className="group relative block h-full w-full cursor-zoom-in overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-400"
              >
                <img
                  src={KINSHIP_SCREENSHOT}
                  alt={
                    isEn
                      ? 'Kinship tool in Baobab — discovering family relationship and common ancestor'
                      : 'Інструмент «Спорідненість» у програмі Баобаб — визначення ступеня спорідненості та спільного предка'
                  }
                  referrerPolicy="no-referrer"
                  className="block h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.015]"
                />
                <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg border border-amber-400/40 bg-[#091126]/85 px-3 py-1.5 text-xs font-medium text-amber-200 opacity-0 backdrop-blur-sm transition-opacity duration-150 group-hover:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{zoomHint}</span>
                </span>
              </button>
            )}

            {activeTab === 'search' && (
              <button
                type="button"
                onClick={() =>
                  setZoomedScreenshot({
                    src: SEARCH_SCREENSHOT,
                    alt: isEn
                      ? 'Full tree search in Baobab by surname, name, or location'
                      : 'Пошук по всьому дереву у програмі Баобаб за прізвищем, іменем або населеним пунктом',
                  })
                }
                aria-label={
                  isEn ? 'Enlarge Search screenshot' : 'Розгорнути скріншот пошуку по дереву'
                }
                className="group relative block h-full w-full cursor-zoom-in overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-400"
              >
                <img
                  src={SEARCH_SCREENSHOT}
                  alt={
                    isEn
                      ? 'Full tree search in Baobab by surname, name, or location'
                      : 'Пошук по всьому дереву у програмі Баобаб за прізвищем, іменем або населеним пунктом'
                  }
                  referrerPolicy="no-referrer"
                  className="block h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.015]"
                />
                <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg border border-amber-400/40 bg-[#091126]/85 px-3 py-1.5 text-xs font-medium text-amber-200 opacity-0 backdrop-blur-sm transition-opacity duration-150 group-hover:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{zoomHint}</span>
                </span>
              </button>
            )}
          </div>
        </div>
        </SteampunkCopperFrame>
      </div>

      {/* Fullscreen Lightbox for Feature Screenshots */}
      {zoomedScreenshot && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={zoomedScreenshot.alt}
          onClick={() => setZoomedScreenshot(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#040813]/90 p-4 backdrop-blur-md sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-6xl overflow-hidden rounded-2xl border border-amber-400/35 bg-[#070E20] shadow-[0_32px_90px_rgba(0,0,0,0.85)]"
          >
            <button
              type="button"
              onClick={() => setZoomedScreenshot(null)}
              aria-label={isEn ? 'Close preview' : 'Закрити перегляд'}
              className="absolute right-3 top-3 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-slate-300/20 bg-[#0B132B]/90 text-slate-200 backdrop-blur-sm transition-colors hover:border-amber-400/60 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={zoomedScreenshot.src}
              alt={zoomedScreenshot.alt}
              referrerPolicy="no-referrer"
              className="max-h-[90vh] w-full object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
