// Brutalist Neo-Mechanical Button Component.

import React from 'react';

/**
 * Props for the BrutalistButton component extending standard HTML button attributes.
 */
export interface BrutalistButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style variant: primary (black/white), secondary (paper), civic (blue), danger (red), or ghost */
  variant?: 'primary' | 'secondary' | 'outline' | 'civic' | 'danger' | 'ghost';
  /** Size variant: small, medium, or large */
  size?: 'sm' | 'md' | 'lg';
  /** Optional icon rendered to the left of the button label */
  iconLeft?: React.ReactNode;
  /** Optional icon rendered to the right of the button label */
  iconRight?: React.ReactNode;
  /** Alias for iconRight */
  icon?: React.ReactNode;
  /** When true, stretches button to occupy 100% of parent container width */
  fullWidth?: boolean;
  /** Displays spinning activity indicator and prevents duplicate clicks */
  isLoading?: boolean;
}

/**
 * Mechanical civic action button with hard borders, active press translations,
 * and high-contrast typography.
 */
export const BrutalistButton: React.FC<BrutalistButtonProps> = ({
  children,
  className = '',
  variant = 'primary',
  size = 'md',
  iconLeft,
  iconRight,
  icon,
  fullWidth = false,
  isLoading = false,
  disabled,
  ...props
}) => {

  const baseStyles = "relative inline-flex items-center justify-center font-display font-bold uppercase tracking-wider text-center select-none transition-all disabled:opacity-50 disabled:pointer-events-none disabled:shadow-none";

  const sizeStyles = {
    sm: "text-xs px-3 py-1.5 gap-1.5 border-[1.5px]",
    md: "text-xs md:text-sm px-5 py-2.5 gap-2 border-2",
    lg: "text-sm md:text-base px-7 py-3.5 gap-2.5 border-2",
  };

  const resolvedVariant = variant === 'outline' ? 'secondary' : variant;

  const variantStyles = {
    primary: "bg-ink text-paper border-ink btn-mechanical hover:bg-zinc-900",
    civic: "bg-civic-blue text-white border-civic-blue btn-mechanical-blue hover:bg-blue-700",
    secondary: "bg-paper text-ink border-ink btn-mechanical hover:bg-canvas",
    danger: "bg-civic-red text-white border-civic-red btn-mechanical hover:bg-red-700",
    ghost: "bg-transparent text-ink border-transparent hover:border-ink hover:bg-paper/80 active:translate-y-0.5",
  };

  const widthClass = fullWidth ? "w-full" : "";
  const rightIcon = iconRight || icon;

  return (
    <button
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[resolvedVariant]} ${widthClass} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <span className="inline-block w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-1" />
      ) : (
        iconLeft && <span className="inline-flex shrink-0 items-center">{iconLeft}</span>
      )}
      <span>{children}</span>
      {!isLoading && rightIcon && (
        <span className="inline-flex shrink-0 items-center">{rightIcon}</span>
      )}
    </button>
  );
};
