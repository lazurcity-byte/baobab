import React, { useEffect, useId, useMemo, useRef, useState } from 'react';

interface SteampunkCopperFrameProps {
  children: React.ReactNode;
  className?: string;
  /** Additional classes applied to the inner content area inside the suspended copper sheet */
  contentClassName?: string;
  /** Slightly warmer/richer copper sheen for emphasized plates & recommended cards */
  variant?: 'default' | 'warm';
  /** Compact geometry for smaller cards or nested frames */
  compact?: boolean;
}

interface AnchorPoint {
  id: string;
  /** Center of the punched overlocked grommet on the copper sheet */
  gx: number;
  gy: number;
  /** Attachment point on pipe clamp or inner corner elbow */
  px: number;
  py: number;
  side: 'top' | 'bottom' | 'left' | 'right' | 'corner';
}

interface FrameLayout {
  w: number;
  h: number;
  pipeD: number;
  pipeR: number;
  pipeCenter: number;
  gap: number;
  sheetInset: number;
  anchors: AnchorPoint[];
}

function buildSideOffsets(
  spanStart: number,
  spanEnd: number,
  midPoint: number,
  couplingHalfAvoid: number,
  spacing: number
): number[] {
  const halfLen = midPoint - couplingHalfAvoid - spanStart;
  if (halfLen < 34) return [];

  const countPerHalf = Math.max(1, Math.round(halfLen / spacing));
  const offsets: number[] = [];

  for (let i = 1; i <= countPerHalf; i++) {
    const t = i / (countPerHalf + 1);
    const posA = spanStart + (midPoint - couplingHalfAvoid - spanStart) * t;
    const posB = midPoint + couplingHalfAvoid + (spanEnd - (midPoint + couplingHalfAvoid)) * t;
    offsets.push(posA, posB);
  }
  return offsets;
}

function computeFrameLayout(w: number, h: number, compact: boolean): FrameLayout {
  const isNarrow = w < 460 || compact;
  const pipeD = isNarrow ? 12 : 14;
  const pipeR = pipeD / 2;
  const pipeCenter = pipeR + 4; // 4px outer clearance for elbow flanges, couplings & shadow
  const gap = isNarrow ? 14 : 17;
  const sheetInset = pipeCenter + pipeR + gap; // exact open gap between pipe inner wall & copper sheet

  const sheetLeft = sheetInset;
  const sheetRight = Math.max(sheetInset + 60, w - sheetInset);
  const sheetTop = sheetInset;
  const sheetBottom = Math.max(sheetInset + 60, h - sheetInset);

  const grommetOffset = isNarrow ? 11.5 : 13;
  const innerPipeWall = pipeCenter + pipeR;
  const cornerElbowAnchor = pipeCenter + pipeR * 0.72;

  const anchors: AnchorPoint[] = [];

  // 4 Corner grommets anchored into the inner bends of the 4 cast 90° elbows
  anchors.push(
    {
      id: 'c-tl',
      gx: sheetLeft + grommetOffset,
      gy: sheetTop + grommetOffset,
      px: cornerElbowAnchor,
      py: cornerElbowAnchor,
      side: 'corner',
    },
    {
      id: 'c-tr',
      gx: sheetRight - grommetOffset,
      gy: sheetTop + grommetOffset,
      px: w - cornerElbowAnchor,
      py: cornerElbowAnchor,
      side: 'corner',
    },
    {
      id: 'c-br',
      gx: sheetRight - grommetOffset,
      gy: sheetBottom - grommetOffset,
      px: w - cornerElbowAnchor,
      py: h - cornerElbowAnchor,
      side: 'corner',
    },
    {
      id: 'c-bl',
      gx: sheetLeft + grommetOffset,
      gy: sheetBottom - grommetOffset,
      px: cornerElbowAnchor,
      py: h - cornerElbowAnchor,
      side: 'corner',
    }
  );

  const sideSpacing = isNarrow ? 98 : 118;
  const cornerClearance = 38;
  const couplingAvoid = 32; // guarantees zero overlap with mid-pipe couplings

  // Top & Bottom side grommets
  const horizXs = buildSideOffsets(
    sheetLeft + cornerClearance,
    sheetRight - cornerClearance,
    w / 2,
    couplingAvoid,
    sideSpacing
  );
  horizXs.forEach((x, idx) => {
    anchors.push({
      id: `t-${idx}`,
      gx: x,
      gy: sheetTop + grommetOffset,
      px: x,
      py: innerPipeWall,
      side: 'top',
    });
    anchors.push({
      id: `b-${idx}`,
      gx: x,
      gy: sheetBottom - grommetOffset,
      px: x,
      py: h - innerPipeWall,
      side: 'bottom',
    });
  });

  // Left & Right side grommets
  const vertYs = buildSideOffsets(
    sheetTop + cornerClearance,
    sheetBottom - cornerClearance,
    h / 2,
    couplingAvoid,
    sideSpacing
  );
  vertYs.forEach((y, idx) => {
    anchors.push({
      id: `l-${idx}`,
      gx: sheetLeft + grommetOffset,
      gy: y,
      px: innerPipeWall,
      py: y,
      side: 'left',
    });
    anchors.push({
      id: `r-${idx}`,
      gx: sheetRight - grommetOffset,
      gy: y,
      px: w - innerPipeWall,
      py: y,
      side: 'right',
    });
  });

  return { w, h, pipeD, pipeR, pipeCenter, gap, sheetInset, anchors };
}

/** Precomputed radial overlock stitch directions (14 metallic stitches around each grommet) */
const STITCH_ANGLES = Array.from({ length: 14 }, (_, i) => (i * Math.PI * 2) / 14);

export function SteampunkCopperFrame({
  children,
  className = '',
  contentClassName = '',
  variant = 'default',
  compact = false,
}: SteampunkCopperFrameProps) {
  const uid = useId().replace(/:/g, '');
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [size, setSize] = useState<{ w: number; h: number }>({ w: 0, h: 0 });

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const update = () => {
      const rect = el.getBoundingClientRect();
      const nw = Math.round(rect.width);
      const nh = Math.round(rect.height);
      setSize((prev) => (prev.w === nw && prev.h === nh ? prev : { w: nw, h: nh }));
    };

    update();
    const ro = new ResizeObserver(() => {
      update();
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const layout = useMemo(() => {
    const w = size.w > 80 ? size.w : 800;
    const h = size.h > 80 ? size.h : 340;
    return computeFrameLayout(w, h, compact);
  }, [size.w, size.h, compact]);

  const { w, h, pipeD, pipeR, pipeCenter, sheetInset, anchors } = layout;
  const isReady = size.w > 80 && size.h > 80;
  const isCompactGeom = w < 460 || compact;

  // Deterministic patina patches distributed along the 4 pipes
  const patinaSpots = useMemo(() => {
    const spots: { cx: number; cy: number; rx: number; ry: number; op: number; rot: number }[] = [];
    const hCount = Math.max(4, Math.floor(w / 145));
    const vCount = Math.max(3, Math.floor(h / 145));

    for (let i = 0; i < hCount; i++) {
      const t = (i + 0.35 + ((i * 37) % 10) * 0.03) / hCount;
      const x = 36 + t * Math.max(40, w - 72);
      spots.push(
        {
          cx: x,
          cy: pipeCenter + (i % 2 === 0 ? 2.2 : -1.8),
          rx: 14 + (i % 3) * 8,
          ry: 3.4 + (i % 2) * 1.4,
          op: 0.34 + (i % 3) * 0.09,
          rot: (i % 2 === 0 ? 1 : -1) * 4,
        },
        {
          cx: w - x,
          cy: h - pipeCenter + (i % 2 === 0 ? -2 : 2.1),
          rx: 16 + ((i + 1) % 3) * 7,
          ry: 3.5 + (i % 2) * 1.2,
          op: 0.32 + ((i + 2) % 3) * 0.09,
          rot: (i % 2 === 0 ? -1 : 1) * 5,
        }
      );
    }

    for (let i = 0; i < vCount; i++) {
      const t = (i + 0.4 + ((i * 29) % 10) * 0.025) / vCount;
      const y = 36 + t * Math.max(40, h - 72);
      spots.push(
        {
          cx: pipeCenter + (i % 2 === 0 ? 2 : -1.8),
          cy: y,
          rx: 3.5 + (i % 2) * 1.2,
          ry: 15 + (i % 3) * 7,
          op: 0.33 + (i % 3) * 0.08,
          rot: (i % 2 === 0 ? 1 : -1) * 4,
        },
        {
          cx: w - pipeCenter + (i % 2 === 0 ? -2 : 1.9),
          cy: h - y,
          rx: 3.4 + (i % 2) * 1.3,
          ry: 14 + ((i + 1) % 3) * 8,
          op: 0.35 + ((i + 1) % 3) * 0.08,
          rot: (i % 2 === 0 ? -1 : 1) * 4,
        }
      );
    }
    return spots;
  }, [w, h, pipeCenter]);

  const cornerConfigs = [
    { id: 'tl', x: pipeCenter, y: pipeCenter, rot: 0 },
    { id: 'tr', x: w - pipeCenter, y: pipeCenter, rot: 90 },
    { id: 'br', x: w - pipeCenter, y: h - pipeCenter, rot: 180 },
    { id: 'bl', x: pipeCenter, y: h - pipeCenter, rot: 270 },
  ];

  const couplingConfigs = [
    { id: 'ct', x: w / 2, y: pipeCenter, rot: 0 },
    { id: 'cb', x: w / 2, y: h - pipeCenter, rot: 0 },
    { id: 'cl', x: pipeCenter, y: h / 2, rot: 90 },
    { id: 'cr', x: w - pipeCenter, y: h / 2, rot: 90 },
  ];

  const LEATHER_CANVAS_SRC = '/assets/aistudio/_____c1e699b5.jpg';

  // Suspended distressed leather hide canvas inside the copper pipe frame,
  // preserving the exact leather color, grain, and creases from the user's photo
  // with a subtle warm vignette so light typography remains crisp and legible.
  const sheetBgStyle: React.CSSProperties =
    variant === 'warm'
      ? {
          backgroundColor: '#3a1e10',
          backgroundImage: [
            // Subtle warm tension glow from the 4 corner turnbuckles
            'radial-gradient(ellipse 46% 42% at 0% 0%, rgba(236, 168, 98, 0.16) 0%, transparent 70%)',
            'radial-gradient(ellipse 46% 42% at 100% 0%, rgba(232, 162, 92, 0.14) 0%, transparent 70%)',
            'radial-gradient(ellipse 46% 42% at 0% 100%, rgba(224, 152, 86, 0.13) 0%, transparent 70%)',
            'radial-gradient(ellipse 46% 42% at 100% 100%, rgba(236, 166, 96, 0.15) 0%, transparent 70%)',
            // Gentle warm leather vignette preserving true saddle-brown tone & text contrast
            'radial-gradient(ellipse 82% 78% at 50% 48%, rgba(34, 16, 8, 0.30) 0%, rgba(24, 11, 5, 0.44) 68%, rgba(15, 7, 3, 0.62) 100%)',
            `url('${LEATHER_CANVAS_SRC}')`,
          ].join(', '),
          backgroundSize: '100% 100%, 100% 100%, 100% 100%, 100% 100%, 100% 100%, cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          boxShadow: [
            // Volumetric drop shadow beneath the suspended leather canvas
            '0 18px 38px rgba(0, 0, 0, 0.80)',
            '0 6px 14px rgba(0, 0, 0, 0.64)',
            // Burnished / folded leather edge bevel
            'inset 0 0 0 1px rgba(216, 156, 94, 0.48)',
            'inset 0 0 0 3px rgba(26, 12, 6, 0.78)',
            'inset 0 0 0 4px rgba(176, 112, 58, 0.28)',
            'inset 0 0 26px rgba(16, 7, 3, 0.56)',
          ].join(', '),
        }
      : {
          backgroundColor: '#321a0e',
          backgroundImage: [
            // Subtle warm tension sheen radiating gently from the 4 corners
            'radial-gradient(ellipse 44% 40% at 0% 0%, rgba(224, 154, 88, 0.13) 0%, transparent 70%)',
            'radial-gradient(ellipse 44% 40% at 100% 0%, rgba(216, 146, 82, 0.12) 0%, transparent 70%)',
            'radial-gradient(ellipse 44% 40% at 0% 100%, rgba(210, 140, 78, 0.11) 0%, transparent 70%)',
            'radial-gradient(ellipse 44% 40% at 100% 100%, rgba(220, 150, 86, 0.13) 0%, transparent 70%)',
            // Balanced warm dark-leather vignette keeping authentic color/grain visible & text readable
            'radial-gradient(ellipse 84% 80% at 50% 48%, rgba(28, 13, 6, 0.36) 0%, rgba(20, 9, 4, 0.49) 70%, rgba(13, 6, 3, 0.66) 100%)',
            `url('${LEATHER_CANVAS_SRC}')`,
          ].join(', '),
          backgroundSize: '100% 100%, 100% 100%, 100% 100%, 100% 100%, 100% 100%, cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          boxShadow: [
            // Volumetric drop shadow beneath the suspended leather canvas
            '0 18px 36px rgba(0, 0, 0, 0.78)',
            '0 6px 14px rgba(0, 0, 0, 0.60)',
            // Burnished / folded leather edge bevel
            'inset 0 0 0 1px rgba(196, 136, 78, 0.42)',
            'inset 0 0 0 3px rgba(22, 10, 5, 0.80)',
            'inset 0 0 0 4px rgba(154, 96, 48, 0.24)',
            'inset 0 0 28px rgba(14, 6, 3, 0.58)',
          ].join(', '),
        };

  const hasGridContent = /\bgrid\b/.test(contentClassName);

  return (
    <div
      ref={rootRef}
      className={`relative flex flex-col ${className}`}
      style={{
        padding: `${sheetInset}px`,
      }}
    >
      {/* ====================================================================
          SUSPENDED DISTRESSED LEATHER CANVAS separated by ~17px open gap
          ==================================================================== */}
      <div
        className="relative flex w-full flex-1 flex-col rounded-[6px]"
        style={sheetBgStyle}
      >
        {/* Subtle corner pull creases & burnished top edge highlight */}
        <div
          className="pointer-events-none absolute inset-0 select-none overflow-hidden rounded-[6px]"
          aria-hidden="true"
        >
          <div
            className="absolute inset-0 opacity-75"
            style={{
              backgroundImage: [
                // Subtle diagonal tension creases radiating lightly from corners
                'conic-gradient(from 135deg at 0% 0%, transparent 0deg, rgba(255, 210, 152, 0.09) 10deg, transparent 24deg, transparent 360deg)',
                'conic-gradient(from 225deg at 100% 0%, transparent 0deg, rgba(255, 210, 152, 0.08) 10deg, transparent 24deg, transparent 360deg)',
                'conic-gradient(from 45deg at 0% 100%, transparent 0deg, rgba(255, 200, 140, 0.07) 10deg, transparent 24deg, transparent 360deg)',
                'conic-gradient(from 315deg at 100% 100%, transparent 0deg, rgba(255, 200, 140, 0.08) 10deg, transparent 24deg, transparent 360deg)',
              ].join(', '),
            }}
          />
          {/* Subtle edge glint along top folded leather border */}
          <div
            className="absolute inset-x-3 top-[1px] h-[1px]"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(242, 188, 126, 0.42) 18%, rgba(252, 212, 156, 0.58) 50%, rgba(242, 188, 126, 0.42) 82%, transparent 100%)',
            }}
          />
        </div>

        {/* Safe inner content zone — padded well clear of the grommet & overlock stitch band */}
        <div
          className={`relative z-10 w-full flex-1 ${
            hasGridContent ? '' : 'flex flex-col'
          } ${
            isCompactGeom ? 'p-6 sm:p-8' : 'px-7 py-8 sm:px-11 sm:py-10'
          } ${contentClassName}`}
          style={{
            textShadow: '0 1px 3px rgba(10, 4, 1, 0.65)',
          }}
        >
          {children}
        </div>
      </div>

      {/* ====================================================================
          STEAMPUNK COPPER PIPE FRAME + ELBOWS + COUPLINGS + GROMMETS + TURNBUCKLES
          ==================================================================== */}
      {isReady && (
        <svg
          viewBox={`0 0 ${w} ${h}`}
          width={w}
          height={h}
          className="pointer-events-none absolute inset-0 z-20 h-full w-full select-none overflow-visible"
          aria-hidden="true"
        >
          <defs>
            {/* Cylindrical horizontal copper pipe gradient (top-to-bottom lighting) */}
            <linearGradient id={`${uid}-pipe-h`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#261108" />
              <stop offset="14%" stopColor="#6c341a" />
              <stop offset="30%" stopColor="#d48349" />
              <stop offset="42%" stopColor="#f3b67c" />
              <stop offset="56%" stopColor="#9f4d26" />
              <stop offset="78%" stopColor="#4c210e" />
              <stop offset="92%" stopColor="#210d05" />
              <stop offset="100%" stopColor="#5e321a" />
            </linearGradient>

            {/* Cylindrical vertical copper pipe gradient (left-to-right lighting) */}
            <linearGradient id={`${uid}-pipe-v`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#261108" />
              <stop offset="14%" stopColor="#6c341a" />
              <stop offset="30%" stopColor="#d48349" />
              <stop offset="42%" stopColor="#f3b67c" />
              <stop offset="56%" stopColor="#9f4d26" />
              <stop offset="78%" stopColor="#4c210e" />
              <stop offset="92%" stopColor="#210d05" />
              <stop offset="100%" stopColor="#5e321a" />
            </linearGradient>

            {/* Antique gold patination gradient for elbow flanges, coupling lips & turnbuckles */}
            <linearGradient id={`${uid}-gold`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#4a2e10" />
              <stop offset="24%" stopColor="#d6a248" />
              <stop offset="45%" stopColor="#fae098" />
              <stop offset="68%" stopColor="#a97428" />
              <stop offset="100%" stopColor="#3b220a" />
            </linearGradient>

            {/* Cast corner elbow radial metallic shading */}
            <radialGradient id={`${uid}-elbow-cast`} cx="35%" cy="35%" r="70%">
              <stop offset="0%" stopColor="#efc07d" />
              <stop offset="32%" stopColor="#b96432" />
              <stop offset="68%" stopColor="#612c14" />
              <stop offset="100%" stopColor="#240e06" />
            </radialGradient>

            {/* Corner rivet/bolt dome */}
            <radialGradient id={`${uid}-rivet`} cx="35%" cy="30%" r="65%">
              <stop offset="0%" stopColor="#fff1c4" />
              <stop offset="38%" stopColor="#d9a44b" />
              <stop offset="78%" stopColor="#7a4a1b" />
              <stop offset="100%" stopColor="#2b1607" />
            </radialGradient>

            {/* Verdigris turquoise oxidation spot gradient */}
            <radialGradient id={`${uid}-patina`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#57b29d" stopOpacity="0.88" />
              <stop offset="52%" stopColor="#348474" stopOpacity="0.62" />
              <stop offset="100%" stopColor="#1e564c" stopOpacity="0" />
            </radialGradient>

            {/* Soft oxidation ring around each punched grommet */}
            <radialGradient id={`${uid}-grommet-ox`} cx="50%" cy="50%" r="50%">
              <stop offset="42%" stopColor="#1e564c" stopOpacity="0" />
              <stop offset="68%" stopColor="#46a18d" stopOpacity="0.52" />
              <stop offset="100%" stopColor="#2e7668" stopOpacity="0" />
            </radialGradient>

            {/* Pipe clamp metallic sheen */}
            <linearGradient id={`${uid}-clamp`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3b220d" />
              <stop offset="30%" stopColor="#d9a34c" />
              <stop offset="55%" stopColor="#f8dc94" />
              <stop offset="80%" stopColor="#946022" />
              <stop offset="100%" stopColor="#2e1808" />
            </linearGradient>

            {/* Realistic drop shadow under pipes, fittings, and tensioners */}
            <filter id={`${uid}-shadow`} x="-8%" y="-8%" width="116%" height="116%">
              <feDropShadow dx="0" dy="3" stdDeviation="3.2" floodColor="#030100" floodOpacity="0.78" />
            </filter>

            {/* Clip paths for the 4 straight pipes so patina stays strictly on the cylinder */}
            <clipPath id={`${uid}-pipes-clip`}>
              <rect x={pipeCenter} y={pipeCenter - pipeR} width={w - pipeCenter * 2} height={pipeD} />
              <rect x={pipeCenter} y={h - pipeCenter - pipeR} width={w - pipeCenter * 2} height={pipeD} />
              <rect x={pipeCenter - pipeR} y={pipeCenter} width={pipeD} height={h - pipeCenter * 2} />
              <rect x={w - pipeCenter - pipeR} y={pipeCenter} width={pipeD} height={h - pipeCenter * 2} />
            </clipPath>
          </defs>

          {/* ------------------------------------------------------------------
              1. FOUR CYLINDRICAL OXIDIZED COPPER PIPES (~14px)
              ------------------------------------------------------------------ */}
          <g filter={`url(#${uid}-shadow)`}>
            {/* Top pipe */}
            <rect
              x={pipeCenter}
              y={pipeCenter - pipeR}
              width={Math.max(0, w - pipeCenter * 2)}
              height={pipeD}
              fill={`url(#${uid}-pipe-h)`}
            />
            {/* Bottom pipe */}
            <rect
              x={pipeCenter}
              y={h - pipeCenter - pipeR}
              width={Math.max(0, w - pipeCenter * 2)}
              height={pipeD}
              fill={`url(#${uid}-pipe-h)`}
            />
            {/* Left pipe */}
            <rect
              x={pipeCenter - pipeR}
              y={pipeCenter}
              width={pipeD}
              height={Math.max(0, h - pipeCenter * 2)}
              fill={`url(#${uid}-pipe-v)`}
            />
            {/* Right pipe */}
            <rect
              x={w - pipeCenter - pipeR}
              y={pipeCenter}
              width={pipeD}
              height={Math.max(0, h - pipeCenter * 2)}
              fill={`url(#${uid}-pipe-v)`}
            />

            {/* Crisp specular copper gleam lines along each cylinder */}
            <line
              x1={pipeCenter + 16}
              y1={pipeCenter - pipeR * 0.3}
              x2={w - pipeCenter - 16}
              y2={pipeCenter - pipeR * 0.3}
              stroke="#ffe2b8"
              strokeOpacity="0.46"
              strokeWidth="1.2"
            />
            <line
              x1={pipeCenter + 16}
              y1={h - pipeCenter - pipeR * 0.3}
              x2={w - pipeCenter - 16}
              y2={h - pipeCenter - pipeR * 0.3}
              stroke="#ffe2b8"
              strokeOpacity="0.42"
              strokeWidth="1.2"
            />
            <line
              x1={pipeCenter - pipeR * 0.3}
              y1={pipeCenter + 16}
              x2={pipeCenter - pipeR * 0.3}
              y2={h - pipeCenter - 16}
              stroke="#ffe2b8"
              strokeOpacity="0.44"
              strokeWidth="1.2"
            />
            <line
              x1={w - pipeCenter - pipeR * 0.3}
              y1={pipeCenter + 16}
              x2={w - pipeCenter - pipeR * 0.3}
              y2={h - pipeCenter - 16}
              stroke="#ffe2b8"
              strokeOpacity="0.4"
              strokeWidth="1.2"
            />

            {/* Aged green-turquoise verdigris oxidation blotches clipped cleanly to pipes */}
            <g clipPath={`url(#${uid}-pipes-clip)`}>
              {patinaSpots.map((s, idx) => (
                <ellipse
                  key={`pat-${idx}`}
                  cx={s.cx}
                  cy={s.cy}
                  rx={s.rx}
                  ry={s.ry}
                  fill={`url(#${uid}-patina)`}
                  opacity={s.op}
                  transform={`rotate(${s.rot} ${s.cx} ${s.cy})`}
                />
              ))}
            </g>
          </g>

          {/* ------------------------------------------------------------------
              2. OVERLOCKED GROMMETS, PIPE CLAMPS & DOUBLE TURNBUCKLE TENSIONERS
              ------------------------------------------------------------------ */}
          <g>
            {anchors.map((a) => {
              const dx = a.gx - a.px;
              const dy = a.gy - a.py;
              const dist = Math.hypot(dx, dy) || 1;
              const ux = dx / dist;
              const uy = dy / dist;
              // Perpendicular unit vector for double parallel tension wires
              const nx = -uy;
              const ny = ux;
              const wireSpread = 2.05;

              const midX = (a.px + a.gx) * 0.5;
              const midY = (a.py + a.gy) * 0.5;
              const angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI;

              // End of wires right at the grommet rim (stop at edge of hole)
              const holeR = isCompactGeom ? 3.5 : 4.1;
              const endX = a.gx - ux * (holeR + 0.5);
              const endY = a.gy - uy * (holeR + 0.5);

              // Pipe clamp coordinates for side anchors
              const isHorizSide = a.side === 'top' || a.side === 'bottom';
              const isVertSide = a.side === 'left' || a.side === 'right';

              return (
                <g key={a.id}>
                  {/* Brass/copper pipe clamp collar ("хомут") on straight pipe edges */}
                  {isHorizSide && (
                    <g
                      transform={`translate(${a.px}, ${
                        a.side === 'top' ? pipeCenter : h - pipeCenter
                      })`}
                    >
                      <rect
                        x={-4.4}
                        y={-(pipeR + 1.4)}
                        width={8.8}
                        height={pipeD + 2.8}
                        rx={1.5}
                        fill={`url(#${uid}-clamp)`}
                        stroke="#251307"
                        strokeWidth="0.7"
                      />
                      <line
                        x1={0}
                        y1={-(pipeR + 1)}
                        x2={0}
                        y2={pipeR + 1}
                        stroke="#351b09"
                        strokeOpacity="0.6"
                        strokeWidth="0.8"
                      />
                      {/* Clamp eyelet lug facing open gap */}
                      <circle
                        cx={0}
                        cy={a.side === 'top' ? pipeR + 2.2 : -(pipeR + 2.2)}
                        r={2.1}
                        fill="#d7a24b"
                        stroke="#2b1608"
                        strokeWidth="0.7"
                      />
                    </g>
                  )}

                  {isVertSide && (
                    <g
                      transform={`translate(${
                        a.side === 'left' ? pipeCenter : w - pipeCenter
                      }, ${a.py})`}
                    >
                      <rect
                        x={-(pipeR + 1.4)}
                        y={-4.4}
                        width={pipeD + 2.8}
                        height={8.8}
                        rx={1.5}
                        fill={`url(#${uid}-gold)`}
                        stroke="#251307"
                        strokeWidth="0.7"
                      />
                      <line
                        x1={-(pipeR + 1)}
                        y1={0}
                        x2={pipeR + 1}
                        y2={0}
                        stroke="#351b09"
                        strokeOpacity="0.6"
                        strokeWidth="0.8"
                      />
                      {/* Clamp eyelet lug facing open gap */}
                      <circle
                        cx={a.side === 'left' ? pipeR + 2.2 : -(pipeR + 2.2)}
                        cy={0}
                        r={2.1}
                        fill="#d7a24b"
                        stroke="#2b1608"
                        strokeWidth="0.7"
                      />
                    </g>
                  )}

                  {/* Subtle greenish-turquoise oxidation halo around the punched grommet hole */}
                  <circle
                    cx={a.gx}
                    cy={a.gy}
                    r={holeR + 7.2}
                    fill={`url(#${uid}-grommet-ox)`}
                  />

                  {/* Punched circular hole (shows deep dark backdrop through sheet metal) */}
                  <circle
                    cx={a.gx}
                    cy={a.gy}
                    r={holeR}
                    fill="#080402"
                    stroke="#1c0d06"
                    strokeWidth="1.2"
                  />
                  {/* Inner metallic grommet collar */}
                  <circle
                    cx={a.gx}
                    cy={a.gy}
                    r={holeR + 0.9}
                    fill="none"
                    stroke="#b5773c"
                    strokeOpacity="0.7"
                    strokeWidth="1"
                  />

                  {/* Overlock radial metallic whip-stitching around the grommet hole */}
                  {STITCH_ANGLES.map((rad, sIdx) => {
                    const cos = Math.cos(rad);
                    const sin = Math.sin(rad);
                    const rIn = holeR - 0.3;
                    const rOut = holeR + (isCompactGeom ? 3.2 : 3.7);
                    const x1 = a.gx + cos * rIn;
                    const y1 = a.gy + sin * rIn;
                    const x2 = a.gx + cos * rOut;
                    const y2 = a.gy + sin * rOut;
                    return (
                      <g key={sIdx}>
                        <line
                          x1={x1 + 0.5}
                          y1={y1 + 0.6}
                          x2={x2 + 0.5}
                          y2={y2 + 0.6}
                          stroke="#120803"
                          strokeOpacity="0.78"
                          strokeWidth="1.15"
                          strokeLinecap="round"
                        />
                        <line
                          x1={x1}
                          y1={y1}
                          x2={x2}
                          y2={y2}
                          stroke={sIdx % 2 === 0 ? '#e6ba6e' : '#b87439'}
                          strokeWidth="1.05"
                          strokeLinecap="round"
                        />
                      </g>
                    );
                  })}

                  {/* Double taut copper-brass tension wires bridging the open gap */}
                  {/* Wire drop shadows */}
                  <line
                    x1={a.px + nx * wireSpread}
                    y1={a.py + ny * wireSpread + 1.5}
                    x2={endX + nx * (wireSpread * 0.72)}
                    y2={endY + ny * (wireSpread * 0.72) + 1.5}
                    stroke="#040201"
                    strokeOpacity="0.72"
                    strokeWidth="1.4"
                  />
                  <line
                    x1={a.px - nx * wireSpread}
                    y1={a.py - ny * wireSpread + 1.5}
                    x2={endX - nx * (wireSpread * 0.72)}
                    y2={endY - ny * (wireSpread * 0.72) + 1.5}
                    stroke="#040201"
                    strokeOpacity="0.72"
                    strokeWidth="1.4"
                  />

                  {/* Taut metallic twin wires */}
                  <line
                    x1={a.px + nx * wireSpread}
                    y1={a.py + ny * wireSpread}
                    x2={endX + nx * (wireSpread * 0.72)}
                    y2={endY + ny * (wireSpread * 0.72)}
                    stroke="#e7bc6c"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                  />
                  <line
                    x1={a.px - nx * wireSpread}
                    y1={a.py - ny * wireSpread}
                    x2={endX - nx * (wireSpread * 0.72)}
                    y2={endY - ny * (wireSpread * 0.72)}
                    stroke="#bf7c3d"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                  />

                  {/* Mini brass turnbuckle sleeve ("мини-талреп") centered in the open gap */}
                  <g transform={`translate(${midX}, ${midY}) rotate(${angleDeg})`}>
                    {/* Turnbuckle drop shadow */}
                    <rect
                      x={-5.6}
                      y={-2.2}
                      width={11.2}
                      height={5.6}
                      rx={1.8}
                      fill="#040201"
                      fillOpacity="0.65"
                    />
                    {/* Main brass barrel */}
                    <rect
                      x={-5.4}
                      y={-2.8}
                      width={10.8}
                      height={5.6}
                      rx={1.7}
                      fill={`url(#${uid}-gold)`}
                      stroke="#2a1608"
                      strokeWidth="0.65"
                    />
                    {/* Central hollow slot of turnbuckle */}
                    <rect
                      x={-2.6}
                      y={-0.95}
                      width={5.2}
                      height={1.9}
                      rx={0.7}
                      fill="#180b04"
                    />
                    {/* Lock-nut collars at both ends */}
                    <line x1={-4.1} y1={-2.7} x2={-4.1} y2={2.7} stroke="#fce3a4" strokeOpacity="0.6" strokeWidth="0.7" />
                    <line x1={4.1} y1={-2.7} x2={4.1} y2={2.7} stroke="#fce3a4" strokeOpacity="0.6" strokeWidth="0.7" />
                  </g>
                </g>
              );
            })}
          </g>

          {/* ------------------------------------------------------------------
              3. FOUR MID-SPAN PIPE COUPLINGS / SLEEVES (Муфты посередине труб)
              ------------------------------------------------------------------ */}
          <g filter={`url(#${uid}-shadow)`}>
            {couplingConfigs.map((c) => {
              const halfL = isCompactGeom ? 14 : 17;
              const bodyH = pipeD + 3.6;
              const lipH = pipeD + 5.6;
              return (
                <g key={c.id} transform={`translate(${c.x}, ${c.y}) rotate(${c.rot})`}>
                  {/* Main oxidized copper sleeve body */}
                  <rect
                    x={-halfL}
                    y={-bodyH / 2}
                    width={halfL * 2}
                    height={bodyH}
                    rx={2}
                    fill={`url(#${uid}-pipe-h)`}
                    stroke="#220e06"
                    strokeWidth="0.8"
                  />
                  {/* Oxidized verdigris recessed grooves flanking the central rib */}
                  <rect
                    x={-5.8}
                    y={-bodyH / 2 + 0.6}
                    width={3.2}
                    height={bodyH - 1.2}
                    fill="#2b6b5e"
                    fillOpacity="0.72"
                  />
                  <rect
                    x={2.6}
                    y={-bodyH / 2 + 0.6}
                    width={3.2}
                    height={bodyH - 1.2}
                    fill="#2b6b5e"
                    fillOpacity="0.72"
                  />
                  <line x1={-6} y1={-bodyH / 2} x2={-6} y2={bodyH / 2} stroke="#140804" strokeWidth="0.8" />
                  <line x1={6} y1={-bodyH / 2} x2={6} y2={bodyH / 2} stroke="#140804" strokeWidth="0.8" />

                  {/* Prominent central structural rib */}
                  <rect
                    x={-2.5}
                    y={-(lipH / 2)}
                    width={5}
                    height={lipH}
                    rx={1.5}
                    fill={`url(#${uid}-gold)`}
                    stroke="#281408"
                    strokeWidth="0.7"
                  />

                  {/* Flared gold-patinated left & right collar edges */}
                  <rect
                    x={-halfL - 2.2}
                    y={-(lipH / 2)}
                    width={4.6}
                    height={lipH}
                    rx={1.5}
                    fill={`url(#${uid}-gold)`}
                    stroke="#261307"
                    strokeWidth="0.7"
                  />
                  <rect
                    x={halfL - 2.4}
                    y={-(lipH / 2)}
                    width={4.6}
                    height={lipH}
                    rx={1.5}
                    fill={`url(#${uid}-gold)`}
                    stroke="#261307"
                    strokeWidth="0.7"
                  />
                  {/* Specular gold rim glints */}
                  <line
                    x1={-halfL}
                    y1={-lipH * 0.25}
                    x2={-halfL}
                    y2={-lipH * 0.05}
                    stroke="#fff3c8"
                    strokeOpacity="0.75"
                    strokeWidth="0.9"
                  />
                  <line
                    x1={halfL}
                    y1={-lipH * 0.25}
                    x2={halfL}
                    y2={-lipH * 0.05}
                    stroke="#fff3c8"
                    strokeOpacity="0.75"
                    strokeWidth="0.9"
                  />
                </g>
              );
            })}
          </g>

          {/* ------------------------------------------------------------------
              4. FOUR CAST 90° CORNER ELBOWS (Массивные литые угловые фитинги)
              ------------------------------------------------------------------ */}
          <g filter={`url(#${uid}-shadow)`}>
            {cornerConfigs.map((corner) => {
              const r = pipeR + 2.1; // bulkier cast elbow radius
              const arm = isCompactGeom ? 17 : 20;
              const flangeW = 4.8;
              const flangeH = pipeD + 5.6;
              return (
                <g
                  key={corner.id}
                  transform={`translate(${corner.x}, ${corner.y}) rotate(${corner.rot})`}
                >
                  {/* Cast 90° elbow main body (spanning from +X arm around corner to +Y arm) */}
                  <path
                    d={`M ${arm} ${-r} L ${-r + 5} ${-r} Q ${-r} ${-r} ${-r} ${-r + 5} L ${-r} ${arm} L ${r} ${arm} L ${r} ${r} Q ${r} ${r} ${r} ${r} L ${arm} ${r} Z`}
                    fill={`url(#${uid}-elbow-cast)`}
                    stroke="#220e06"
                    strokeWidth="0.9"
                    strokeLinejoin="round"
                  />

                  {/* Gold patination bevel highlight along outer cast bend */}
                  <path
                    d={`M ${arm - 2} ${-r + 1.4} L ${-r + 5.2} ${-r + 1.4} Q ${-r + 1.4} ${-r + 1.4} ${-r + 1.4} ${-r + 5.2} L ${-r + 1.4} ${arm - 2}`}
                    fill="none"
                    stroke="#f0c774"
                    strokeOpacity="0.58"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />

                  {/* Greenish-turquoise verdigris oxidation nestled inside the inner 90° elbow bend */}
                  <path
                    d={`M ${r - 1.2} ${r + 8} Q ${r - 1.5} ${r - 1.5} ${r + 8} ${r - 1.2} L ${r + 8} ${r + 0.8} Q ${r + 0.5} ${r + 0.5} ${r + 0.8} ${r + 8} Z`}
                    fill="#48a590"
                    fillOpacity="0.72"
                  />
                  <circle cx={r - 1.5} cy={r - 1.5} r={4.2} fill={`url(#${uid}-patina)`} opacity="0.8" />

                  {/* Inner corner eyelet lug where the diagonal corner tensioner anchors */}
                  <circle
                    cx={r - 1.5}
                    cy={r - 1.5}
                    r={2.5}
                    fill="#dba64e"
                    stroke="#261307"
                    strokeWidth="0.8"
                  />

                  {/* Flared gold-patinated flange collars at both pipe-entry ends of the elbow */}
                  {/* Horizontal (+X) flange */}
                  <rect
                    x={arm - flangeW * 0.5}
                    y={-flangeH / 2}
                    width={flangeW}
                    height={flangeH}
                    rx={1.5}
                    fill={`url(#${uid}-gold)`}
                    stroke="#251207"
                    strokeWidth="0.75"
                  />
                  {/* Vertical (+Y) flange */}
                  <rect
                    x={-flangeH / 2}
                    y={arm - flangeW * 0.5}
                    width={flangeH}
                    height={flangeW}
                    rx={1.5}
                    fill={`url(#${uid}-clamp)`}
                    stroke="#251207"
                    strokeWidth="0.75"
                  />

                  {/* Raised cast rivet / hex bolt right on the 90° bend */}
                  <circle
                    cx={-1.2}
                    cy={-1.2}
                    r={isCompactGeom ? 3.5 : 4.1}
                    fill="#190b04"
                    fillOpacity="0.75"
                  />
                  <circle
                    cx={-1.6}
                    cy={-1.6}
                    r={isCompactGeom ? 3.2 : 3.8}
                    fill={`url(#${uid}-rivet)`}
                    stroke="#2b1608"
                    strokeWidth="0.75"
                  />
                  {/* Tiny bolt slot + bright gold glint */}
                  <line
                    x1={-3.1}
                    y1={-0.3}
                    x2={-0.1}
                    y2={-2.9}
                    stroke="#3b200a"
                    strokeOpacity="0.75"
                    strokeWidth="0.9"
                    strokeLinecap="round"
                  />
                  <circle cx={-2.6} cy={-2.7} r={0.85} fill="#fff6d6" fillOpacity="0.85" />
                </g>
              );
            })}
          </g>
        </svg>
      )}
    </div>
  );
}
