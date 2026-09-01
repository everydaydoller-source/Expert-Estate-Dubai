import React from 'react';

interface LuxuryDubaiEstateLogoProps {
  variant?: 'light' | 'dark' | 'gold' | 'monogram';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showSubtitle?: boolean;
  className?: string;
}

export const PropzillaLogo: React.FC<LuxuryDubaiEstateLogoProps> = ({
  variant = 'light',
  size = 'md',
  showSubtitle = true,
  className = '',
}) => {
  const isDarkCanvas = variant === 'dark';

  const iconSizes = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16',
  };

  const textSizes = {
    sm: 'text-sm font-semibold tracking-[0.14em]',
    md: 'text-base sm:text-lg font-semibold tracking-[0.16em]',
    lg: 'text-xl sm:text-2xl font-bold tracking-[0.18em]',
    xl: 'text-2xl sm:text-3xl font-bold tracking-[0.2em]',
  };

  const subSizes = {
    sm: 'text-[7.5px] tracking-[0.28em]',
    md: 'text-[8.5px] sm:text-[9.5px] tracking-[0.32em]',
    lg: 'text-[11px] tracking-[0.34em]',
    xl: 'text-xs tracking-[0.36em]',
  };

  return (
    <div
      className={`flex items-center gap-2.5 sm:gap-3 group cursor-pointer select-none ${className}`}
      aria-label="Luxury Dubai Estate - Premier Real Estate Portal"
    >
      {/* Luxury Architectural Crest Emblem */}
      <div
        className={`relative ${iconSizes[size]} shrink-0 flex items-center justify-center rounded-xl transition-all duration-500 group-hover:scale-105 group-hover:shadow-lg`}
      >
        {/* Emblem Background Canvas */}
        <div
          className={`absolute inset-0 rounded-xl transition-all duration-500 ${
            isDarkCanvas
              ? 'bg-gradient-to-br from-[#18181B] via-[#202024] to-[#0D0D0E] border border-[#C5A880]/50 group-hover:border-[#D4AF37]'
              : 'bg-gradient-to-br from-[#18181B] via-[#27272A] to-[#121214] border border-[#C5A880]/60 shadow-xs group-hover:border-[#8C6D3F]'
          }`}
        />

        {/* Dynamic Light Sweep Highlight */}
        <div className="absolute inset-0 rounded-xl overflow-hidden pointer-events-none">
          <div className="w-full h-full bg-gradient-to-r from-transparent via-amber-200/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
        </div>

        {/* Custom Regal SVG Crest: Crowned Architectural Monogram with Dubai Skyline Accent */}
        <svg
          viewBox="0 0 44 44"
          className="w-4/5 h-4/5 relative z-10 text-[#C5A880] transition-transform duration-500 group-hover:scale-105"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Outer Geometric Gold Rhombus / Octagon Frame */}
          <rect
            x="22"
            y="2.5"
            width="27.5"
            height="27.5"
            transform="rotate(45 22 2.5)"
            stroke="url(#goldGrad)"
            strokeWidth="1.2"
            strokeOpacity="0.85"
          />

          {/* Inner Architectural Skyline Lines */}
          <path
            d="M22 6L33 16.5V36H11V16.5L22 6Z"
            stroke="url(#goldGradLight)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />

          {/* Central Burj / Pinnacle Spire */}
          <path
            d="M22 6V36"
            stroke="url(#goldGrad)"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M17 19V36M27 19V36"
            stroke="#C5A880"
            strokeWidth="1"
            strokeLinecap="round"
            strokeOpacity="0.75"
          />

          {/* Regal Crest Star at Top Apex */}
          <polygon
            points="22,9 23.2,12.2 26.5,12.2 23.8,14.2 24.8,17.5 22,15.5 19.2,17.5 20.2,14.2 17.5,12.2 20.8,12.2"
            fill="#D4AF37"
          />

          {/* Golden Horizontal Foundation Tier */}
          <path
            d="M13 28H31"
            stroke="url(#goldGrad)"
            strokeWidth="1.2"
            strokeLinecap="round"
          />

          {/* Gradients */}
          <defs>
            <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FAF0CA" />
              <stop offset="40%" stopColor="#D4AF37" />
              <stop offset="100%" stopColor="#8C6D3F" />
            </linearGradient>
            <linearGradient id="goldGradLight" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8C6D3F" />
              <stop offset="50%" stopColor="#D4AF37" />
              <stop offset="100%" stopColor="#FFF2B2" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Luxury Typography Wordmark */}
      <div className="flex flex-col">
        <div className="flex items-baseline">
          <span
            className={`font-['Italiana',serif] ${textSizes[size]} transition-colors duration-300 ${
              isDarkCanvas ? 'text-white' : 'text-[#18181B] group-hover:text-[#8C6D3F]'
            }`}
          >
            LUXURY DUBAI
          </span>
        </div>

        {showSubtitle && (
          <div className="flex items-center gap-1.5 mt-[-1px]">
            <span
              className={`font-['Cinzel',serif] ${subSizes[size]} font-bold uppercase transition-colors duration-300 ${
                isDarkCanvas ? 'text-[#C5A880]' : 'text-[#8C6D3F]'
              }`}
            >
              ESTATE
            </span>
            <span className="w-1 h-1 rounded-full bg-[#C5A880]/70 inline-block" />
            <span
              className={`font-['Montserrat',sans-serif] ${subSizes[size]} font-medium uppercase tracking-[0.24em] transition-colors duration-300 ${
                isDarkCanvas ? 'text-[#A1A1AA]' : 'text-[#71717A]'
              }`}
            >
              REAL ESTATE & ADVISORY
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

// Export alias for semantic clarity
export const LuxuryDubaiEstateLogo = PropzillaLogo;
