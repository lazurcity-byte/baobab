import React, { useEffect, useMemo, useRef, useState } from 'react';
import { PerimeterGarland } from './PerimeterGarland';
import { SteampunkHolidayCorner } from './SteampunkHolidayCorner';

const BAOBAB_LOGO_SRC = '/assets/aistudio/icon_6e496e75.png';

export function BaobabLogoIcon({ className = 'w-9 h-9' }: { className?: string }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return (
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <circle
          cx="20"
          cy="20"
          r="18.5"
          stroke="#F59E0B"
          strokeWidth="1.25"
          strokeOpacity="0.65"
        />
        <path
          d="M15.2 31.5C17.2 29.4 18.2 26.5 18.2 22.8V18.2M24.8 31.5C22.8 29.4 21.8 26.5 21.8 22.8V18.2M20 31.8V17.4"
          stroke="#F59E0B"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <img
      src={BAOBAB_LOGO_SRC}
      alt="Логотип Баобаб"
      referrerPolicy="no-referrer"
      onError={() => setImgFailed(true)}
      className={`object-contain drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)] ${className}`}
    />
  );
}

const BRICK_WALL_BG =
  '/src/assets/images/brick_gallery_wall_1797620436544.jpg';

/** Holiday decorations (garland + steampunk tree/snowman) are active Dec 6 through Jan 19 (off starting Jan 20) every year. */
function isHolidayDecorSeason(date: Date = new Date()): boolean {
  const month = date.getMonth(); // 0 = Jan, 11 = Dec
  const day = date.getDate();
  return (month === 11 && day >= 6) || (month === 0 && day < 20);
}

export function ConstellationBackdrop() {
  const [showHolidayDecor, setShowHolidayDecor] = useState<boolean>(() =>
    isHolidayDecorSeason()
  );

  useEffect(() => {
    const syncSeason = () => setShowHolidayDecor(isHolidayDecorSeason());
    syncSeason();
    const timer = window.setInterval(syncSeason, 30 * 60 * 1000);
    return () => window.clearInterval(timer);
  }, []);

  const treeReflect = useRef<HTMLDivElement | null>(null);
  const treeGlint = useRef<HTMLDivElement | null>(null);
  const snowmanReflect = useRef<HTMLDivElement | null>(null);
  const snowmanGlint = useRef<HTMLDivElement | null>(null);

  const holidaySyncRefs = useMemo(
    () => ({
      treeReflect,
      treeGlint,
      snowmanReflect,
      snowmanGlint,
    }),
    []
  );

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 select-none overflow-hidden bg-[#110a07]"
      aria-hidden="true"
    >
      {/* Wide-angle smaller-brick gallery wall with warm top spotlight */}
      <div
        className="absolute -inset-x-4 -bottom-16 -top-2 bg-cover bg-top bg-no-repeat"
        style={{
          backgroundImage: `url('${BRICK_WALL_BG}')`,
        }}
      />

      {/* Subtle readability scrim preserving the brick texture and central spotlight */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 65% 50% at 50% 14%, rgba(16, 9, 6, 0.24) 0%, rgba(14, 8, 5, 0.48) 55%, rgba(9, 5, 4, 0.72) 100%)',
        }}
      />

      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(12, 7, 5, 0.34) 0%, rgba(14, 8, 5, 0.46) 50%, rgba(10, 6, 4, 0.68) 100%)',
        }}
      />

      {/* Adaptive perimeter fairy lights garland + 2.5D steampunk holiday corner (Dec 6 – Jan 20) */}
      {showHolidayDecor && (
        <PerimeterGarland holidaySyncRefs={holidaySyncRefs}>
          <SteampunkHolidayCorner syncRefs={holidaySyncRefs} />
        </PerimeterGarland>
      )}
    </div>
  );
}

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  className = 'h-full w-full object-cover',
  fallbackLabel,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#18274c] to-[#0b132b] p-3 text-center text-slate-300 ${className}`}
        role="img"
        aria-label={alt}
      >
        <BaobabLogoIcon className="h-7 w-7 opacity-75" />
        {fallbackLabel && (
          <span className="mt-1.5 text-xs text-slate-400">{fallbackLabel}</span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
