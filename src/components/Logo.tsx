import React from 'react';

interface LogoProps {
  size?: number;
  className?: string;
  variant?: 'light' | 'dark' | 'amber';
}

export const Logo: React.FC<LogoProps> = ({
  size = 36,
  className = '',
  variant = 'amber',
}) => {
  // Color configuration
  const primaryColor = '#006A4E'; // Rich Emerald Green
  const secondaryColor = '#FF9933'; // Vibrant Amber/Saffron

  return (
    <div 
      className={`relative flex items-center justify-center shrink-0 select-none ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-sm transition-transform duration-300 hover:scale-105"
      >
        {/* Background Shield/Circle Base */}
        <path
          d="M60 4C29.072 4 4 29.072 4 60C4 90.928 29.072 116 60 116C90.928 116 116 90.928 116 60C116 29.072 90.928 4 60 4Z"
          fill={variant === 'amber' ? secondaryColor : variant === 'light' ? '#FFFFFF' : primaryColor}
          className="transition-colors duration-300"
        />

        {/* Inner white circular border for emblem look */}
        <circle
          cx="60"
          cy="60"
          r="50"
          stroke={variant === 'amber' ? '#FFFFFF' : variant === 'light' ? primaryColor : secondaryColor}
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="160 30"
          transform="rotate(-45 60 60)"
        />

        {/* State Arch Silhouette / Pillars Decoration (Amaravati-Inspired Arc) */}
        <path
          d="M32 75C32 50 44.5 34 60 34C75.5 34 88 50 88 75"
          stroke={variant === 'light' ? primaryColor : '#FFFFFF'}
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.85"
        />

        {/* Supporting Hands / Leaf of Agriculture (Mitra Symbolism) */}
        {/* Left Green Leaf */}
        <path
          d="M60 70C50 70 42 60 42 50C48 50 56 56 60 70Z"
          fill={variant === 'light' ? primaryColor : '#10B981'}
        />
        {/* Right Saffron Rice Grain / Crop */}
        <path
          d="M60 70C70 70 78 60 78 50C72 50 64 56 60 70Z"
          fill={variant === 'light' ? secondaryColor : '#FBBF24'}
        />

        {/* Centered Rupee Coin symbol (The Benefit focus) */}
        <circle
          cx="60"
          cy="48"
          r="12"
          fill={variant === 'light' ? primaryColor : '#FFFFFF'}
          className="shadow-xs"
        />
        {/* Custom Hand-Drawn Elegant Rupee Symbol (₹) */}
        <path
          d="M55 43H65M55 46.5H65M59 43C62.5 43 63.5 48.5 59 48.5H55.5M58.5 48.5L64 54"
          stroke={variant === 'light' ? '#FFFFFF' : primaryColor}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Saffron Sparkle/Star decoration on the side */}
        <path
          d="M92 40L94 45L99 47L94 49L92 54L90 49L85 47L90 45L92 40Z"
          fill="#FF9933"
          stroke="#FFFFFF"
          strokeWidth="0.8"
        />
        
        {/* Connecting hands/bridge arch at bottom */}
        <path
          d="M40 82C50 88 70 88 80 82"
          stroke={variant === 'light' ? primaryColor : '#FFFFFF'}
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};
