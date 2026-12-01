import React from 'react';

/**
 * Handcrafted CareerOne Button Component
 *
 * Implements strict design system requirements:
 * - primary: Deep Navy #243447, white text, 8px radius, ~42px height, 20px padding, font-semibold
 * - secondary: White bg, thin #E7E5DF border, dark charcoal #252B32 text, 8px radius, ~42px height
 * - outline: Transparent bg, navy #243447 border, navy text, 8px radius
 * - text: No bg, no borders, muted teal #39796F
 * - icon: Circular only for actions such as notifications, bookmarks, profile controls
 */
export function Button({
  children,
  variant = 'primary', // 'primary' | 'secondary' | 'outline' | 'text' | 'icon' | 'teal'
  size = 'md',        // 'sm' (36px) | 'md' (42px) | 'lg' (46px)
  type = 'button',
  disabled = false,
  loading = false,
  icon: Icon,
  iconPosition = 'left',
  className = '',
  onClick,
  ...props
}) {
  const baseClasses = 'inline-flex items-center justify-center font-semibold transition-all duration-150 cursor-pointer select-none focus:outline-none whitespace-nowrap active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100';

  const sizeClasses = {
    sm: 'h-[36px] min-h-[36px] px-3.5 text-xs rounded-[8px] gap-1.5',
    md: 'h-[42px] min-h-[42px] px-5 text-sm rounded-[8px] gap-2',
    lg: 'h-[46px] min-h-[46px] px-6 text-sm rounded-[8px] gap-2.5',
  };

  const variantClasses = {
    primary: 'bg-[#243447] text-white hover:bg-[#1D2A3A] border border-transparent focus-visible:ring-2 focus-visible:ring-[#39796F]/40 shadow-[0_1px_2px_rgba(36,52,71,0.02)]',
    secondary: 'bg-white text-[#252B32] hover:bg-[#F7F6F2] hover:border-[#D0CFC9] border border-[#E7E5DF] focus-visible:ring-2 focus-visible:ring-[#39796F]/40 shadow-[0_1px_2px_rgba(36,52,71,0.02)]',
    outline: 'bg-transparent text-[#243447] hover:bg-[#243447]/5 border border-[#243447] focus-visible:ring-2 focus-visible:ring-[#243447]/30',
    teal: 'bg-[#39796F] text-white hover:bg-[#2F645C] border border-transparent focus-visible:ring-2 focus-visible:ring-[#39796F]/40 shadow-[0_1px_2px_rgba(57,121,111,0.04)]',
    text: 'bg-transparent border-none text-[#39796F] hover:text-[#2D6159] hover:underline p-0 h-auto min-h-0 focus-visible:underline shadow-none font-semibold',
    icon: 'w-9 h-9 min-h-[36px] min-w-[36px] p-0 rounded-full bg-transparent text-[#737B83] hover:text-[#252B32] hover:bg-[#F7F6F2] border border-transparent hover:border-[#E7E5DF] focus-visible:ring-2 focus-visible:ring-[#39796F]/40',
  };

  const appliedSize = (variant === 'text' || variant === 'icon') ? '' : sizeClasses[size] || sizeClasses.md;
  const appliedVariant = variantClasses[variant] || variantClasses.primary;

  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={`${baseClasses} ${appliedSize} ${appliedVariant} ${className}`}
      {...props}
    >
      {loading ? (
        <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin shrink-0" />
      ) : Icon && iconPosition === 'left' ? (
        <Icon className="w-4 h-4 shrink-0" />
      ) : null}

      {children && <span>{children}</span>}

      {!loading && Icon && iconPosition === 'right' ? (
        <Icon className="w-4 h-4 shrink-0" />
      ) : null}
    </button>
  );
}

export default Button;
