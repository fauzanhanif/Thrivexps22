import React, { useState } from 'react';

interface ThriveLogoProps {
  variant?: 'full' | 'horizontal' | 'mark' | 'compact';
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showTagline?: boolean;
}

export const ThriveLogo: React.FC<ThriveLogoProps> = ({
  variant = 'horizontal',
  className = '',
  size = 'md',
  showTagline = false,
}) => {
  const [imgError, setImgError] = useState(false);

  const baseUrl = import.meta.env.BASE_URL || './';
  const prefix = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const markSrc = `${prefix}thrive-mark.png`;
  const logoSrc = `${prefix}thrive-logo.png`;

  const FallbackMarkSvg = ({ s = 44 }: { s?: number }) => (
    <svg
      width={s}
      height={s}
      viewBox="0 0 160 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="fallbackGoldGrad" x1="20" y1="140" x2="150" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E0A500" />
          <stop offset="50%" stopColor="#F5B700" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>
      <path d="M24 16 L88 16 L88 42 L64 42 L64 74 C58 92 50 114 44 136 L72 136 L68 148 L40 134 C44 110 52 86 58 64 L36 64 L24 40 L44 40 Z" fill="#111315" />
      <path d="M62 60 L78 60 L62 136 L48 132 C52 110 58 84 62 60 Z" fill="#111315" />
      <path d="M38 134 C42 98 62 62 94 36 C114 20 138 12 152 10 C136 24 116 44 98 76 C82 104 74 130 72 144 C66 142 46 138 38 134 Z" fill="url(#fallbackGoldGrad)" />
      <path d="M92 48 L114 136 L130 46 L94 46 Z" fill="url(#fallbackGoldGrad)" />
    </svg>
  );

  if (variant === 'mark') {
    const dim = size === 'sm' ? 32 : size === 'lg' ? 60 : size === 'xl' ? 96 : 44;
    return (
      <div className={`inline-flex items-center justify-center ${className}`}>
        {!imgError ? (
          <img
            src={markSrc}
            alt="Thrive Experience Mark"
            style={{ height: dim, width: 'auto' }}
            className="object-contain"
            onError={() => setImgError(true)}
          />
        ) : (
          <FallbackMarkSvg s={dim} />
        )}
      </div>
    );
  }

  if (variant === 'horizontal') {
    const markHeight = size === 'sm' ? 32 : size === 'lg' ? 40 : 36;
    return (
      <div className={`flex items-center gap-3 select-none whitespace-nowrap shrink-0 ${className}`}>
        {!imgError ? (
          <img
            src={markSrc}
            alt="Thrive Experience"
            style={{ height: markHeight, width: 'auto' }}
            className="object-contain shrink-0 transition-transform duration-150 group-hover:scale-[1.03]"
            onError={() => setImgError(true)}
          />
        ) : (
          <FallbackMarkSvg s={markHeight} />
        )}

        <div className="flex flex-col justify-center">
          <div className="flex items-baseline gap-1.5">
            <span className="font-display font-bold text-[#111315] tracking-tight text-lg sm:text-xl leading-none">
              THRIVE
            </span>
            <span className="text-[10px] uppercase tracking-[0.22em] font-semibold text-[#945600] leading-none">
              EXPERIENCE
            </span>
          </div>

          {showTagline && (
            <div className="flex items-center gap-1.5 mt-1 text-[10px] uppercase tracking-[0.16em] font-medium text-[#5C626D]">
              <span>Create</span>
              <span aria-hidden="true" className="text-[#945600]">·</span>
              <span>Connect</span>
              <span aria-hidden="true" className="text-[#945600]">·</span>
              <span>Grow</span>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      <div className={`flex items-center gap-2 whitespace-nowrap shrink-0 ${className}`}>
        {!imgError ? (
          <img
            src={markSrc}
            alt="Thrive Experience"
            className="h-7 w-auto object-contain"
            onError={() => setImgError(true)}
          />
        ) : (
          <FallbackMarkSvg s={28} />
        )}
        <span className="font-display font-bold text-[#111315] text-sm tracking-tight leading-none">
          THRIVE EXPERIENCE
        </span>
      </div>
    );
  }

  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      <img
        src={logoSrc}
        alt="THRIVE EXPERIENCE — Event, Gathering, Team Building, Adventure"
        className="w-full h-auto max-w-[300px] sm:max-w-[340px] object-contain select-none"
      />
    </div>
  );
};
