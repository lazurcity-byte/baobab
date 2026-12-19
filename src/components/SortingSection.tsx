import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckSquare,
  Square,
  RotateCcw,
  Undo2,
  Sparkles,
  FolderCheck,
  FolderOpen,
  GripVertical,
  MousePointerClick,
  Minus,
  Plus,
} from 'lucide-react';
import { INITIAL_SORT_PHOTOS, SortablePhotoItem } from '../data/baobabData';
import { ResilientImage } from './BaobabBrand';
import { useLanguage } from '../context/LanguageContext';
import { SteampunkCopperFrame } from './SteampunkCopperFrame';

const SORTER_SCREENSHOT =
  '/assets/aistudio/______________2026-12-18_155114_3ff30ddf.png';

interface TreeDropCell {
  id: string;
  name: string;
  nameEn: string;
  folder: string;
  kind: 'person' | 'event';
  left: number;
  top: number;
  width: number;
  height: number;
}

const TREE_DROP_CELLS: TreeDropCell[] = [
  // Row 1 (Gen 1)
  { id: 'stepan', name: 'Степан Калиновський', nameEn: 'Stepan Kalynovskyi', folder: 'Степан_Калиновський', kind: 'person', left: 6.0, top: 43.1, width: 4.5, height: 4.3 },
  { id: 'hanna', name: 'Ганна Калиновська', nameEn: 'Hanna Kalynovska', folder: 'Ганна_Калиновська', kind: 'person', left: 10.6, top: 43.1, width: 4.5, height: 4.3 },
  { id: 'mykhailo', name: 'Михайло Дорошенко', nameEn: 'Mykhailo Doroshenko', folder: 'Михайло_Дорошенко', kind: 'person', left: 15.2, top: 43.1, width: 4.5, height: 4.3 },
  { id: 'kateryna', name: 'Катерина Дорошенко', nameEn: 'Kateryna Doroshenko', folder: 'Катерина_Дорошенко', kind: 'person', left: 19.8, top: 43.1, width: 4.5, height: 4.3 },

  // Row 2 (Gen 2)
  { id: 'viktor', name: 'Віктор Калиновський', nameEn: 'Viktor Kalynovskyi', folder: 'Віктор_Калиновський', kind: 'person', left: 10.6, top: 48.5, width: 4.5, height: 4.3 },
  { id: 'olha', name: 'Ольга Калиновська', nameEn: 'Olha Kalynovska', folder: 'Ольга_Калиновська', kind: 'person', left: 15.2, top: 48.5, width: 4.5, height: 4.3 },
  { id: 'ihor', name: 'Ігор Дорошенко', nameEn: 'Ihor Doroshenko', folder: 'Ігор_Дорошенко', kind: 'person', left: 19.8, top: 48.5, width: 4.5, height: 4.3 },
  { id: 'liudmyla', name: 'Людмила Гончар', nameEn: 'Liudmyla Honchar', folder: 'Людмила_Гончар', kind: 'person', left: 28.0, top: 48.5, width: 4.5, height: 4.3 },
  { id: 'anatoliy', name: 'Анатолій Гончар', nameEn: 'Anatoliy Honchar', folder: 'Анатолій_Гончар', kind: 'person', left: 32.6, top: 48.5, width: 4.5, height: 4.3 },
  { id: 'vasyl', name: 'Василь Калиновський', nameEn: 'Vasyl Kalynovskyi', folder: 'Василь_Калиновський', kind: 'person', left: 39.1, top: 48.5, width: 4.5, height: 4.3 },
  { id: 'tetiana', name: 'Тетяна Калиновська', nameEn: 'Tetiana Kalynovska', folder: 'Тетяна_Калиновська', kind: 'person', left: 43.7, top: 48.5, width: 4.5, height: 4.3 },

  // Row 3 (Gen 3)
  { id: 'oleksandr', name: 'Олександр Калиновський', nameEn: 'Oleksandr Kalynovskyi', folder: 'Олександр_Калиновський', kind: 'person', left: 8.3, top: 53.7, width: 4.5, height: 4.3 },
  { id: 'maryna', name: 'Марина Калиновська', nameEn: 'Maryna Kalynovska', folder: 'Марина_Калиновська', kind: 'person', left: 12.9, top: 53.7, width: 4.5, height: 4.3 },
  { id: 'nataliya', name: 'Наталія Мельник', nameEn: 'Nataliya Melnyk', folder: 'Наталія_Мельник', kind: 'person', left: 17.5, top: 53.7, width: 4.5, height: 4.3 },
  { id: 'taras', name: 'Тарас Мельник', nameEn: 'Taras Melnyk', folder: 'Тарас_Мельник', kind: 'person', left: 22.1, top: 53.7, width: 4.5, height: 4.3 },
  { id: 'dmytro', name: 'Дмитро Гончар', nameEn: 'Dmytro Honchar', folder: 'Дмитро_Гончар', kind: 'person', left: 25.9, top: 53.7, width: 4.5, height: 4.3 },
  { id: 'iryna', name: 'Ірина Гончар', nameEn: 'Iryna Honchar', folder: 'Ірина_Гончар', kind: 'person', left: 30.5, top: 53.7, width: 4.5, height: 4.3 },
  { id: 'olena', name: 'Олена Гончар', nameEn: 'Olena Honchar', folder: 'Олена_Гончар', kind: 'person', left: 35.0, top: 53.7, width: 4.5, height: 4.3 },
  { id: 'bohdan', name: 'Богдан Калиновський', nameEn: 'Bohdan Kalynovskyi', folder: 'Богдан_Калиновський', kind: 'person', left: 39.1, top: 53.7, width: 4.5, height: 4.3 },
  { id: 'yuliya', name: 'Юлія Калиновська', nameEn: 'Yuliya Kalynovska', folder: 'Юлія_Калиновська', kind: 'person', left: 43.7, top: 53.7, width: 4.5, height: 4.3 },

  // Row 4 (Gen 4)
  { id: 'maksym', name: 'Максим Калиновський', nameEn: 'Maksym Kalynovskyi', folder: 'Максим_Калиновський', kind: 'person', left: 8.3, top: 58.9, width: 4.5, height: 4.3 },
  { id: 'sofiya', name: 'Софія Калиновська', nameEn: 'Sofiya Kalynovska', folder: 'Софія_Калиновська', kind: 'person', left: 12.9, top: 58.9, width: 4.5, height: 4.3 },
  { id: 'artem', name: 'Артем Мельник', nameEn: 'Artem Melnyk', folder: 'Артем_Мельник', kind: 'person', left: 17.5, top: 58.9, width: 4.5, height: 4.3 },
  { id: 'daryna', name: 'Дарина Мельник', nameEn: 'Daryna Melnyk', folder: 'Дарина_Мельник', kind: 'person', left: 22.1, top: 58.9, width: 4.5, height: 4.3 },
  { id: 'matviy', name: 'Матвій Гончар', nameEn: 'Matviy Honchar', folder: 'Матвій_Гончар', kind: 'person', left: 28.0, top: 58.9, width: 4.5, height: 4.3 },

  // Row 5 (Shared Events)
  { id: 'ev_wedding', name: 'Золоте весілля Степана і Ганни', nameEn: 'Stepan & Hanna’s Golden Wedding', folder: 'Події\\Золоте_весілля', kind: 'event', left: 2.2, top: 65.2, width: 4.5, height: 4.2 },
  { id: 'ev_carpathians', name: 'Подорож до Карпат', nameEn: 'Carpathians Family Trip', folder: 'Події\\Подорож_до_Карпат', kind: 'event', left: 6.8, top: 65.2, width: 4.5, height: 4.2 },
  { id: 'ev_vorskla', name: 'Стара хата над Ворсклою', nameEn: 'Old House by the Vorskla', folder: 'Події\\Стара_хата', kind: 'event', left: 11.4, top: 65.2, width: 4.5, height: 4.2 },
  { id: 'ev_poltava', name: 'Родинна зустріч у Полтаві', nameEn: 'Family Reunion in Poltava', folder: 'Події\\Зустріч_у_Полтаві', kind: 'event', left: 16.0, top: 65.2, width: 4.5, height: 4.2 },
];

const AUTO_SUGGESTED_CELL: Record<string, string> = {
  p1: 'stepan',
  p2: 'ev_wedding',
  p3: 'viktor',
  p4: 'ev_carpathians',
};

interface MoveHistoryEntry {
  cellId: string;
  items: SortablePhotoItem[];
}

type ActionNoteState =
  | { type: 'intro' }
  | { type: 'moved'; count: number; folder: string }
  | { type: 'opened'; count: number; folder: string }
  | { type: 'select_first'; cellId: string }
  | { type: 'undone' }
  | { type: 'auto_sorted' }
  | { type: 'reset' };

export function SortingSection() {
  const { lang } = useLanguage();
  const isEn = lang === 'en';

  const [unsorted, setUnsorted] = useState<SortablePhotoItem[]>(INITIAL_SORT_PHOTOS);
  const [selectedIds, setSelectedIds] = useState<string[]>(['p1']);
  const [sortedByCell, setSortedByCell] = useState<Record<string, SortablePhotoItem[]>>({});
  const [history, setHistory] = useState<MoveHistoryEntry[]>([]);
  const [hoveredCellId, setHoveredCellId] = useState<string | null>(null);
  const [dragOverCellId, setDragOverCellId] = useState<string | null>(null);
  const [draggingIds, setDraggingIds] = useState<string[]>([]);
  const [rightTab, setRightTab] = useState<'queue' | 'folders'>('queue');
  const [inspectedCellId, setInspectedCellId] = useState<string | null>(null);
  const [actionNote, setActionNote] = useState<ActionNoteState>({ type: 'intro' });

  // Left-pane-only zoom & pan state (strictly confined to the left family tree half 0%..50.2%)
  const TREE_MAX_SCALE = 4.5;
  const leftViewportRef = useRef<HTMLDivElement | null>(null);
  const [treeTf, setTreeTf] = useState<{ scale: number; x: number; y: number }>({
    scale: 1,
    x: 0,
    y: 0,
  });
  const treeTfRef = useRef(treeTf);
  treeTfRef.current = treeTf;
  const [isPanningTree, setIsPanningTree] = useState(false);
  const suppressNextCellClickRef = useRef(false);
  const treePanRef = useRef<{
    active: boolean;
    pointerId: number;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
    moved: boolean;
  }>({
    active: false,
    pointerId: -1,
    startX: 0,
    startY: 0,
    originX: 0,
    originY: 0,
    moved: false,
  });

  const clampTreeTransform = useCallback(
    (scale: number, x: number, y: number, vpW: number, vpH: number) => {
      if (scale <= 1.001) {
        return { scale: 1, x: 0, y: 0 };
      }
      const minX = vpW * (1 - scale);
      const minY = vpH * (1 - scale);
      return {
        scale,
        x: Math.max(minX, Math.min(0, x)),
        y: Math.max(minY, Math.min(0, y)),
      };
    },
    []
  );

  const zoomTreeAtPoint = useCallback(
    (nextScaleRaw: number, clientX?: number, clientY?: number) => {
      const el = leftViewportRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const curr = treeTfRef.current;
      const nextScale = Math.max(1, Math.min(TREE_MAX_SCALE, nextScaleRaw));

      if (nextScale <= 1.001) {
        setTreeTf({ scale: 1, x: 0, y: 0 });
        return;
      }

      const px = clientX !== undefined ? clientX - rect.left : rect.width * 0.45;
      const py = clientY !== undefined ? clientY - rect.top : rect.height * 0.55;

      const contentX = (px - curr.x) / curr.scale;
      const contentY = (py - curr.y) / curr.scale;
      const nextX = px - contentX * nextScale;
      const nextY = py - contentY * nextScale;

      setTreeTf(clampTreeTransform(nextScale, nextX, nextY, rect.width, rect.height));
    },
    [clampTreeTransform]
  );

  useEffect(() => {
    const el = leftViewportRef.current;
    if (!el) return;

    const handleWheel = (e: WheelEvent) => {
      const curr = treeTfRef.current;
      const zoomingIn = e.deltaY < 0;

      // Release normal vertical page scrolling when already at 100% and scrolling down
      if (!zoomingIn && curr.scale <= 1.001) {
        return;
      }

      e.preventDefault();
      const factor = zoomingIn ? 1.2 : 1 / 1.2;
      const targetScale = curr.scale * factor;
      zoomTreeAtPoint(targetScale < 1.05 ? 1 : targetScale, e.clientX, e.clientY);
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, [zoomTreeAtPoint]);

  const handleTreePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || treeTfRef.current.scale <= 1.001) return;
    if ((e.target as HTMLElement).closest('[data-tree-zoom-ui="true"]')) return;

    suppressNextCellClickRef.current = false;
    treePanRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      originX: treeTfRef.current.x,
      originY: treeTfRef.current.y,
      moved: false,
    };
  };

  const handleTreePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const p = treePanRef.current;
    if (!p.active || treeTfRef.current.scale <= 1.001) return;

    const dx = e.clientX - p.startX;
    const dy = e.clientY - p.startY;

    if (!p.moved && Math.hypot(dx, dy) > 5) {
      p.moved = true;
      suppressNextCellClickRef.current = true;
      setIsPanningTree(true);
      try {
        e.currentTarget.setPointerCapture(p.pointerId);
      } catch {
        // Ignore if pointer capture is unavailable
      }
    }

    if (p.moved) {
      const el = leftViewportRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      setTreeTf(
        clampTreeTransform(
          treeTfRef.current.scale,
          p.originX + dx,
          p.originY + dy,
          rect.width,
          rect.height
        )
      );
    }
  };

  const handleTreePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const p = treePanRef.current;
    if (!p.active) return;
    p.active = false;
    if (p.moved) {
      p.moved = false;
      setIsPanningTree(false);
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
      window.setTimeout(() => {
        suppressNextCellClickRef.current = false;
      }, 40);
    }
  };

  const getCellName = (cell: TreeDropCell) => (isEn ? cell.nameEn : cell.name);

  const renderActionNote = (): string => {
    switch (actionNote.type) {
      case 'intro':
        return isEn
          ? 'Select photos on the right and drag (or simply click) onto any relative or event card on the left.'
          : 'Виділіть фото справа і перетягніть (або просто клікніть) на будь-яку картку родича чи події зліва.';
      case 'moved':
        return isEn
          ? `Moved ${actionNote.count} photo${actionNote.count > 1 ? 's' : ''} → D:\\FamilyArchive\\${actionNote.folder}\\`
          : `Переміщено ${actionNote.count} фото → D:\\FamilyArchive\\${actionNote.folder}\\`;
      case 'opened':
        return isEn
          ? `Opened folder D:\\FamilyArchive\\${actionNote.folder}\\ (${actionNote.count} photo${actionNote.count > 1 ? 's' : ''})`
          : `Відкрито папку D:\\FamilyArchive\\${actionNote.folder}\\ (${actionNote.count} фото)`;
      case 'select_first': {
        const cell = TREE_DROP_CELLS.find((c) => c.id === actionNote.cellId);
        const label = cell ? getCellName(cell) : '';
        return isEn
          ? `First select a photo on the right to move it into “${label}”.`
          : `Спочатку оберіть фото справа, щоб перенести його в папку «${label}».`;
      }
      case 'undone':
        return isEn
          ? 'Last move undone — photos returned to the queue.'
          : 'Останнє переміщення скасовано — світлини повернуто до черги.';
      case 'auto_sorted':
        return isEn
          ? 'All 4 photos sorted into matching relative and event cards in D:\\FamilyArchive.'
          : 'Усі 4 світлини розкладено по відповідних картках родичів і подій у D:\\FamilyArchive.';
      case 'reset':
        return isEn
          ? 'Demo reset. Pick a photo on the right and drag or click a relative card on the left.'
          : 'Демо скинуто. Виберіть фото справа і перетягніть або клікніть на картку родича зліва.';
    }
  };

  const totalSorted = Object.values(sortedByCell).reduce(
    (sum, items) => sum + items.length,
    0
  );

  const activeHoverCell =
    TREE_DROP_CELLS.find((c) => c.id === (dragOverCellId ?? hoveredCellId)) ?? null;

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const movePhotosToCell = (cellId: string, photoIds: string[]) => {
    const cell = TREE_DROP_CELLS.find((c) => c.id === cellId);
    const itemsToMove = unsorted.filter((p) => photoIds.includes(p.id));
    if (!cell || itemsToMove.length === 0) return;

    setUnsorted((prev) => prev.filter((p) => !photoIds.includes(p.id)));
    setSortedByCell((prev) => ({
      ...prev,
      [cellId]: [...(prev[cellId] ?? []), ...itemsToMove],
    }));
    setHistory((prev) => [...prev, { cellId, items: itemsToMove }]);
    setSelectedIds((prev) => prev.filter((id) => !photoIds.includes(id)));
    setInspectedCellId(cellId);
    setActionNote({ type: 'moved', count: itemsToMove.length, folder: cell.folder });
  };

  const handleCellClick = (cell: TreeDropCell) => {
    if (suppressNextCellClickRef.current) return;
    if (selectedIds.length > 0 && unsorted.some((p) => selectedIds.includes(p.id))) {
      movePhotosToCell(cell.id, selectedIds);
      return;
    }

    const assigned = sortedByCell[cell.id] ?? [];
    if (assigned.length > 0) {
      setInspectedCellId(cell.id);
      setRightTab('folders');
      setActionNote({ type: 'opened', count: assigned.length, folder: cell.folder });
    } else if (unsorted.length > 0) {
      setActionNote({ type: 'select_first', cellId: cell.id });
    }
  };

  const handleDragStart = (e: React.DragEvent, photoId: string) => {
    const idsToDrag = selectedIds.includes(photoId) ? selectedIds : [photoId];
    if (!selectedIds.includes(photoId)) {
      setSelectedIds([photoId]);
    }
    setDraggingIds(idsToDrag);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', idsToDrag.join(','));
  };

  const handleDragEnd = () => {
    setDraggingIds([]);
    setDragOverCellId(null);
  };

  const handleDropOnCell = (e: React.DragEvent, cellId: string) => {
    e.preventDefault();
    const raw = e.dataTransfer.getData('text/plain');
    const ids = draggingIds.length > 0 ? draggingIds : raw ? raw.split(',') : selectedIds;
    setDragOverCellId(null);
    setDraggingIds([]);
    if (ids.length > 0) {
      movePhotosToCell(cellId, ids);
    }
  };

  const undoLastMove = () => {
    if (history.length === 0) return;
    const last = history[history.length - 1];
    const movedIds = new Set(last.items.map((i) => i.id));

    setHistory((prev) => prev.slice(0, -1));
    setSortedByCell((prev) => {
      const remaining = (prev[last.cellId] ?? []).filter((i) => !movedIds.has(i.id));
      const next = { ...prev };
      if (remaining.length === 0) {
        delete next[last.cellId];
      } else {
        next[last.cellId] = remaining;
      }
      return next;
    });
    setUnsorted((prev) => [...last.items, ...prev]);
    setSelectedIds(last.items.map((i) => i.id));
    setRightTab('queue');
    setActionNote({ type: 'undone' });
  };

  const autoSortRemaining = () => {
    if (unsorted.length === 0) return;
    const nextSorted: Record<string, SortablePhotoItem[]> = { ...sortedByCell };
    const newHistory: MoveHistoryEntry[] = [];

    unsorted.forEach((photo) => {
      const targetCellId = AUTO_SUGGESTED_CELL[photo.id] ?? 'stepan';
      nextSorted[targetCellId] = [...(nextSorted[targetCellId] ?? []), photo];
      newHistory.push({ cellId: targetCellId, items: [photo] });
    });

    setSortedByCell(nextSorted);
    setHistory((prev) => [...prev, ...newHistory]);
    setUnsorted([]);
    setSelectedIds([]);
    setRightTab('folders');
    setActionNote({ type: 'auto_sorted' });
  };

  const resetDemo = () => {
    setUnsorted(INITIAL_SORT_PHOTOS);
    setSelectedIds(['p1']);
    setSortedByCell({});
    setHistory([]);
    setInspectedCellId(null);
    setRightTab('queue');
    setActionNote({ type: 'reset' });
  };

  const sortedFolderEntries = Object.entries(sortedByCell)
    .map(([cellId, files]) => ({
      cell: TREE_DROP_CELLS.find((c) => c.id === cellId)!,
      files,
    }))
    .filter((entry) => entry.cell && entry.files.length > 0);

  return (
    <section
      id="sorting"
      className="relative z-10 border-t border-slate-300/10 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SteampunkCopperFrame>
          {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-medium text-amber-400/90">
            {isEn ? 'How Sorting Works' : 'Як працює сортування'}
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl">
            {isEn
              ? 'Smart Sorting: The Heart of Your Archive'
              : 'Розумне сортування: Серце вашого архіву'}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            {isEn
              ? 'How to organize thousands of photos quickly without ever losing their context.'
              : 'Як швидко розібрати тисячі фото і ніколи не втратити контекст.'}
          </p>
        </div>

        {/* 3 Step Cards with Directional Arrows */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-5 lg:grid-cols-11">
          {/* Step 1 */}
          <div className="baobab-glass flex flex-col justify-between rounded-2xl p-6 lg:col-span-3">
            <div>
              <p className="text-xs font-semibold text-amber-400 tabular-nums">
                {isEn ? 'Step 1' : 'Крок 1'}
              </p>
              <h3 className="mt-2 text-lg font-semibold text-slate-50">
                {isEn ? 'Incoming Chaos' : 'Вхідний хаос'}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                {isEn
                  ? 'Simply pick any unsorted folder on your computer.'
                  : 'Ви просто вказуєте загальну папку на комп’ютері.'}
              </p>
            </div>
            <p className="mt-5 font-mono text-xs text-slate-400">
              {isEn ? 'D:\\New_Phone_Photos\\' : 'D:\\Нові_фото_телефон\\'}
            </p>
          </div>

          {/* Arrow 1 -> 2 */}
          <div
            className="hidden items-center justify-center lg:col-span-1 lg:flex"
            aria-hidden="true"
          >
            <ArrowRight className="h-6 w-6 text-amber-400/75" />
          </div>

          {/* Step 2 */}
          <div className="baobab-glass-warm flex flex-col justify-between rounded-2xl p-6 lg:col-span-3">
            <div>
              <p className="text-xs font-semibold text-amber-300 tabular-nums">
                {isEn ? 'Step 2' : 'Крок 2'}
              </p>
              <h3 className="mt-2 text-lg font-semibold text-slate-50">
                {isEn ? 'Baobab Sorting Tool' : 'Інструмент сортування «Баобаб»'}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-200">
                {isEn
                  ? 'Select a batch of photos and assign them to a person in one click.'
                  : 'Виділяєте групу фото і призначаєте людину в один клік.'}
              </p>
            </div>
            <p className="mt-5 text-xs font-medium text-amber-300/90">
              {isEn
                ? 'Batch assignment · Instant and offline'
                : 'Пакетна прив’язка · Миттєво без інтернету'}
            </p>
          </div>

          {/* Arrow 2 -> 3 */}
          <div
            className="hidden items-center justify-center lg:col-span-1 lg:flex"
            aria-hidden="true"
          >
            <ArrowRight className="h-6 w-6 text-amber-400/75" />
          </div>

          {/* Step 3 */}
          <div className="baobab-glass flex flex-col justify-between rounded-2xl p-6 lg:col-span-3">
            <div>
              <p className="text-xs font-semibold text-amber-400 tabular-nums">
                {isEn ? 'Step 3' : 'Крок 3'}
              </p>
              <h3 className="mt-2 text-lg font-semibold text-slate-50">
                {isEn ? 'Structured Legacy' : 'Структурований спадок'}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                {isEn
                  ? 'Files are safely organized into personal folders right on your hard drive.'
                  : 'Файли безпечно розкладені по персональних папках на вашому жорсткому диску.'}
              </p>
            </div>
            <p className="mt-5 font-mono text-xs text-amber-300/85">
              {isEn ? 'D:\\FamilyArchive\\Kalynovskyi_...\\' : 'D:\\FamilyArchive\\Калиновський_...\\'}
            </p>
          </div>
        </div>

        {/* Interactive Sorting Sandbox built on top of the real Baobab Sorter Screenshot */}
        <div className="baobab-glass mt-10 overflow-hidden rounded-2xl">
          {/* Interactive Sandbox Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-300/10 bg-[#091126]/95 px-5 py-4 sm:px-6">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="text-sm font-semibold text-slate-100">
                  {isEn
                    ? 'Interactive Baobab Photo Sorter'
                    : 'Інтерактивний сортувальник «Баобаб»'}
                </h3>
                <span className="text-xs text-amber-300 tabular-nums">
                  {isEn
                    ? `To sort: ${unsorted.length} · Sorted: ${totalSorted}`
                    : `До розбору: ${unsorted.length} · Розкладено: ${totalSorted}`}
                </span>
              </div>
              <p className="mt-0.5 text-xs text-slate-400">{renderActionNote()}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {history.length > 0 && (
                <button
                  type="button"
                  onClick={undoLastMove}
                  className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-300/15 bg-[#111D3A] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-amber-400/45 hover:text-amber-200"
                >
                  <Undo2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isEn ? 'Undo' : 'Скасувати'}</span>
                </button>
              )}
              {unsorted.length > 0 && (
                <button
                  type="button"
                  onClick={autoSortRemaining}
                  className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-amber-400/40 bg-amber-500/12 px-3 py-1.5 text-xs font-medium text-amber-200 transition-colors hover:bg-amber-500/20"
                >
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isEn ? 'Auto-sort all' : 'Розібрати все'}</span>
                </button>
              )}
              <button
                type="button"
                onClick={resetDemo}
                className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-300/15 bg-[#111D3A] px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-slate-300/30 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isEn ? 'Reset' : 'Скинути'}</span>
              </button>
            </div>
          </div>

          {/* Interactive Real Screenshot Stage */}
          <div className="overflow-x-auto bg-[#070E20]">
            <div className="relative aspect-[16/9] w-full min-w-[860px] select-none overflow-hidden">
              {/* Static base screenshot (keeps right side & header fixed while left tree zooms) */}
              <img
                src={SORTER_SCREENSHOT}
                alt={
                  isEn
                    ? 'Photo and video sorting window in Baobab'
                    : 'Вікно сортування фото та відео у програмі Баобаб'
                }
                referrerPolicy="no-referrer"
                draggable={false}
                className="pointer-events-none block h-full w-full object-fill"
              />

              {/* LEFT HALF ONLY: Zoomable & pannable family tree viewport (0%..50.2%) */}
              <div
                ref={leftViewportRef}
                onPointerDown={handleTreePointerDown}
                onPointerMove={handleTreePointerMove}
                onPointerUp={handleTreePointerUp}
                onPointerCancel={handleTreePointerUp}
                style={{ width: '50.2%' }}
                className={`absolute inset-y-0 left-0 z-10 overflow-hidden ${
                  treeTf.scale > 1.001
                    ? isPanningTree
                      ? 'cursor-grabbing border-r border-amber-400/45 shadow-[4px_0_18px_rgba(0,0,0,0.55)]'
                      : 'cursor-grab border-r border-amber-400/45 shadow-[4px_0_18px_rgba(0,0,0,0.55)]'
                    : ''
                }`}
              >
                {/* Scaled inner tree canvas: width = 100% / 0.502 so % coordinates match full 16:9 stage 1:1 */}
                <div
                  className="relative h-full will-change-transform"
                  style={{
                    width: '199.203187%',
                    transform: `translate3d(${treeTf.x}px, ${treeTf.y}px, 0) scale(${treeTf.scale})`,
                    transformOrigin: '0 0',
                    transition: isPanningTree
                      ? 'none'
                      : 'transform 110ms cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                >
                  <img
                    src={SORTER_SCREENSHOT}
                    alt=""
                    aria-hidden="true"
                    referrerPolicy="no-referrer"
                    draggable={false}
                    className="pointer-events-none block h-full w-full object-fill"
                  />

                  {/* Left Interactive Tree Cell Hotspots — scale & pan in exact 1:1 lockstep with tree */}
                  {TREE_DROP_CELLS.map((cell) => {
                    const count = sortedByCell[cell.id]?.length ?? 0;
                    const isDragOver = dragOverCellId === cell.id;
                    const isHovered = hoveredCellId === cell.id;
                    const isReadyForDrop = selectedIds.length > 0 || draggingIds.length > 0;
                    const displayName = getCellName(cell);

                    return (
                      <button
                        key={cell.id}
                        type="button"
                        title={`${displayName} — D:\\FamilyArchive\\${cell.folder}\\`}
                        aria-label={`${displayName}${count > 0 ? ` (${count} ${isEn ? 'photos' : 'фото'})` : ''}`}
                        onClick={() => handleCellClick(cell)}
                        onMouseEnter={() => setHoveredCellId(cell.id)}
                        onMouseLeave={() =>
                          setHoveredCellId((prev) => (prev === cell.id ? null : prev))
                        }
                        onDragOver={(e) => {
                          e.preventDefault();
                          e.dataTransfer.dropEffect = 'move';
                          if (dragOverCellId !== cell.id) setDragOverCellId(cell.id);
                        }}
                        onDragLeave={() =>
                          setDragOverCellId((prev) => (prev === cell.id ? null : prev))
                        }
                        onDrop={(e) => handleDropOnCell(e, cell.id)}
                        style={{
                          left: `${cell.left}%`,
                          top: `${cell.top}%`,
                          width: `${cell.width}%`,
                          height: `${cell.height}%`,
                        }}
                        className={`absolute z-10 cursor-pointer rounded-[4px] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 ${
                          isDragOver
                            ? 'scale-110 bg-amber-400/35 ring-2 ring-amber-300 shadow-[0_0_18px_rgba(245,158,11,0.75)]'
                            : isHovered
                              ? 'scale-105 bg-amber-400/20 ring-2 ring-amber-400 shadow-[0_0_14px_rgba(245,158,11,0.5)]'
                              : count > 0
                                ? 'bg-amber-500/12 ring-1 ring-amber-400/85'
                                : isReadyForDrop
                                  ? 'ring-1 ring-amber-400/35 hover:ring-amber-300'
                                  : 'ring-0'
                        }`}
                      >
                        {count > 0 && (
                          <span className="absolute -right-1.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-amber-500 px-1 text-[10px] font-bold text-[#0B132B] shadow tabular-nums">
                            {count}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Floating target tooltip banner pinned on the left tree pane */}
                <div className="pointer-events-none absolute left-[3.2%] top-[14.2%] z-20 max-w-[93%]">
                  <div className="inline-flex items-center gap-2 rounded-lg border border-amber-400/35 bg-[#09142B]/90 px-3 py-1.5 text-xs shadow-lg backdrop-blur-md">
                    <MousePointerClick
                      className="h-3.5 w-3.5 shrink-0 text-amber-400"
                      aria-hidden="true"
                    />
                    {activeHoverCell ? (
                      <span className="truncate text-slate-100">
                        <strong className="font-semibold text-amber-300">
                          {getCellName(activeHoverCell)}
                        </strong>
                        {' · '}
                        <span className="text-slate-300">
                          {selectedIds.length > 0 || draggingIds.length > 0
                            ? isEn
                              ? `drop here (${draggingIds.length || selectedIds.length} photo${(draggingIds.length || selectedIds.length) > 1 ? 's' : ''})`
                              : `перенести сюди (${draggingIds.length || selectedIds.length} фото)`
                            : (sortedByCell[activeHoverCell.id]?.length ?? 0) > 0
                              ? isEn
                                ? `open folder (${sortedByCell[activeHoverCell.id].length} photo${sortedByCell[activeHoverCell.id].length > 1 ? 's' : ''})`
                                : `відкрити папку (${sortedByCell[activeHoverCell.id].length} фото)`
                              : isEn
                                ? 'select a photo on the right'
                                : 'оберіть фото справа'}
                        </span>
                      </span>
                    ) : (
                      <span className="truncate text-slate-200">
                        {selectedIds.length > 0
                          ? isEn
                            ? `${selectedIds.length} photo${selectedIds.length > 1 ? 's' : ''} selected — click or drag onto any card below`
                            : `Обрано ${selectedIds.length} фото — натисніть або перетягніть на будь-яку картку нижче`
                          : unsorted.length > 0
                            ? isEn
                              ? 'Select a photo on the right to sort it onto a tree card'
                              : 'Оберіть фото справа, щоб розкласти його по картках дерева'
                            : isEn
                              ? 'Click any highlighted card with a badge to view its folder'
                              : 'Натисніть на підсвічену картку з лічильником, щоб переглянути папку'}
                      </span>
                    )}
                  </div>
                </div>

                {/* Left-Pane Tree Zoom Toolbar (bottom-left) */}
                <div
                  data-tree-zoom-ui="true"
                  className="absolute bottom-[3.2%] left-[3.2%] z-20 flex items-center gap-1 rounded-lg border border-amber-400/35 bg-[#09142B]/92 p-1 text-xs text-slate-200 shadow-lg backdrop-blur-md"
                >
                  <button
                    type="button"
                    onClick={() => zoomTreeAtPoint(treeTf.scale / 1.35)}
                    disabled={treeTf.scale <= 1.001}
                    aria-label={isEn ? 'Zoom out tree' : 'Зменшити дерево'}
                    className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-md transition-colors hover:bg-amber-500/20 hover:text-amber-200 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <span className="min-w-[42px] text-center font-mono text-[11px] font-semibold text-amber-300 tabular-nums">
                    {Math.round(treeTf.scale * 100)}%
                  </span>
                  <button
                    type="button"
                    onClick={() => zoomTreeAtPoint(treeTf.scale * 1.35)}
                    disabled={treeTf.scale >= TREE_MAX_SCALE - 0.05}
                    aria-label={isEn ? 'Zoom in tree' : 'Збільшити дерево'}
                    className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-md transition-colors hover:bg-amber-500/20 hover:text-amber-200 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  {treeTf.scale > 1.001 && (
                    <button
                      type="button"
                      onClick={() => setTreeTf({ scale: 1, x: 0, y: 0 })}
                      aria-label={isEn ? 'Reset tree zoom' : 'Скинути масштаб дерева'}
                      className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-md transition-colors hover:bg-amber-500/20 hover:text-amber-200"
                    >
                      <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    </button>
                  )}
                  <span className="hidden border-l border-slate-300/15 pl-2 pr-1.5 text-[11px] text-slate-300 sm:inline">
                    {treeTf.scale > 1.001
                      ? isEn
                        ? 'Drag to pan'
                        : 'Перетягніть для огляду'
                      : isEn
                        ? 'Wheel to zoom tree'
                        : 'Колесо миші — зум дерева'}
                  </span>
                </div>
              </div>

              {/* Right Interactive Photo Queue Overlay */}
              <div
                style={{
                  left: '50.85%',
                  right: '0.95%',
                  top: '21.1%',
                  bottom: '4.5%',
                }}
                className="absolute z-20 flex flex-col overflow-hidden rounded-lg border border-[#223B63]/80 bg-[#0E1C35]/97 p-3 sm:p-4"
              >
                {/* Internal Right Pane Switcher */}
                <div className="mb-3 flex items-center justify-between gap-2 border-b border-slate-300/10 pb-2.5">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setRightTab('queue')}
                      className={`cursor-pointer whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                        rightTab === 'queue'
                          ? 'bg-amber-500 text-[#0B132B]'
                          : 'bg-[#16294B] text-slate-300 hover:text-white'
                      }`}
                    >
                      {isEn ? `To sort (${unsorted.length})` : `До розбору (${unsorted.length})`}
                    </button>
                    <button
                      type="button"
                      onClick={() => setRightTab('folders')}
                      className={`cursor-pointer whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                        rightTab === 'folders'
                          ? 'bg-amber-500 text-[#0B132B]'
                          : 'bg-[#16294B] text-slate-300 hover:text-white'
                      }`}
                    >
                      {isEn
                        ? `Sorted folders (${totalSorted})`
                        : `Розсортовані папки (${totalSorted})`}
                    </button>
                  </div>

                  {rightTab === 'queue' && unsorted.length > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIds(
                          selectedIds.length === unsorted.length
                            ? []
                            : unsorted.map((p) => p.id)
                        )
                      }
                      className="cursor-pointer whitespace-nowrap text-[11px] font-medium text-amber-300 hover:text-amber-200"
                    >
                      {selectedIds.length === unsorted.length
                        ? isEn
                          ? 'Deselect all'
                          : 'Зняти виділення'
                        : isEn
                          ? 'Select all'
                          : 'Обрати все'}
                    </button>
                  )}
                </div>

                {/* Right Pane Content */}
                {rightTab === 'queue' ? (
                  unsorted.length === 0 ? (
                    <div className="flex flex-1 flex-col items-center justify-center text-center">
                      <FolderCheck
                        className="h-9 w-9 text-amber-400"
                        aria-hidden="true"
                      />
                      <p className="mt-2.5 text-sm font-semibold text-slate-100">
                        {isEn ? 'All files sorted!' : 'Усі файли розібрано!'}
                      </p>
                      <p className="mt-1 max-w-xs text-xs text-slate-400">
                        {isEn ? (
                          <>
                            Photos have been organized into the chosen relative and event folders
                            inside <span className="font-mono text-amber-300">D:\FamilyArchive</span>.
                          </>
                        ) : (
                          <>
                            Світлини розкладені по папках обраних родичів і подій у{' '}
                            <span className="font-mono text-amber-300">D:\FamilyArchive</span>.
                          </>
                        )}
                      </p>
                      <div className="mt-4 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setRightTab('folders')}
                          className="cursor-pointer rounded-lg bg-amber-500 px-3.5 py-1.5 text-xs font-semibold text-[#0B132B] hover:bg-amber-400"
                        >
                          {isEn ? 'View folders' : 'Переглянути папки'}
                        </button>
                        <button
                          type="button"
                          onClick={resetDemo}
                          className="cursor-pointer rounded-lg border border-slate-300/20 bg-[#16294B] px-3.5 py-1.5 text-xs font-medium text-slate-200 hover:border-amber-400/50"
                        >
                          {isEn ? 'Reset demo' : 'Скинути демо'}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="grid flex-1 grid-cols-2 gap-2.5 overflow-y-auto pr-0.5">
                      {unsorted.map((photo) => {
                        const isChecked = selectedIds.includes(photo.id);
                        const hintText = isEn ? photo.hintEn : photo.hint;
                        return (
                          <div
                            key={photo.id}
                            draggable
                            onDragStart={(e) => handleDragStart(e, photo.id)}
                            onDragEnd={handleDragEnd}
                            onClick={() => toggleSelect(photo.id)}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                toggleSelect(photo.id);
                              }
                            }}
                            className={`group flex cursor-grab flex-col overflow-hidden rounded-lg border text-left transition-all duration-150 active:cursor-grabbing ${
                              isChecked
                                ? 'border-amber-400 bg-[#193058] shadow-[0_0_16px_rgba(245,158,11,0.18)]'
                                : 'border-slate-300/15 bg-[#122240] hover:border-amber-400/45'
                            }`}
                          >
                            <div className="relative aspect-[16/10] w-full overflow-hidden">
                              <ResilientImage src={photo.image} alt={hintText} />
                              <div className="absolute left-2 top-2 flex h-5 w-5 items-center justify-center rounded bg-[#0B132B]/75 text-slate-300 backdrop-blur-sm">
                                <GripVertical className="h-3 w-3" aria-hidden="true" />
                              </div>
                              <div className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded bg-[#0B132B]/80 text-amber-400 backdrop-blur-sm">
                                {isChecked ? (
                                  <CheckSquare className="h-3.5 w-3.5" aria-hidden="true" />
                                ) : (
                                  <Square
                                    className="h-3.5 w-3.5 text-slate-300"
                                    aria-hidden="true"
                                  />
                                )}
                              </div>
                            </div>
                            <div className="px-2.5 py-2">
                              <p className="truncate font-mono text-[11px] font-medium text-slate-100">
                                {photo.fileName}
                              </p>
                              <p className="mt-0.5 truncate text-[10px] text-slate-400">
                                {hintText}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )
                ) : sortedFolderEntries.length === 0 ? (
                  <div className="flex flex-1 flex-col items-center justify-center text-center">
                    <FolderOpen
                      className="h-8 w-8 text-slate-500"
                      aria-hidden="true"
                    />
                    <p className="mt-2 text-xs font-medium text-slate-300">
                      {isEn ? 'No photos sorted yet' : 'Ще жодного фото не переміщено'}
                    </p>
                    <p className="mt-1 max-w-xs text-[11px] text-slate-400">
                      {isEn
                        ? 'Switch back to “To sort” and drag a photo onto any relative card on the left.'
                        : 'Поверніться на вкладку «До розбору» та перетягніть фото на картку родича зліва.'}
                    </p>
                  </div>
                ) : (
                  <div className="flex-1 space-y-2 overflow-y-auto pr-0.5">
                    {sortedFolderEntries.map(({ cell, files }) => (
                      <div
                        key={cell.id}
                        className={`rounded-lg border p-2.5 transition-colors ${
                          inspectedCellId === cell.id
                            ? 'border-amber-400/65 bg-[#182E54]'
                            : 'border-slate-300/12 bg-[#122240]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="min-w-0">
                            <p className="truncate text-xs font-semibold text-slate-100">
                              {getCellName(cell)}
                            </p>
                            <p className="truncate font-mono text-[10px] text-amber-300/85">
                              D:\FamilyArchive\{cell.folder}\
                            </p>
                          </div>
                          <span className="shrink-0 text-[11px] font-semibold text-amber-300 tabular-nums">
                            {files.length} {isEn ? (files.length === 1 ? 'photo' : 'photos') : 'фото'}
                          </span>
                        </div>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {files.map((item) => (
                            <div
                              key={item.id}
                              className="flex items-center gap-1.5 rounded border border-slate-300/12 bg-[#0B132B]/85 p-1 pr-2"
                            >
                              <div className="h-6 w-6 overflow-hidden rounded">
                                <ResilientImage
                                  src={item.image}
                                  alt={isEn ? item.hintEn : item.hint}
                                />
                              </div>
                              <span className="font-mono text-[10px] text-slate-200">
                                {item.fileName}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
        </SteampunkCopperFrame>
      </div>
    </section>
  );
}
