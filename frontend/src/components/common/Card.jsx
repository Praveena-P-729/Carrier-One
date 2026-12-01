import React from 'react';

/**
 * Handcrafted CareerOne Card Component
 *
 * Implements strict design system requirements:
 * - White background #FFFFFF
 * - Border radius: 12px (rounded-[12px])
 * - Border: 1px solid #E7E5DF
 * - Padding: 20px (p-5)
 * - Subtle shadow: only where necessary
 * - Content-based height
 */
export function Card({
  children,
  interactive = false,
  className = '',
  padding = 'p-5',
  ...props
}) {
  return (
    <div
      className={`bg-white border border-[#E7E5DF] rounded-[12px] ${padding} shadow-[0_1px_3px_0_rgba(36,52,71,0.02)] transition-all duration-150 ${
        interactive ? 'hover:border-[#39796F] hover:shadow-[0_4px_12px_rgba(36,52,71,0.04)] cursor-pointer' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export default Card;
