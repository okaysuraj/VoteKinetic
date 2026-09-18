import React from 'react';
import { cn } from './GlassCard';

export const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = ({ className, ...props }) => {
  return (
    <input
      className={cn(
        "w-full bg-canvas border-2 border-ink px-4 py-2.5 text-ink placeholder:text-ink-muted font-sans text-sm focus:outline-none focus:ring-1 focus:ring-ink transition-all",
        className
      )}
      {...props}
    />
  );
};
