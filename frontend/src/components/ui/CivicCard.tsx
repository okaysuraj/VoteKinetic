// Civic Card Container Component.

import React from 'react';

/**
 * Props for the CivicCard container component.
 */
export interface CivicCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Small monospace prefix tag displayed in header (e.g. '[SEC-01]') */
  headerPrefix?: string;
  /** Primary card header title string or ReactNode */
  title?: React.ReactNode;
  /** Right-aligned header accessory (e.g. StatusStamp, badge, or action button) */
  headerRight?: React.ReactNode;
  /** Hard shadow variant: none, sm, default, md, lg */
  shadow?: 'none' | 'sm' | 'default' | 'md' | 'lg';
  /** If true, adds hover elevation shifts and active press translations */
  isInteractive?: boolean;
}

/**
 * Editorial card container with optional header bar, institutional typography,
 * and high-contrast brutalist border treatment.
 */
export const CivicCard: React.FC<CivicCardProps> = ({
  children,
  headerPrefix,
  title,
  headerRight,
  shadow = 'default',
  isInteractive = false,
  className = '',
  ...props
}) => {

  const shadowClasses = {
    none: '',
    sm: 'shadow-brutal-sm',
    default: 'shadow-brutal',
    md: 'shadow-brutal',
    lg: 'shadow-brutal-lg',
  };

  const interactiveClasses = isInteractive
    ? 'cursor-pointer transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal-lg active:translate-x-0.5 active:translate-y-0.5 active:shadow-brutal-sm'
    : '';

  const hasHeader = headerPrefix || title || headerRight;

  return (
    <div
      className={`bg-paper border-2 border-ink text-ink flex flex-col ${shadowClasses[shadow]} ${interactiveClasses} ${className}`}
      {...props}
    >
      {hasHeader && (
        <div className="border-b-2 border-ink bg-canvas px-4 py-2.5 flex items-center justify-between gap-3 select-none">
          <div className="flex items-center gap-2 truncate">
            {headerPrefix && (
              <span className="font-mono text-[10px] uppercase tracking-widest text-ink-muted shrink-0">
                {headerPrefix}
              </span>
            )}
            {title && (
              <span className="font-display font-bold text-xs md:text-sm uppercase tracking-wider text-ink truncate">
                {title}
              </span>
            )}
          </div>
          {headerRight && (
            <div className="shrink-0 flex items-center gap-2">
              {headerRight}
            </div>
          )}
        </div>
      )}
      <div className="p-4 md:p-6 flex-grow flex flex-col">
        {children}
      </div>
    </div>
  );
};
