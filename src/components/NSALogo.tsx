import React from 'react';

interface NSALogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
}

/**
 * Original geometric NSA brand mark combining a hexagonal security perimeter,
 * interconnected network nodes, and an angular "N" telemetry bridge.
 */
export const NSALogo: React.FC<NSALogoProps> = ({
  variant = 'dark',
  size = 'md',
  showTagline = false,
}) => {
  const dimensions = {
    sm: { icon: 30, text: 'text-lg', sub: 'text-[9px]' },
    md: { icon: 36, text: 'text-xl', sub: 'text-[10px]' },
    lg: { icon: 44, text: 'text-2xl', sub: 'text-[11px]' },
  }[size];

  const primaryText = variant === 'dark' ? 'text-white' : 'text-nsa-navy';
  const secondaryText = variant === 'dark' ? 'text-slate-400' : 'text-slate-500';
  const frameBg = variant === 'dark' ? '#0B1E3B' : '#07172E';

  return (
    <div className="inline-flex items-center gap-3 select-none">
      <svg
        width={dimensions.icon}
        height={dimensions.icon}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="nsaHexStroke" x1="6" y1="4" x2="42" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#37C5E8" />
            <stop offset="100%" stopColor="#168BFF" />
          </linearGradient>
          <linearGradient id="nsaBridgeStroke" x1="15" y1="15" x2="33" y2="33" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#37C5E8" />
          </linearGradient>
        </defs>
        <path
          d="M24 3.5L41.5 13.6V34.4L24 44.5L6.5 34.4V13.6L24 3.5Z"
          fill={frameBg}
          stroke="url(#nsaHexStroke)"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Internal subtle mesh lines */}
        <path
          d="M15.5 31.5L24 16.5M24 31.5L32.5 16.5"
          stroke="#168BFF"
          strokeOpacity="0.35"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        {/* Core angular N connectivity motif */}
        <path
          d="M15.5 31.5V16.5L32.5 31.5V16.5"
          stroke="url(#nsaBridgeStroke)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Connected network nodes */}
        <circle cx="15.5" cy="16.5" r="2.2" fill="#37C5E8" />
        <circle cx="15.5" cy="31.5" r="2.2" fill="#168BFF" />
        <circle cx="32.5" cy="16.5" r="2.2" fill="#168BFF" />
        <circle cx="32.5" cy="31.5" r="2.2" fill="#FFFFFF" />
        <circle cx="24" cy="3.5" r="1.8" fill="#37C5E8" />
      </svg>

      <div className="flex flex-col leading-none">
        <div className="flex items-center gap-1.5">
          <span className={`font-display font-extrabold tracking-[0.14em] ${dimensions.text} ${primaryText}`}>
            NSA
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-nsa-cyan shadow-[0_0_8px_#37C5E8]" />
        </div>
        {showTagline && (
          <span className={`mt-0.5 font-medium tracking-wider uppercase ${dimensions.sub} ${secondaryText}`}>
            Network Security Intelligence
          </span>
        )}
      </div>
    </div>
  );
};
