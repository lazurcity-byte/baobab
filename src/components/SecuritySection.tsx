import React, { useState } from 'react';
import {
  HardDrive,
  ShieldCheck,
  Lock,
  Unlock,
  Folder,
  FileJson,
  Printer,
  Share2,
  DatabaseBackup,
  ShieldBan,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SteampunkCopperFrame } from './SteampunkCopperFrame';

export function SecuritySection() {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const [readOnlyLock, setReadOnlyLock] = useState<boolean>(true);

  return (
    <section
      id="security"
      className="relative z-10 border-t border-slate-300/10 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-medium text-amber-400/90">
            {isEn ? 'Security & Control' : 'Безпека та контроль'}
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl">
            {isEn
              ? 'Absolute Control: Your Data Belongs Only to You'
              : 'Абсолютний контроль: Ваші дані належать лише вам'}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            {isEn
              ? 'Fundamental safety of an offline desktop app. No leaks, no subscriptions.'
              : 'Фундаментальна безпека офлайн-програми. Ніяких витоків, ніяких підписок.'}
          </p>
        </div>

        {/* Two Security Columns */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Column 1: Physical Control */}
          <SteampunkCopperFrame compact contentClassName="justify-between">
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/12 text-amber-400">
                  <HardDrive className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-semibold text-slate-50">
                  {isEn ? 'Physical Control' : 'Фізичний контроль'}
                </h3>
              </div>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                {isEn ? (
                  <>
                    All personal folders and the{' '}
                    <code className="rounded bg-[#0B132B] px-1.5 py-0.5 font-mono text-sm text-amber-300">
                      .baobab-archive.json
                    </code>{' '}
                    database file live directly on your own drive inside{' '}
                    <code className="rounded bg-[#0B132B] px-1.5 py-0.5 font-mono text-sm text-amber-300">
                      FamilyArchive
                    </code>
                    .
                  </>
                ) : (
                  <>
                    Усі папки людей та файл бази{' '}
                    <code className="rounded bg-[#0B132B] px-1.5 py-0.5 font-mono text-sm text-amber-300">
                      .baobab-archive.json
                    </code>{' '}
                    лежать прямо на вашому диску{' '}
                    <code className="rounded bg-[#0B132B] px-1.5 py-0.5 font-mono text-sm text-amber-300">
                      FamilyArchive
                    </code>
                    .
                  </>
                )}
              </p>
            </div>

            {/* Clean Disk Structure Visualization */}
            <div className="mt-6 rounded-xl border border-slate-300/10 bg-[#0B132B]/80 p-4 font-mono text-xs text-slate-300">
              <div className="flex items-center gap-2 font-semibold text-amber-300">
                <Folder className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>D:\FamilyArchive\</span>
              </div>
              <div className="mt-2.5 space-y-2 pl-5">
                <div className="flex items-center justify-between gap-2 text-slate-200">
                  <span className="flex items-center gap-2">
                    <FileJson className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                    .baobab-archive.json
                  </span>
                  <span className="text-slate-500">
                    {isEn ? 'tree database' : 'база зв’язків'}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 text-slate-300">
                  <span className="flex items-center gap-2">
                    <Folder className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                    {isEn ? '01_Kovalenko_Petro_1938\\' : '01_Коваленко_Петро_1938\\'}
                  </span>
                  <span className="text-slate-500 tabular-nums">
                    {isEn ? '48 photos' : '48 фото'}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 text-slate-300">
                  <span className="flex items-center gap-2">
                    <Folder className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                    {isEn ? '02_Kovalenko_Halyna_1941\\' : '02_Коваленко_Галина_1941\\'}
                  </span>
                  <span className="text-slate-500 tabular-nums">
                    {isEn ? '74 photos' : '74 фото'}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 text-slate-300">
                  <span className="flex items-center gap-2">
                    <Folder className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                    AutoBackups\
                  </span>
                  <span className="text-slate-500">
                    {isEn ? 'daily backups' : 'резервні копії'}
                  </span>
                </div>
              </div>
            </div>
          </SteampunkCopperFrame>

          {/* Column 2: Software Protection */}
          <SteampunkCopperFrame compact contentClassName="justify-between">
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/12 text-amber-400">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-semibold text-slate-50">
                  {isEn ? 'Software Protection' : 'Програмний захист'}
                </h3>
              </div>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                {isEn ? (
                  <>
                    <strong className="font-semibold text-amber-300">Real protection:</strong> the
                    app is strictly prevented from deleting files from your computer — it only
                    moves them, so your photos and videos can never vanish. Includes Read-Only
                    Lock mode against accidental edits, daily auto-backups, sharing your tree with
                    relatives without heavy media files, and high-resolution PNG/PDF export for
                    printing a large wall poster.
                  </>
                ) : (
                  <>
                    <strong className="font-semibold text-amber-300">Реальний захист:</strong>{' '}
                    програмі заборонено видаляти файли з комп’ютера — тільки переміщення, отже
                    ваші фото й відео нікуди не зникнуть. Режим «Тільки перегляд (замок)» від
                    випадкових змін у самій програмі, авто-бекапи, передача дерева рідним без
                    медіафайлів та експорт у високій якості (PNG/PDF) для друку великого родинного
                    плаката на стіну.
                  </>
                )}
              </p>
            </div>

            {/* Interactive Lock Switch + Key Protections */}
            <div className="mt-6 space-y-3">
              <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-300/10 bg-[#0B132B]/80 px-4 py-3.5">
                <div className="flex items-center gap-3">
                  {readOnlyLock ? (
                    <Lock className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                  ) : (
                    <Unlock className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                  )}
                  <div>
                    <p className="text-xs font-semibold text-slate-100">
                      {isEn
                        ? 'Read-Only Lock Mode'
                        : 'Режим «Тільки перегляд (замок)»'}
                    </p>
                    <p className="text-[11px] text-slate-400">
                      {readOnlyLock
                        ? isEn
                          ? 'Enabled — safe to hand the archive to kids or guests'
                          : 'Увімкнено — безпечно давати архів дітям чи гостям'
                        : isEn
                          ? 'Disabled — editing cards and connections is allowed'
                          : 'Вимкнено — дозволено редагування карток та зв’язків'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={readOnlyLock}
                  onClick={() => setReadOnlyLock((prev) => !prev)}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                    readOnlyLock ? 'bg-amber-500' : 'bg-slate-600'
                  }`}
                >
                  <span className="sr-only">
                    {isEn ? 'Toggle Read-Only Lock mode' : 'Перемкнути режим Замок'}
                  </span>
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-[#0B132B] transition-transform ${
                      readOnlyLock ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <div className="rounded-xl border border-amber-400/25 bg-amber-500/[0.06] p-3">
                  <ShieldBan className="h-4 w-4 text-amber-400" aria-hidden="true" />
                  <p className="mt-2 font-medium text-slate-100">
                    {isEn ? 'No deleting files from PC' : 'Заборона на видалення файлів з ПК'}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-300/10 bg-[#0B132B]/65 p-3">
                  <DatabaseBackup className="h-4 w-4 text-amber-400" aria-hidden="true" />
                  <p className="mt-2 font-medium text-slate-200">
                    {isEn ? 'Auto-backups' : 'Авто-бекапи'}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-300/10 bg-[#0B132B]/65 p-3">
                  <Share2 className="h-4 w-4 text-amber-400" aria-hidden="true" />
                  <p className="mt-2 font-medium text-slate-200">
                    {isEn ? 'Easy sharing' : 'Легка передача'}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-300/10 bg-[#0B132B]/65 p-3">
                  <Printer className="h-4 w-4 text-amber-400" aria-hidden="true" />
                  <p className="mt-2 font-medium text-slate-200">
                    {isEn ? 'PNG / PDF Print' : 'Друк PNG / PDF'}
                  </p>
                </div>
              </div>
            </div>
          </SteampunkCopperFrame>
        </div>

        {/* Accent Statement Plate */}
        <SteampunkCopperFrame
          variant="warm"
          className="mt-8"
          contentClassName="text-center"
        >
          <blockquote className="mx-auto max-w-4xl font-display-serif text-xl font-medium leading-relaxed text-amber-100 sm:text-2xl">
            {isEn
              ? '“Your legacy won’t disappear if you forget to renew a cloud subscription, and it will never end up in corporate hands. It stays safely on your own hard drive.”'
              : '«Ваша спадщина не зникне, якщо ви забудете оплатити хмарну підписку, і не потрапить до рук корпорацій. Вона надійно лежить на вашому жорсткому диску.»'}
          </blockquote>
        </SteampunkCopperFrame>
      </div>
    </section>
  );
}
