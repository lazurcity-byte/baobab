import React, { useEffect, useMemo, useRef, useState } from 'react';

export interface HolidayLightSyncRefs {
  treeReflect: React.RefObject<HTMLDivElement | null>;
  treeGlint: React.RefObject<HTMLDivElement | null>;
  snowmanReflect: React.RefObject<HTMLDivElement | null>;
  snowmanGlint: React.RefObject<HTMLDivElement | null>;
}

interface PerimeterGarlandProps {
  /** Optional scene layer (e.g., 2.5D holiday corner) mounted above wall glow & below top garland wire */
  children?: React.ReactNode;
  /** Optional direct DOM refs on the holiday corner for 60fps synchronized reflections/glints */
  holidaySyncRefs?: HolidayLightSyncRefs;
}

type BulbTone = 'gold' | 'amber' | 'ivory';

interface BulbNode {
  index: number;
  /** Normalized clockwise perimeter position [0, 1) */
  u: number;
  /** Anchor point directly on the festoon wire */
  wireX: number;
  wireY: number;
  /** Center of the glowing bulb glass */
  bulbX: number;
  bulbY: number;
  /** End of short drop lead where brass socket begins */
  socketX: number;
  socketY: number;
  /** Angle in degrees for orienting the socket + elongated retro bulb */
  angleDeg: number;
  tone: BulbTone;
  /** Scale multiplier for subtle handmade variation */
  scale: number;
  /** Whether this bulb sits near the bottom-right corner for 2.5D corner light sync */
  cornerWeight: number;
  rightEdgeWeight: number;
  bottomEdgeWeight: number;
}

interface BokehNode {
  id: number;
  x: number;
  y: number;
  r: number;
  nearestBulb: number;
  tone: BulbTone;
  maxOpacity: number;
}

interface GarlandGeometry {
  width: number;
  height: number;
  wirePath: string;
  bulbs: BulbNode[];
  bokeh: BokehNode[];
}

/** Deterministic PRNG (Mulberry32) so geometry never jitters across resizes */
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function quadPoint(
  x0: number,
  y0: number,
  cx: number,
  cy: number,
  x1: number,
  y1: number,
  t: number
) {
  const mt = 1 - t;
  const x = mt * mt * x0 + 2 * mt * t * cx + t * t * x1;
  const y = mt * mt * y0 + 2 * mt * t * cy + t * t * y1;
  // Derivative for tangent
  const dx = 2 * mt * (cx - x0) + 2 * t * (x1 - cx);
  const dy = 2 * mt * (cy - y0) + 2 * t * (y1 - cy);
  return { x, y, dx, dy };
}

function buildPerimeterGeometry(width: number, height: number): GarlandGeometry {
  const w = Math.max(320, width);
  const h = Math.max(320, height);
  const isCompact = w < 640;
  const inset = isCompact ? 7 : 10;

  // Number of natural catenary festoon spans along horizontal & vertical edges
  const hSpans = Math.max(2, Math.round((w - inset * 2) / (isCompact ? 155 : 210)));
  const vSpans = Math.max(2, Math.round((h - inset * 2) / (isCompact ? 185 : 225)));

  const sagH = isCompact ? 12 : 17;
  const sagV = isCompact ? 9 : 13;

  interface Span {
    x0: number;
    y0: number;
    cx: number;
    cy: number;
    x1: number;
    y1: number;
    side: 'top' | 'right' | 'bottom' | 'left';
    approxLen: number;
  }

  const spans: Span[] = [];
  const rand = mulberry32(20261218);

  const leftX = inset;
  const rightX = w - inset;
  const topY = inset;
  const bottomY = h - inset;

  // 1. TOP EDGE: left -> right
  for (let i = 0; i < hSpans; i++) {
    const x0 = leftX + ((rightX - leftX) * i) / hSpans;
    const x1 = leftX + ((rightX - leftX) * (i + 1)) / hSpans;
    const sag = sagH * (0.86 + rand() * 0.28);
    spans.push({
      x0,
      y0: topY,
      cx: (x0 + x1) * 0.5,
      cy: topY + sag * 2,
      x1,
      y1: topY,
      side: 'top',
      approxLen: Math.hypot(x1 - x0, sag),
    });
  }

  // 2. RIGHT EDGE: top -> bottom
  for (let i = 0; i < vSpans; i++) {
    const y0 = topY + ((bottomY - topY) * i) / vSpans;
    const y1 = topY + ((bottomY - topY) * (i + 1)) / vSpans;
    const sag = sagV * (0.85 + rand() * 0.3);
    spans.push({
      x0: rightX,
      y0,
      cx: rightX - sag * 2,
      cy: (y0 + y1) * 0.5,
      x1: rightX,
      y1,
      side: 'right',
      approxLen: Math.hypot(y1 - y0, sag),
    });
  }

  // 3. BOTTOM EDGE: right -> left
  for (let i = 0; i < hSpans; i++) {
    const x0 = rightX - ((rightX - leftX) * i) / hSpans;
    const x1 = rightX - ((rightX - leftX) * (i + 1)) / hSpans;
    const sag = (sagH * 0.85) * (0.86 + rand() * 0.28);
    spans.push({
      x0,
      y0: bottomY,
      cx: (x0 + x1) * 0.5,
      cy: bottomY - sag * 2,
      x1,
      y1: bottomY,
      side: 'bottom',
      approxLen: Math.hypot(x1 - x0, sag),
    });
  }

  // 4. LEFT EDGE: bottom -> top
  for (let i = 0; i < vSpans; i++) {
    const y0 = bottomY - ((bottomY - topY) * i) / vSpans;
    const y1 = bottomY - ((bottomY - topY) * (i + 1)) / vSpans;
    const sag = sagV * (0.85 + rand() * 0.3);
    spans.push({
      x0: leftX,
      y0,
      cx: leftX + sag * 2,
      cy: (y0 + y1) * 0.5,
      x1: leftX,
      y1,
      side: 'left',
      approxLen: Math.hypot(y1 - y0, sag),
    });
  }

  // Build single closed clockwise SVG path
  let wirePath = `M ${spans[0].x0.toFixed(1)} ${spans[0].y0.toFixed(1)}`;
  for (const s of spans) {
    wirePath += ` Q ${s.cx.toFixed(1)} ${s.cy.toFixed(1)} ${s.x1.toFixed(1)} ${s.y1.toFixed(1)}`;
  }
  wirePath += ' Z';

  // Distribute retro bulbs evenly in clockwise order along the full closed contour
  const targetSpacing = isCompact ? 56 : 64;
  const totalLen = spans.reduce((acc, s) => acc + s.approxLen, 0);
  const bulbCount = Math.max(24, Math.min(92, Math.round(totalLen / targetSpacing)));

  // Precompute cumulative lengths along spans
  const cumLen: number[] = [0];
  for (let i = 0; i < spans.length; i++) {
    cumLen.push(cumLen[i] + spans[i].approxLen);
  }

  const toneCycle: BulbTone[] = ['gold', 'ivory', 'amber', 'gold', 'amber', 'ivory'];
  const bulbs: BulbNode[] = [];

  for (let i = 0; i < bulbCount; i++) {
    const dist = ((i + 0.5) / bulbCount) * totalLen;
    let spanIdx = 0;
    while (spanIdx < spans.length - 1 && cumLen[spanIdx + 1] < dist) {
      spanIdx++;
    }
    const span = spans[spanIdx];
    const localT = Math.max(
      0.03,
      Math.min(0.97, (dist - cumLen[spanIdx]) / Math.max(1, span.approxLen))
    );
    const pt = quadPoint(span.x0, span.y0, span.cx, span.cy, span.x1, span.y1, localT);

    // Base natural hanging direction (inward from perimeter with slight gravity pull)
    let baseAngleRad: number;
    if (span.side === 'top') {
      baseAngleRad = Math.PI * 0.5; // straight down
    } else if (span.side === 'right') {
      baseAngleRad = Math.PI * 0.78; // inward-left and slightly downward
    } else if (span.side === 'bottom') {
      baseAngleRad = -Math.PI * 0.5; // inward-upward
    } else {
      baseAngleRad = Math.PI * 0.22; // inward-right and slightly downward
    }

    // Small natural handmade tilt (±14 deg)
    const jitterDeg = (rand() - 0.5) * 28;
    const angleRad = baseAngleRad + (jitterDeg * Math.PI) / 180;
    const leadLen = (isCompact ? 5.2 : 6.8) + rand() * 2.2;
    const bulbCenterOffset = isCompact ? 10.5 : 12.2;

    const dirX = Math.cos(angleRad);
    const dirY = Math.sin(angleRad);

    const socketX = pt.x + dirX * leadLen;
    const socketY = pt.y + dirY * leadLen;
    const bulbX = pt.x + dirX * (leadLen + bulbCenterOffset);
    const bulbY = pt.y + dirY * (leadLen + bulbCenterOffset);

    // SVG bulb shape points downward (+Y), so subtract 90 deg from polar angle
    const angleDeg = (angleRad * 180) / Math.PI - 90;

    // Spatial weights for live bottom-right steampunk scene synchronization
    const normX = bulbX / w;
    const normY = bulbY / h;
    const cornerWeight =
      normX > 0.56 && normY > 0.44
        ? Math.min(1, ((normX - 0.56) / 0.44) * 0.65 + ((normY - 0.44) / 0.56) * 0.55)
        : 0;
    const rightEdgeWeight = span.side === 'right' && normY > 0.34 ? 1 : 0;
    const bottomEdgeWeight = span.side === 'bottom' && normX > 0.52 ? 1 : 0;

    bulbs.push({
      index: i,
      u: i / bulbCount,
      wireX: pt.x,
      wireY: pt.y,
      socketX,
      socketY,
      bulbX,
      bulbY,
      angleDeg,
      tone: toneCycle[(i + Math.floor(rand() * 2)) % toneCycle.length],
      scale: (isCompact ? 0.86 : 1) * (0.94 + rand() * 0.12),
      cornerWeight,
      rightEdgeWeight,
      bottomEdgeWeight,
    });
  }

  // Atmospheric translucent bokeh circles scattered gently along the perimeter
  const bokeh: BokehNode[] = [];
  const bokehStride = isCompact ? 3 : 2;
  let bokehId = 0;
  for (let i = 0; i < bulbs.length; i += bokehStride) {
    const b = bulbs[i];
    const inwardX = b.bulbX < w * 0.5 ? 1 : -1;
    const inwardY = b.bulbY < h * 0.5 ? 1 : -1;
    const distFromEdge = (isCompact ? 18 : 26) + rand() * (isCompact ? 26 : 42);
    const offsetX =
      Math.abs(b.bulbX - leftX) < 60 || Math.abs(b.bulbX - rightX) < 60
        ? inwardX * distFromEdge
        : (rand() - 0.5) * 34;
    const offsetY =
      Math.abs(b.bulbY - topY) < 60 || Math.abs(b.bulbY - bottomY) < 60
        ? inwardY * distFromEdge
        : (rand() - 0.5) * 34;

    bokeh.push({
      id: bokehId++,
      x: Math.max(12, Math.min(w - 12, b.bulbX + offsetX)),
      y: Math.max(12, Math.min(h - 12, b.bulbY + offsetY)),
      r: (isCompact ? 10 : 14) + rand() * (isCompact ? 14 : 22),
      nearestBulb: i,
      tone: b.tone,
      maxOpacity: 0.14 + rand() * 0.16,
    });
  }

  return { width: w, height: h, wirePath, bulbs, bokeh };
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function fract(x: number): number {
  return x - Math.floor(x);
}

/**
 * Evaluates one of the 6 lighting programs for bulb `index` (normalized position `u` in [0,1)) at time `t` seconds.
 * Returns normalized intensity in [0.06, 1.0].
 */
function evaluateProgram(programIndex: number, index: number, u: number, t: number): number {
  switch (programIndex) {
    case 0: {
      // 1. Clockwise chasing lights with soft fading trail
      const comets = 4;
      const phase = fract(t * 0.23 - u * comets);
      // Sharp warm head + smooth exponential trailing tail
      const head = Math.exp(-Math.pow(phase / 0.08, 2));
      const trail = Math.exp(-phase * 4.4);
      return 0.1 + 0.9 * Math.max(head, trail);
    }

    case 1: {
      // 2. Classic alternating odd/even blink with smooth incandescent filament warm-up/cool-down
      const period = 1.9;
      const cycle = fract(t / period + (index % 2 === 0 ? 0 : 0.5));
      // Smooth warm-up [0..0.18], bright plateau [0.18..0.46], gentle filament afterglow [0.46..0.78]
      if (cycle < 0.18) {
        return 0.1 + 0.9 * smoothstep(0, 0.18, cycle);
      }
      if (cycle < 0.46) {
        return 0.94 + 0.06 * Math.sin(((cycle - 0.18) / 0.28) * Math.PI);
      }
      if (cycle < 0.82) {
        const cool = 1 - smoothstep(0.46, 0.82, cycle);
        return 0.1 + 0.84 * Math.pow(cool, 1.35);
      }
      return 0.1;
    }

    case 2: {
      // 3. Reverse counter-clockwise chasing lights with soft fading trail
      const comets = 4;
      const phase = fract(t * 0.23 + u * comets);
      const head = Math.exp(-Math.pow(phase / 0.08, 2));
      const trail = Math.exp(-phase * 4.4);
      return 0.1 + 0.9 * Math.max(head, trail);
    }

    case 3: {
      // 4. Smooth shimmering wave flowing around the full perimeter
      const primary = 0.5 + 0.5 * Math.sin(u * Math.PI * 2 * 3 - t * 2.15);
      const secondary = 0.5 + 0.5 * Math.sin(u * Math.PI * 2 * 5 + t * 1.15);
      const wave = primary * 0.72 + secondary * 0.28;
      return 0.16 + 0.84 * Math.pow(wave, 1.15);
    }

    case 4: {
      // 5. Three-circuit step-by-step alternation with gentle decay of previous circuit
      const stepDuration = 0.62;
      const stepPos = t / stepDuration;
      const activeCircuit = Math.floor(stepPos) % 3;
      const localPhase = fract(stepPos);
      const circuit = index % 3;

      if (circuit === activeCircuit) {
        // Warm filament rise into bright hold
        const rise = smoothstep(0, 0.26, localPhase);
        return 0.14 + 0.86 * rise;
      }
      const prevCircuit = (activeCircuit + 2) % 3;
      if (circuit === prevCircuit) {
        // Smooth incandescent decay of previous circuit
        const decay = Math.exp(-localPhase * 3.4);
        return 0.1 + 0.78 * decay;
      }
      return 0.1;
    }

    case 5:
    default: {
      // 6. Counter-directional meeting pulses traveling clockwise & counter-clockwise simultaneously
      const pulses = 3;
      const cwDist = Math.abs(fract(u * pulses - t * 0.26 + 0.5) - 0.5) * 2;
      const ccwDist = Math.abs(fract(u * pulses + t * 0.26 + 0.5) - 0.5) * 2;
      const cwPulse = Math.exp(-Math.pow(cwDist / 0.26, 2));
      const ccwPulse = Math.exp(-Math.pow(ccwDist / 0.26, 2));
      const combined = Math.min(1, cwPulse * 0.82 + ccwPulse * 0.82);
      return 0.09 + 0.91 * combined;
    }
  }
}

const PROGRAM_COUNT = 6;
const PROGRAM_DURATION_SEC = 6.5;
const CROSSFADE_SEC = 0.85;

export function PerimeterGarland({ children, holidaySyncRefs }: PerimeterGarlandProps) {
  const [viewport, setViewport] = useState(() => ({
    width: typeof window !== 'undefined' ? window.innerWidth : 1440,
    height: typeof window !== 'undefined' ? window.innerHeight : 900,
  }));

  useEffect(() => {
    let timer: number | undefined;
    const updateSize = () => {
      setViewport({ width: window.innerWidth, height: window.innerHeight });
    };
    const handleResize = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(updateSize, 90);
    };
    window.addEventListener('resize', handleResize, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const geometry = useMemo(
    () => buildPerimeterGeometry(viewport.width, viewport.height),
    [viewport.width, viewport.height]
  );

  // Direct SVG element refs for zero-React-render 60fps updates
  const wallLightRefs = useRef<(SVGCircleElement | null)[]>([]);
  const haloRefs = useRef<(SVGCircleElement | null)[]>([]);
  const bokehRefs = useRef<(SVGCircleElement | null)[]>([]);
  const bulbCoreRefs = useRef<(SVGEllipseElement | null)[]>([]);
  const bulbGlintRefs = useRef<(SVGEllipseElement | null)[]>([]);

  useEffect(() => {
    const bulbs = geometry.bulbs;
    const bokehList = geometry.bokeh;
    const count = bulbs.length;
    const values = new Float32Array(count);

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionQuery.matches;

    const applyFrame = (intensities: Float32Array) => {
      let cornerWeightedSum = 0;
      let cornerWeightTotal = 0;
      let rightSum = 0;
      let rightCount = 0;
      let bottomSum = 0;
      let bottomCount = 0;

      for (let i = 0; i < count; i++) {
        const v = intensities[i];
        const b = bulbs[i];

        // 1. Wall illumination (mix-blend-color-dodge)
        const wallEl = wallLightRefs.current[i];
        if (wallEl) {
          wallEl.style.opacity = (v * 0.72).toFixed(3);
        }

        // 2. Soft halo around bulb (mix-blend-screen)
        const haloEl = haloRefs.current[i];
        if (haloEl) {
          haloEl.style.opacity = (v * 0.76).toFixed(3);
        }

        // 3. Bulb glowing radial core
        const coreEl = bulbCoreRefs.current[i];
        if (coreEl) {
          coreEl.style.opacity = (0.06 + v * 0.94).toFixed(3);
        }

        // 4. Tiny bright specular filament glint
        const glintEl = bulbGlintRefs.current[i];
        if (glintEl) {
          glintEl.style.opacity = (v * v * 0.95).toFixed(3);
        }

        // Accumulate live illumination levels near bottom-right steampunk corner
        if (b.cornerWeight > 0) {
          cornerWeightedSum += v * b.cornerWeight;
          cornerWeightTotal += b.cornerWeight;
        }
        if (b.rightEdgeWeight > 0) {
          rightSum += v;
          rightCount++;
        }
        if (b.bottomEdgeWeight > 0) {
          bottomSum += v;
          bottomCount++;
        }
      }

      // 5. Atmospheric bokeh circles synced to nearest bulb
      for (let k = 0; k < bokehList.length; k++) {
        const bk = bokehList[k];
        const bkEl = bokehRefs.current[k];
        if (bkEl) {
          const bVal = intensities[bk.nearestBulb] ?? 0.3;
          bkEl.style.opacity = (bVal * bk.maxOpacity).toFixed(3);
        }
      }

      // 6. Synchronize bottom-right 2.5D steampunk tree & snowman reflections and ornament glints
      if (holidaySyncRefs) {
        const cornerAvg = cornerWeightTotal > 0 ? cornerWeightedSum / cornerWeightTotal : 0.5;
        const rightAvg = rightCount > 0 ? rightSum / rightCount : cornerAvg;
        const bottomAvg = bottomCount > 0 ? bottomSum / bottomCount : cornerAvg;

        if (holidaySyncRefs.treeReflect.current) {
          holidaySyncRefs.treeReflect.current.style.opacity = (
            0.18 +
            rightAvg * 0.56
          ).toFixed(3);
        }
        if (holidaySyncRefs.treeGlint.current) {
          holidaySyncRefs.treeGlint.current.style.opacity = (
            0.08 +
            Math.pow(rightAvg, 1.45) * 0.58
          ).toFixed(3);
        }
        if (holidaySyncRefs.snowmanReflect.current) {
          holidaySyncRefs.snowmanReflect.current.style.opacity = (
            0.2 +
            (bottomAvg * 0.65 + cornerAvg * 0.35) * 0.54
          ).toFixed(3);
        }
        if (holidaySyncRefs.snowmanGlint.current) {
          holidaySyncRefs.snowmanGlint.current.style.opacity = (
            0.1 +
            Math.pow(bottomAvg * 0.7 + rightAvg * 0.3, 1.4) * 0.56
          ).toFixed(3);
        }
      }
    };

    const applyStaticCalmGlow = () => {
      for (let i = 0; i < count; i++) {
        // Gentle steady warmth with tiny natural bulb-to-bulb luminance variation
        values[i] = 0.64 + 0.08 * Math.sin(i * 1.7);
      }
      applyFrame(values);
    };

    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      if (reducedMotion) return;
      const elapsed = (now - startTime) * 0.001;

      const totalSlot = elapsed / PROGRAM_DURATION_SEC;
      const currentProg = Math.floor(totalSlot) % PROGRAM_COUNT;
      const nextProg = (currentProg + 1) % PROGRAM_COUNT;
      const timeInProg = elapsed % PROGRAM_DURATION_SEC;
      const fadeStart = PROGRAM_DURATION_SEC - CROSSFADE_SEC;
      const blend =
        timeInProg > fadeStart
          ? smoothstep(fadeStart, PROGRAM_DURATION_SEC, timeInProg)
          : 0;

      for (let i = 0; i < count; i++) {
        const b = bulbs[i];
        const aVal = evaluateProgram(currentProg, b.index, b.u, elapsed);
        if (blend > 0.001) {
          const bVal = evaluateProgram(nextProg, b.index, b.u, elapsed);
          values[i] = aVal + (bVal - aVal) * blend;
        } else {
          values[i] = aVal;
        }
      }

      applyFrame(values);
      rafId = window.requestAnimationFrame(tick);
    };

    const handleMotionChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
      window.cancelAnimationFrame(rafId);
      if (reducedMotion) {
        applyStaticCalmGlow();
      } else {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    motionQuery.addEventListener('change', handleMotionChange);

    if (reducedMotion) {
      applyStaticCalmGlow();
    } else {
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, [geometry, holidaySyncRefs]);

  const { width, height, wirePath, bulbs, bokeh } = geometry;
  const isCompact = width < 640;
  const wallLightRadius = isCompact ? 62 : 96;
  const haloRadius = isCompact ? 22 : 30;

  return (
    <>
      {/* LAYER 1: Wide soft radial illumination onto the brick wall (mix-blend-color-dodge) */}
      <svg
        viewBox={`0 0 ${width} ${height}`}
        width={width}
        height={height}
        className="pointer-events-none fixed inset-0 h-full w-full select-none mix-blend-color-dodge"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="pg-wall-gold" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFE190" stopOpacity="0.95" />
            <stop offset="28%" stopColor="#F59E0B" stopOpacity="0.52" />
            <stop offset="65%" stopColor="#B45309" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#92400E" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="pg-wall-amber" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFCA6A" stopOpacity="0.95" />
            <stop offset="28%" stopColor="#EA580C" stopOpacity="0.5" />
            <stop offset="65%" stopColor="#9A3412" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#7C2D12" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="pg-wall-ivory" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF5D6" stopOpacity="0.92" />
            <stop offset="30%" stopColor="#FBBF24" stopOpacity="0.46" />
            <stop offset="65%" stopColor="#B45309" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#78350F" stopOpacity="0" />
          </radialGradient>
        </defs>

        {bulbs.map((b, idx) => (
          <circle
            key={`wl-${idx}`}
            ref={(el) => {
              wallLightRefs.current[idx] = el;
            }}
            cx={b.bulbX}
            cy={b.bulbY}
            r={wallLightRadius * b.scale}
            fill={`url(#pg-wall-${b.tone})`}
            style={{ opacity: 0.4 }}
          />
        ))}
      </svg>

      {/* MIDDLE SLOT: 2.5D holiday corner mounted above wall & wall illumination, below UI */}
      {children}

      {/* LAYER 2: Soft bulb halos + atmospheric translucent bokeh along perimeter (mix-blend-screen) */}
      <svg
        viewBox={`0 0 ${width} ${height}`}
        width={width}
        height={height}
        className="pointer-events-none fixed inset-0 h-full w-full select-none mix-blend-screen"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="pg-halo-gold" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF4C2" stopOpacity="0.92" />
            <stop offset="32%" stopColor="#FBBF24" stopOpacity="0.42" />
            <stop offset="70%" stopColor="#D97706" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#D97706" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="pg-halo-amber" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFE1A8" stopOpacity="0.9" />
            <stop offset="32%" stopColor="#F97316" stopOpacity="0.4" />
            <stop offset="70%" stopColor="#C2410C" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#C2410C" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="pg-halo-ivory" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFBEB" stopOpacity="0.95" />
            <stop offset="34%" stopColor="#FDE68A" stopOpacity="0.38" />
            <stop offset="72%" stopColor="#D97706" stopOpacity="0.09" />
            <stop offset="100%" stopColor="#D97706" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="pg-bokeh-gold" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.55" />
            <stop offset="72%" stopColor="#F59E0B" stopOpacity="0.32" />
            <stop offset="92%" stopColor="#FCD34D" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="pg-bokeh-amber" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FDBA74" stopOpacity="0.5" />
            <stop offset="72%" stopColor="#EA580C" stopOpacity="0.28" />
            <stop offset="92%" stopColor="#FB923C" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#EA580C" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="pg-bokeh-ivory" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FEF3C7" stopOpacity="0.58" />
            <stop offset="72%" stopColor="#FBBF24" stopOpacity="0.26" />
            <stop offset="92%" stopColor="#FDE68A" stopOpacity="0.44" />
            <stop offset="100%" stopColor="#FBBF24" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Atmospheric perimeter bokeh */}
        {bokeh.map((bk, idx) => (
          <circle
            key={`bk-${bk.id}`}
            ref={(el) => {
              bokehRefs.current[idx] = el;
            }}
            cx={bk.x}
            cy={bk.y}
            r={bk.r}
            fill={`url(#pg-bokeh-${bk.tone})`}
            style={{ opacity: 0.14 }}
          />
        ))}

        {/* Bulb halos */}
        {bulbs.map((b, idx) => (
          <circle
            key={`hl-${idx}`}
            ref={(el) => {
              haloRefs.current[idx] = el;
            }}
            cx={b.bulbX}
            cy={b.bulbY}
            r={haloRadius * b.scale}
            fill={`url(#pg-halo-${b.tone})`}
            style={{ opacity: 0.45 }}
          />
        ))}
      </svg>

      {/* LAYER 3: Wire (drop shadow + dark cord + golden rim) + Brass sockets + Retro Edison bulbs */}
      <svg
        viewBox={`0 0 ${width} ${height}`}
        width={width}
        height={height}
        className="pointer-events-none fixed inset-0 h-full w-full select-none"
        aria-hidden="true"
      >
        <defs>
          <filter id="pg-wire-shadow" x="-5%" y="-5%" width="110%" height="110%">
            <feDropShadow dx="1.5" dy="3.2" stdDeviation="2.4" floodColor="#040201" floodOpacity="0.72" />
          </filter>

          <linearGradient id="pg-brass-socket" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3B2511" />
            <stop offset="32%" stopColor="#B88746" />
            <stop offset="56%" stopColor="#E6C37A" />
            <stop offset="82%" stopColor="#7C5223" />
            <stop offset="100%" stopColor="#2C1A0B" />
          </linearGradient>

          <radialGradient id="pg-core-gold" cx="50%" cy="44%" r="54%">
            <stop offset="0%" stopColor="#FFFDF2" stopOpacity="1" />
            <stop offset="34%" stopColor="#FFE185" stopOpacity="0.96" />
            <stop offset="72%" stopColor="#F59E0B" stopOpacity="0.76" />
            <stop offset="100%" stopColor="#B45309" stopOpacity="0.15" />
          </radialGradient>
          <radialGradient id="pg-core-amber" cx="50%" cy="44%" r="54%">
            <stop offset="0%" stopColor="#FFF7DE" stopOpacity="1" />
            <stop offset="34%" stopColor="#FFC15E" stopOpacity="0.96" />
            <stop offset="72%" stopColor="#EA580C" stopOpacity="0.78" />
            <stop offset="100%" stopColor="#9A3412" stopOpacity="0.15" />
          </radialGradient>
          <radialGradient id="pg-core-ivory" cx="50%" cy="44%" r="54%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="36%" stopColor="#FFF3C7" stopOpacity="0.96" />
            <stop offset="74%" stopColor="#FBBF24" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#B45309" stopOpacity="0.14" />
          </radialGradient>
        </defs>

        {/* Continuous closed dark festoon wire with soft drop shadow onto the wall */}
        <path
          d={wirePath}
          fill="none"
          stroke="#19110c"
          strokeWidth={isCompact ? 1.8 : 2.15}
          strokeLinejoin="round"
          filter="url(#pg-wire-shadow)"
        />
        {/* Delicate warm golden specular highlight along wire contour */}
        <path
          d={wirePath}
          fill="none"
          stroke="#e8b86d"
          strokeOpacity="0.34"
          strokeWidth={isCompact ? 0.65 : 0.75}
          strokeLinejoin="round"
          transform="translate(-0.35, -0.45)"
        />

        {/* Short drop leads, miniature brass sockets & elongated retro bulbs */}
        {bulbs.map((b, idx) => (
          <g key={`bulb-${idx}`}>
            {/* Short drop lead shadow */}
            <line
              x1={b.wireX + 1}
              y1={b.wireY + 2}
              x2={b.socketX + 1}
              y2={b.socketY + 2}
              stroke="#050201"
              strokeOpacity="0.5"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            {/* Short dark drop lead */}
            <line
              x1={b.wireX}
              y1={b.wireY}
              x2={b.socketX}
              y2={b.socketY}
              stroke="#241810"
              strokeWidth="1.2"
              strokeLinecap="round"
            />

            {/* Oriented brass socket + elongated retro glass bulb */}
            <g transform={`translate(${b.socketX.toFixed(1)}, ${b.socketY.toFixed(1)}) rotate(${b.angleDeg.toFixed(1)}) scale(${b.scale.toFixed(3)})`}>
              {/* Brass/bronze socket cap & ribbed collar */}
              <rect
                x="-2.4"
                y="0"
                width="4.8"
                height="5.2"
                rx="1.2"
                fill="url(#pg-brass-socket)"
                stroke="#221308"
                strokeWidth="0.45"
              />
              <line x1="-2.3" y1="2.4" x2="2.3" y2="2.4" stroke="#3b2310" strokeWidth="0.55" />
              <line x1="-2.1" y1="4.4" x2="2.1" y2="4.4" stroke="#f4d58d" strokeOpacity="0.45" strokeWidth="0.45" />

              {/* Muted smoked-glass elongated retro Edison silhouette (always visible in off phase) */}
              <path
                d="M -2.2 5.0 C -3.8 7.5, -4.5 11.4, -3.5 15.0 C -2.7 17.5, -1.2 19.2, 0 19.4 C 1.2 19.2, 2.7 17.5, 3.5 15.0 C 4.5 11.4, 3.8 7.5, 2.2 5.0 Z"
                fill="#29190e"
                fillOpacity="0.62"
                stroke="#c8944a"
                strokeOpacity="0.34"
                strokeWidth="0.55"
              />

              {/* Warm glowing radial-gradient core */}
              <ellipse
                ref={(el) => {
                  bulbCoreRefs.current[idx] = el;
                }}
                cx="0"
                cy="12.2"
                rx="3.7"
                ry="6.6"
                fill={`url(#pg-core-${b.tone})`}
                style={{ opacity: 0.6 }}
              />

              {/* Tiny bright filament / glass specular glint */}
              <ellipse
                ref={(el) => {
                  bulbGlintRefs.current[idx] = el;
                }}
                cx="-0.85"
                cy="10.4"
                rx="1.1"
                ry="2.5"
                fill="#FFFDF5"
                style={{ opacity: 0.55 }}
              />
            </g>
          </g>
        ))}
      </svg>
    </>
  );
}
