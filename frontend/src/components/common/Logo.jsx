import React from 'react';

export const Logo = ({ size = 'md', showTagline = false, className = '' }) => {
  const sizeMap = {
    sm: { icon: 'w-6 h-6', text: 'text-base', subtext: 'text-[9px]' },
    md: { icon: 'w-8 h-8', text: 'text-xl', subtext: 'text-[11px]' },
    lg: { icon: 'w-10 h-10', text: 'text-2xl', subtext: 'text-xs' },
  };

  const { icon, text, subtext } = sizeMap[size] || sizeMap.md;

  return (
    <div className={`flex items-center gap-2.5 select-none ${className}`}>
      {/* Handcrafted CareerOne Emblem: Deep Navy & Muted Teal */}
      <div className={`relative flex items-center justify-center shrink-0 ${icon}`}>
        <svg
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          {/* Rounded base badge (10px radius) */}
          <rect
            x="1.5"
            y="1.5"
            width="33"
            height="33"
            rx="9"
            fill="#243447"
          />
          {/* Subtle career ladder / opportunity chevron */}
          <path
            d="M10 22L18 14L26 22"
            stroke="#39796F"
            strokeWidth="2.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Focal destination dot in Terracotta */}
          <circle cx="18" cy="11.5" r="2.2" fill="#D58B70" />
          {/* Central stem */}
          <path
            d="M18 17.5V25"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Brand Typographic Logotype */}
      <div className="flex flex-col justify-center">
        <span className={`font-semibold tracking-tight text-[#243447] leading-tight ${text}`}>
          Career<span className="text-[#39796F] font-bold">One</span>
        </span>
        {showTagline && (
          <span className={`font-medium tracking-normal text-[#737B83] mt-0.5 leading-none ${subtext}`}>
            Student Career & Internship Platform
          </span>
        )}
      </div>
    </div>
  );
};

export default Logo;
