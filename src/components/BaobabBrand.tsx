import React, { useState } from 'react';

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

export function ConstellationBackdrop() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Subtle warm radial amber glow at top right & soft midnight depth at bottom left */}
      <div
        className="absolute -top-48 right-[-10%] h-[640px] w-[640px] rounded-full opacity-20 blur-[140px]"
        style={{
          background:
            'radial-gradient(circle, rgba(245,158,11,0.42) 0%, rgba(217,119,6,0.12) 45%, transparent 72%)',
        }}
      />
      <div
        className="absolute top-[42%] -left-48 h-[560px] w-[560px] rounded-full opacity-25 blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(37,65,135,0.45) 0%, rgba(17,29,58,0.15) 55%, transparent 75%)',
        }}
      />

      {/* Delicate constellation & tree-branch SVG lines */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.14]"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMin slice"
        viewBox="0 0 1440 900"
      >
        <g stroke="#CBD5E1" strokeWidth="0.6" strokeOpacity="0.35" fill="none">
          <path d="M90 140 L215 95 L340 165 L495 110 L620 185" />
          <path d="M215 95 L260 245 L395 295" />
          <path d="M960 90 L1085 155 L1245 105 L1370 190" />
          <path d="M1085 155 L1140 295 L1285 350" />
          <path d="M140 640 L285 595 L410 680 L555 630" />
          <path d="M1020 670 L1170 610 L1320 695" />
        </g>
        <g fill="#F59E0B" fillOpacity="0.55">
          <circle cx="90" cy="140" r="1.8" />
          <circle cx="215" cy="95" r="2.2" />
          <circle cx="340" cy="165" r="1.6" />
          <circle cx="495" cy="110" r="2" />
          <circle cx="260" cy="245" r="1.5" />
          <circle cx="1085" cy="155" r="2.4" />
          <circle cx="1245" cy="105" r="1.8" />
          <circle cx="1140" cy="295" r="1.7" />
          <circle cx="285" cy="595" r="1.8" />
          <circle cx="1170" cy="610" r="2" />
        </g>
      </svg>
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
