import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Maximize2, Minus, Plus, RotateCcw, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface ZoomTransform {
  scale: number;
  x: number;
  y: number;
}

const MIN_SCALE = 1;
const INLINE_MAX_SCALE = 3.8;
const LIGHTBOX_MAX_SCALE = 5;

function clampTransform(
  scale: number,
  x: number,
  y: number,
  containerW: number,
  containerH: number
): ZoomTransform {
  if (scale <= 1.001) {
    return { scale: 1, x: 0, y: 0 };
  }
  const minX = containerW * (1 - scale);
  const minY = containerH * (1 - scale);
  return {
    scale,
    x: Math.max(minX, Math.min(0, x)),
    y: Math.max(minY, Math.min(0, y)),
  };
}

interface ZoomableInlineScreenshotProps {
  src: string;
  alt: string;
  ariaLabel: string;
  onOpenFullscreen: () => void;
  fullscreenHint: string;
  imageClassName?: string;
}

/**
 * Interactive screenshot preview that supports:
 * - Mouse wheel zoom centered on cursor (scroll up zooms in; scroll down zooms out and releases page scroll at 1x)
 * - Click-and-drag panning when zoomed in (> 1x)
 * - Click (without drag) to open the fullscreen zoomable lightbox
 */
export function ZoomableInlineScreenshot({
  src,
  alt,
  ariaLabel,
  onOpenFullscreen,
  fullscreenHint,
  imageClassName = 'block h-auto w-full',
}: ZoomableInlineScreenshotProps) {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [tf, setTf] = useState<ZoomTransform>({ scale: 1, x: 0, y: 0 });
  const tfRef = useRef<ZoomTransform>(tf);
  tfRef.current = tf;

  const [isDragging, setIsDragging] = useState(false);
  const dragStateRef = useRef<{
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

  // Reset zoom whenever screenshot source changes (e.g. switching between the 5 feature tabs)
  useEffect(() => {
    setTf({ scale: 1, x: 0, y: 0 });
  }, [src]);

  const zoomAtPoint = useCallback(
    (nextScaleRaw: number, clientX?: number, clientY?: number) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const curr = tfRef.current;
      const nextScale = Math.max(MIN_SCALE, Math.min(INLINE_MAX_SCALE, nextScaleRaw));

      if (nextScale <= 1.001) {
        setTf({ scale: 1, x: 0, y: 0 });
        return;
      }

      const px = clientX !== undefined ? clientX - rect.left : rect.width * 0.5;
      const py = clientY !== undefined ? clientY - rect.top : rect.height * 0.5;

      const contentX = (px - curr.x) / curr.scale;
      const contentY = (py - curr.y) / curr.scale;
      const nextX = px - contentX * nextScale;
      const nextY = py - contentY * nextScale;

      setTf(clampTransform(nextScale, nextX, nextY, rect.width, rect.height));
    },
    []
  );

  // Non-passive wheel listener so zooming intercepts cleanly while allowing page scroll-down at 1x
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const handleWheel = (e: WheelEvent) => {
      const curr = tfRef.current;
      const zoomingIn = e.deltaY < 0;

      // When already at 100% and user scrolls down, let the page scroll naturally
      if (!zoomingIn && curr.scale <= 1.001) {
        return;
      }

      e.preventDefault();
      const factor = zoomingIn ? 1.18 : 1 / 1.18;
      const targetScale = curr.scale * factor;
      zoomAtPoint(targetScale < 1.05 ? 1 : targetScale, e.clientX, e.clientY);
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, [zoomAtPoint]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    // Ignore clicks on zoom toolbar buttons
    if ((e.target as HTMLElement).closest('button')) return;

    dragStateRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      originX: tfRef.current.x,
      originY: tfRef.current.y,
      moved: false,
    };

    if (tfRef.current.scale > 1.001) {
      e.currentTarget.setPointerCapture(e.pointerId);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragStateRef.current;
    if (!d.active || tfRef.current.scale <= 1.001) return;

    const dx = e.clientX - d.startX;
    const dy = e.clientY - d.startY;
    if (!d.moved && Math.hypot(dx, dy) > 4) {
      d.moved = true;
      setIsDragging(true);
    }

    if (d.moved) {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      setTf(
        clampTransform(
          tfRef.current.scale,
          d.originX + dx,
          d.originY + dy,
          rect.width,
          rect.height
        )
      );
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragStateRef.current;
    if (!d.active) return;

    const wasMoved = d.moved;
    d.active = false;
    d.moved = false;
    setIsDragging(false);

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    if (!wasMoved && !(e.target as HTMLElement).closest('button')) {
      onOpenFullscreen();
    }
  };

  const isZoomed = tf.scale > 1.001;
  const zoomPct = Math.round(tf.scale * 100);

  return (
    <div
      ref={containerRef}
      role="region"
      aria-label={ariaLabel}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className={`group relative h-full w-full select-none overflow-hidden ${
        isZoomed
          ? isDragging
            ? 'cursor-grabbing'
            : 'cursor-grab'
          : 'cursor-zoom-in'
      }`}
    >
      <div
        className="h-full w-full will-change-transform"
        style={{
          transform: `translate3d(${tf.x}px, ${tf.y}px, 0) scale(${tf.scale})`,
          transformOrigin: '0 0',
          transition: isDragging ? 'none' : 'transform 110ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <img
          src={src}
          alt={alt}
          draggable={false}
          referrerPolicy="no-referrer"
          className={`${imageClassName} pointer-events-none ${
            !isZoomed ? 'transition-transform duration-300 group-hover:scale-[1.01]' : ''
          }`}
        />
      </div>

      {/* Compact Zoom Controls (visible on hover or while zoomed) */}
      <div
        className={`absolute left-3 top-3 z-10 flex items-center gap-1 rounded-lg border border-amber-400/35 bg-[#091126]/88 p-1 text-xs text-slate-200 shadow-lg backdrop-blur-sm transition-opacity duration-150 ${
          isZoomed ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
        }`}
      >
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            zoomAtPoint(tf.scale / 1.35);
          }}
          disabled={!isZoomed}
          aria-label={isEn ? 'Zoom out' : 'Зменшити масштаб'}
          className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-md transition-colors hover:bg-amber-500/20 hover:text-amber-200 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
        <span className="min-w-[44px] text-center font-mono text-[11px] font-semibold text-amber-200 tabular-nums">
          {zoomPct}%
        </span>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            zoomAtPoint(tf.scale * 1.35);
          }}
          disabled={tf.scale >= INLINE_MAX_SCALE - 0.05}
          aria-label={isEn ? 'Zoom in' : 'Збільшити масштаб'}
          className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-md transition-colors hover:bg-amber-500/20 hover:text-amber-200 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
        {isZoomed && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setTf({ scale: 1, x: 0, y: 0 });
            }}
            aria-label={isEn ? 'Reset zoom' : 'Скинути масштаб'}
            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-md transition-colors hover:bg-amber-500/20 hover:text-amber-200"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Bottom-right Fullscreen + Wheel Zoom Hint Button */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onOpenFullscreen();
        }}
        className={`absolute bottom-3 right-3 z-10 inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-amber-400/40 bg-[#091126]/88 px-3 py-1.5 text-xs font-medium text-amber-200 backdrop-blur-sm transition-opacity duration-150 hover:border-amber-300 hover:bg-[#0E1A36] focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
          isZoomed ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
        }`}
      >
        <Maximize2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>
          {fullscreenHint} · {isEn ? 'Wheel to zoom' : 'Колесо — зум'}
        </span>
      </button>
    </div>
  );
}

interface ZoomableLightboxProps {
  open: boolean;
  src: string;
  alt: string;
  onClose: () => void;
}

/**
 * Fullscreen screenshot lightbox with smooth mouse-wheel cursor zoom (100%–500%),
 * click-and-drag panning, double-click toggle zoom, and keyboard shortcuts.
 */
export function ZoomableLightbox({ open, src, alt, onClose }: ZoomableLightboxProps) {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [tf, setTf] = useState<ZoomTransform>({ scale: 1, x: 0, y: 0 });
  const tfRef = useRef<ZoomTransform>(tf);
  tfRef.current = tf;

  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef<{
    active: boolean;
    pointerId: number;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
  }>({
    active: false,
    pointerId: -1,
    startX: 0,
    startY: 0,
    originX: 0,
    originY: 0,
  });

  // Reset zoom whenever modal opens or source changes
  useEffect(() => {
    if (open) {
      setTf({ scale: 1, x: 0, y: 0 });
    }
  }, [open, src]);

  const zoomAtPoint = useCallback(
    (nextScaleRaw: number, clientX?: number, clientY?: number) => {
      const el = stageRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const curr = tfRef.current;
      const nextScale = Math.max(MIN_SCALE, Math.min(LIGHTBOX_MAX_SCALE, nextScaleRaw));

      if (nextScale <= 1.001) {
        setTf({ scale: 1, x: 0, y: 0 });
        return;
      }

      const px = clientX !== undefined ? clientX - rect.left : rect.width * 0.5;
      const py = clientY !== undefined ? clientY - rect.top : rect.height * 0.5;

      const contentX = (px - curr.x) / curr.scale;
      const contentY = (py - curr.y) / curr.scale;
      const nextX = px - contentX * nextScale;
      const nextY = py - contentY * nextScale;

      setTf(clampTransform(nextScale, nextX, nextY, rect.width, rect.height));
    },
    []
  );

  // Keyboard shortcuts while lightbox is open
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        zoomAtPoint(tfRef.current.scale * 1.3);
      } else if (e.key === '-' || e.key === '_') {
        e.preventDefault();
        zoomAtPoint(tfRef.current.scale / 1.3);
      } else if (e.key === '0') {
        e.preventDefault();
        setTf({ scale: 1, x: 0, y: 0 });
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose, zoomAtPoint]);

  // Non-passive mouse-wheel zoom across the entire lightbox stage
  useEffect(() => {
    if (!open) return;
    const el = stageRef.current;
    if (!el) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      const curr = tfRef.current;
      const factor = e.deltaY < 0 ? 1.2 : 1 / 1.2;
      const nextScale = curr.scale * factor;
      zoomAtPoint(nextScale < 1.04 ? 1 : nextScale, e.clientX, e.clientY);
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, [open, zoomAtPoint]);

  if (!open) return null;

  const isZoomed = tf.scale > 1.001;
  const zoomPct = Math.round(tf.scale * 100);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || tfRef.current.scale <= 1.001) return;
    if ((e.target as HTMLElement).closest('button')) return;

    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      originX: tfRef.current.x,
      originY: tfRef.current.y,
    };
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d.active) return;
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = e.clientX - d.startX;
    const dy = e.clientY - d.startY;
    setTf(
      clampTransform(
        tfRef.current.scale,
        d.originX + dx,
        d.originY + dy,
        rect.width,
        rect.height
      )
    );
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    setIsDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleDoubleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    if (tfRef.current.scale > 1.2) {
      setTf({ scale: 1, x: 0, y: 0 });
    } else {
      zoomAtPoint(2.4, e.clientX, e.clientY);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#040813]/92 p-3 backdrop-blur-md sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[94vh] w-full max-w-7xl flex-col overflow-hidden rounded-2xl border border-amber-400/35 bg-[#070E20] shadow-[0_32px_90px_rgba(0,0,0,0.88)]"
      >
        {/* Top Zoom & Close Controls Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300/10 bg-[#0A1328]/95 px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => zoomAtPoint(tf.scale / 1.35)}
              disabled={!isZoomed}
              aria-label={isEn ? 'Zoom out' : 'Зменшити'}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-300/15 bg-[#111D3A] text-slate-200 transition-colors hover:border-amber-400/55 hover:text-amber-200 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Minus className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className="min-w-[54px] text-center font-mono text-xs font-semibold text-amber-300 tabular-nums">
              {zoomPct}%
            </span>
            <button
              type="button"
              onClick={() => zoomAtPoint(tf.scale * 1.35)}
              disabled={tf.scale >= LIGHTBOX_MAX_SCALE - 0.05}
              aria-label={isEn ? 'Zoom in' : 'Збільшити'}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-300/15 bg-[#111D3A] text-slate-200 transition-colors hover:border-amber-400/55 hover:text-amber-200 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setTf({ scale: 1, x: 0, y: 0 })}
              disabled={!isZoomed}
              className="ml-1 inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300/15 bg-[#111D3A] px-2.5 text-xs font-medium text-slate-200 transition-colors hover:border-amber-400/55 hover:text-amber-200 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isEn ? 'Reset' : 'Скинути'}</span>
            </button>
          </div>

          <p className="hidden text-xs text-slate-400 sm:block">
            {isEn
              ? 'Scroll mouse wheel to zoom · Drag to pan · Double-click to toggle'
              : 'Колесо миші — збільшення · Перетягування — навігація · Подвійний клік — скидання'}
          </p>

          <button
            type="button"
            onClick={onClose}
            aria-label={isEn ? 'Close preview' : 'Закрити перегляд'}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-300/20 bg-[#111D3A] text-slate-200 transition-colors hover:border-amber-400/60 hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Zoomable Image Viewport */}
        <div
          ref={stageRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onDoubleClick={handleDoubleClick}
          className={`relative flex max-h-[85vh] min-h-[280px] w-full select-none items-center justify-center overflow-hidden bg-[#060C1B] ${
            isZoomed
              ? isDragging
                ? 'cursor-grabbing'
                : 'cursor-grab'
              : 'cursor-zoom-in'
          }`}
        >
          <div
            className="flex h-full w-full items-center justify-center will-change-transform"
            style={{
              transform: `translate3d(${tf.x}px, ${tf.y}px, 0) scale(${tf.scale})`,
              transformOrigin: '0 0',
              transition: isDragging ? 'none' : 'transform 110ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <img
              src={src}
              alt={alt}
              draggable={false}
              referrerPolicy="no-referrer"
              className="pointer-events-none block max-h-[85vh] w-full object-contain"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
