import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  showSubtitle = false,
  className = '',
}) => {
  const emblemSizes = {
    sm: 22,
    md: 28,
    lg: 46,
  };
  const wordmarkSizes = {
    sm: '1.15rem',
    md: '1.38rem',
    lg: '2.5rem',
  };

  return (
    <div
      className={`velora-logo ${className}`}
      style={{
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: size === 'lg' ? '0.65rem' : '0.25rem',
        userSelect: 'none',
      }}
    >
      {/* Custom Botanical Cocoa-Inspired Emblem */}
      <svg
        width={emblemSizes[size]}
        height={emblemSizes[size]}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="veloraGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E4C99A" />
            <stop offset="50%" stopColor="#C9A46A" />
            <stop offset="100%" stopColor="#9B7742" />
          </linearGradient>
        </defs>
        {/* Central Cocoa Pod Silhouette */}
        <path
          d="M32 6C24 16 20 26 20 36C20 46 25 54 32 58C39 54 44 46 44 36C44 26 40 16 32 6Z"
          stroke="url(#veloraGold)"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        {/* Inner Cocoa Ribbing */}
        <path
          d="M32 10V54"
          stroke="url(#veloraGold)"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        {/* Left Botanical Leaf */}
        <path
          d="M20 35C13 33 8 28 7 20C14 20 19 25 21 32"
          stroke="url(#veloraGold)"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Right Botanical Leaf */}
        <path
          d="M44 35C51 33 56 28 57 20C50 20 45 25 43 32"
          stroke="url(#veloraGold)"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Delicate Crown Star */}
        <circle cx="32" cy="31" r="2.2" fill="url(#veloraGold)" />
      </svg>

      <span
        style={{
          fontFamily: 'var(--font-serif)',
          fontSize: wordmarkSizes[size],
          fontWeight: 400,
          letterSpacing: size === 'lg' ? '0.38em' : '0.3em',
          paddingLeft: size === 'lg' ? '0.38em' : '0.3em',
          color: 'var(--warm-ivory)',
          lineHeight: 1,
          textTransform: 'uppercase',
        }}
      >
        VELORA
      </span>

      {showSubtitle && (
        <span
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: size === 'lg' ? '0.68rem' : '0.52rem',
            letterSpacing: '0.42em',
            paddingLeft: '0.42em',
            color: 'var(--gold-champagne)',
            textTransform: 'uppercase',
            opacity: 0.9,
          }}
        >
          MAISON DE CHOCOLAT
        </span>
      )}
    </div>
  );
};
