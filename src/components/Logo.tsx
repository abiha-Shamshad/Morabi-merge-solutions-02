import React from 'react';

interface LogoProps {
  className?: string;
  size?: number;
  hideText?: boolean;
}

const Logo: React.FC<LogoProps> = ({ className = "", size = 44, hideText = false }) => {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="relative group" style={{ width: size, height: size }}>
        <svg
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-lg transition-transform duration-300 group-hover:scale-110"
        >
          <defs>
            <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#5BA4CF" />
              <stop offset="100%" stopColor="#E8789A" />
            </linearGradient>
          </defs>

          {/* Brackets */}
          <path
            d="M30 35L15 50L30 65"
            stroke="url(#logoGradient)"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M70 35L85 50L70 65"
            stroke="url(#logoGradient)"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Brain Content (Simplified Lines) */}
          <rect x="42" y="38" width="18" height="4" rx="2" fill="url(#logoGradient)" />
          <rect x="38" y="46" width="26" height="4" rx="2" fill="url(#logoGradient)" />
          <rect x="40" y="54" width="22" height="4" rx="2" fill="url(#logoGradient)" />
          <circle cx="53" cy="64" r="3" fill="url(#logoGradient)" />
        </svg>
        <div className="absolute -inset-1 bg-gradient-to-br from-[#A8D8EA] to-[#FFB6C1] rounded-xl opacity-0 group-hover:opacity-30 blur-sm transition-opacity duration-300" />
      </div>

      {!hideText && (
        <div className="flex flex-col">
          <span className="font-bold text-gray-800 dark:text-white leading-tight tracking-tight uppercase" style={{ fontSize: size * 0.35 }}>
            Morabi Merge
          </span>
          <span className="text-gray-400 dark:text-slate-300 font-medium tracking-[0.2em] uppercase" style={{ fontSize: size * 0.2 }}>
            Solutions
          </span>
        </div>
      )}
    </div>
  );
};

export default Logo;
