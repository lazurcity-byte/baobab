import React from 'react';
import type { HolidayLightSyncRefs } from './PerimeterGarland';

const TREE_LAYER_SRC = '/assets/holiday/steampunk_tree.png';
const SNOWMAN_LAYER_SRC = '/assets/holiday/steampunk_snowman.png';

interface SteampunkHolidayCornerProps {
  syncRefs: HolidayLightSyncRefs;
}

const maskBaseStyle = (src: string): React.CSSProperties => ({
  maskImage: `url('${src}')`,
  WebkitMaskImage: `url('${src}')`,
  maskSize: '100% 100%',
  WebkitMaskSize: '100% 100%',
  maskRepeat: 'no-repeat',
  WebkitMaskRepeat: 'no-repeat',
  maskPosition: 'center',
  WebkitMaskPosition: 'center',
});

export function SteampunkHolidayCorner({ syncRefs }: SteampunkHolidayCornerProps) {
  return (
    <div
      className="pointer-events-none fixed bottom-0 right-1 select-none sm:right-2 md:right-3"
      style={{
        width: 'clamp(195px, 27vw, 435px)',
        aspectRatio: '960 / 912',
      }}
      aria-hidden="true"
    >
      {/* ==================================================================
          LAYER 1 (BACK): Steampunk Christmas Tree — recessed toward brick wall
          ================================================================== */}
      <div className="absolute -top-[2.2%] left-[2.6%] h-full w-full">
        {/* Dense soft wall cast shadow (mix-blend-multiply) */}
        <img
          src={TREE_LAYER_SRC}
          alt=""
          draggable={false}
          className="absolute inset-0 h-full w-full object-contain mix-blend-multiply"
          style={{
            transform: 'translate(3.2%, 2.4%) scale(1.015)',
            filter: 'brightness(0) blur(12px)',
            opacity: 0.72,
          }}
        />
        <img
          src={TREE_LAYER_SRC}
          alt=""
          draggable={false}
          className="absolute inset-0 h-full w-full object-contain mix-blend-multiply"
          style={{
            transform: 'translate(1.4%, 1.2%)',
            filter: 'brightness(0) blur(4px)',
            opacity: 0.56,
          }}
        />

        {/* Recessed tree body — naturally dimmed into wall shadow while keeping pine, copper & snow crisp */}
        <img
          src={TREE_LAYER_SRC}
          alt=""
          draggable={false}
          className="relative h-full w-full object-contain"
          style={{
            filter: 'brightness(0.77) contrast(1.06) saturate(0.95) sepia(0.11)',
          }}
        />

        {/* Garland-synced warm golden-amber reflection clipped strictly to tree alpha silhouette */}
        <div
          ref={syncRefs.treeReflect}
          className="absolute inset-0 mix-blend-soft-light"
          style={{
            ...maskBaseStyle(TREE_LAYER_SRC),
            opacity: 0.42,
            background:
              'radial-gradient(ellipse 85% 90% at 88% 58%, rgba(255, 206, 108, 0.85) 0%, rgba(245, 158, 11, 0.48) 44%, rgba(180, 83, 9, 0.14) 76%, rgba(0, 0, 0, 0) 100%)',
          }}
        />

        {/* Garland-synced metallic ornament glints clipped strictly to tree alpha silhouette */}
        <div
          ref={syncRefs.treeGlint}
          className="absolute inset-0 mix-blend-screen"
          style={{
            ...maskBaseStyle(TREE_LAYER_SRC),
            opacity: 0.34,
            background: [
              'radial-gradient(circle at 61% 14%, rgba(255, 240, 185, 0.72) 0%, rgba(251, 191, 36, 0.18) 12%, transparent 24%)',
              'radial-gradient(circle at 73% 43%, rgba(255, 224, 145, 0.52) 0%, rgba(245, 158, 11, 0.14) 16%, transparent 32%)',
              'radial-gradient(circle at 80% 66%, rgba(255, 214, 130, 0.58) 0%, rgba(234, 88, 12, 0.15) 16%, transparent 34%)',
            ].join(', '),
          }}
        />
      </div>

      {/* ==================================================================
          LAYER 2 (FRONT): Steampunk Snowman, Organic Snowdrift & Brass Baubles
          ================================================================== */}
      <div className="absolute inset-0">
        {/* Deep multi-layer cast shadow falling simultaneously onto the recessed tree behind & brick wall */}
        <img
          src={SNOWMAN_LAYER_SRC}
          alt=""
          draggable={false}
          className="absolute inset-0 h-full w-full object-contain mix-blend-multiply"
          style={{
            transform: 'translate(5.2%, 1.8%) scale(1.02)',
            filter: 'brightness(0) blur(14px)',
            opacity: 0.74,
          }}
        />
        <img
          src={SNOWMAN_LAYER_SRC}
          alt=""
          draggable={false}
          className="absolute inset-0 h-full w-full object-contain mix-blend-multiply"
          style={{
            transform: 'translate(2.4%, 1.4%)',
            filter: 'brightness(0) blur(5px)',
            opacity: 0.62,
          }}
        />

        {/* Dense grounded contact shadow directly beneath the snowdrift base */}
        <div
          className="absolute bottom-[0.4%] left-[9%] h-[8.5%] w-[68%] rounded-full mix-blend-multiply"
          style={{
            background:
              'radial-gradient(ellipse 52% 52% at 50% 58%, rgba(5, 2, 1, 0.92) 0%, rgba(8, 4, 2, 0.68) 48%, rgba(8, 4, 2, 0) 100%)',
            filter: 'blur(5px)',
          }}
        />

        {/* Snowman, organic snowdrift & whole carved brass baubles — warm cinematic vintage grading */}
        <img
          src={SNOWMAN_LAYER_SRC}
          alt=""
          draggable={false}
          className="relative h-full w-full object-contain"
          style={{
            filter: 'contrast(1.04) saturate(0.97) sepia(0.08)',
          }}
        />

        {/* Subtle -10% dimming on upper snowman only, leaving lower snowdrift & baubles undimmed */}
        <div
          className="absolute inset-0 mix-blend-multiply"
          style={{
            ...maskBaseStyle(SNOWMAN_LAYER_SRC),
            background:
              'linear-gradient(180deg, rgba(26, 16, 11, 0.14) 0%, rgba(26, 16, 11, 0.11) 52%, rgba(26, 16, 11, 0.04) 65%, rgba(26, 16, 11, 0) 74%)',
          }}
        />

        {/* Garland-synced warm golden-amber reflection clipped strictly to front layer alpha silhouette */}
        <div
          ref={syncRefs.snowmanReflect}
          className="absolute inset-0 mix-blend-soft-light"
          style={{
            ...maskBaseStyle(SNOWMAN_LAYER_SRC),
            opacity: 0.44,
            background: [
              'radial-gradient(ellipse 68% 65% at 78% 82%, rgba(255, 208, 112, 0.85) 0%, rgba(245, 158, 11, 0.45) 45%, rgba(180, 83, 9, 0.08) 78%, transparent 100%)',
              'radial-gradient(ellipse 52% 45% at 22% 84%, rgba(255, 198, 96, 0.56) 0%, rgba(234, 88, 12, 0.22) 55%, transparent 100%)',
            ].join(', '),
          }}
        />

        {/* Garland-synced specular glints on brass baubles, goggles & gears (strictly alpha-masked) */}
        <div
          ref={syncRefs.snowmanGlint}
          className="absolute inset-0 mix-blend-screen"
          style={{
            ...maskBaseStyle(SNOWMAN_LAYER_SRC),
            opacity: 0.36,
            background: [
              'radial-gradient(circle at 64% 81%, rgba(255, 232, 165, 0.65) 0%, rgba(245, 158, 11, 0.18) 12%, transparent 22%)',
              'radial-gradient(circle at 20% 82%, rgba(255, 226, 150, 0.58) 0%, rgba(245, 158, 11, 0.16) 11%, transparent 21%)',
              'radial-gradient(circle at 42% 41%, rgba(255, 238, 185, 0.48) 0%, rgba(251, 191, 36, 0.12) 10%, transparent 20%)',
            ].join(', '),
          }}
        />

        {/* Warm localized candlelight bounce onto snowman's face, scarf & candlestick (alpha-masked) */}
        <div
          className="baobab-candle-halo absolute inset-0 mix-blend-soft-light"
          style={{
            ...maskBaseStyle(SNOWMAN_LAYER_SRC),
            background:
              'radial-gradient(circle at 22.7% 50.7%, rgba(255, 224, 145, 0.92) 0%, rgba(245, 158, 11, 0.52) 18%, rgba(217, 119, 6, 0.14) 36%, transparent 56%)',
          }}
        />

        {/* Organic flickering warm candle glow centered precisely on the flame (22.71%, 50.71%) */}
        <div
          className="baobab-candle-halo absolute -translate-x-1/2 -translate-y-1/2 rounded-full mix-blend-screen"
          style={{
            left: '22.71%',
            top: '50.71%',
            width: '34%',
            height: '36%',
            background:
              'radial-gradient(circle at 50% 50%, rgba(255, 235, 170, 0.72) 0%, rgba(251, 170, 48, 0.38) 26%, rgba(234, 88, 12, 0.14) 55%, rgba(180, 60, 10, 0) 100%)',
          }}
        />
        <div
          className="baobab-candle-core absolute -translate-x-1/2 -translate-y-1/2 rounded-full mix-blend-screen"
          style={{
            left: '22.71%',
            top: '50.71%',
            width: '12.5%',
            height: '14%',
            background:
              'radial-gradient(circle at 50% 52%, rgba(255, 253, 240, 0.95) 0%, rgba(255, 214, 115, 0.72) 38%, rgba(245, 158, 11, 0.22) 72%, rgba(245, 158, 11, 0) 100%)',
          }}
        />
      </div>
    </div>
  );
}
