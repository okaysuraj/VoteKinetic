import React from 'react';

export interface BrutalistInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
  error?: string;
  badge?: string;
  iconRight?: React.ReactNode;
}

export const BrutalistInput = React.forwardRef<HTMLInputElement, BrutalistInputProps>(({
  label,
  helperText,
  error,
  badge,
  className = '',
  id,
  required,
  iconRight,
  ...props
}, ref) => {
  const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

  return (
    <div className="w-full flex flex-col gap-1.5 text-left">
      {(label || badge) && (
        <div className="flex items-center justify-between">
          {label && (
            <label
              htmlFor={inputId}
              className="font-mono text-[11px] md:text-xs uppercase tracking-wider text-ink font-bold flex items-center gap-1"
            >
              <span>{label}</span>
              {required && <span className="text-civic-red font-bold">*</span>}
            </label>
          )}
          {badge && (
            <span className="font-mono text-[10px] uppercase tracking-wider px-1.5 py-0.5 bg-canvas border border-wire/30 text-ink-muted">
              {badge}
            </span>
          )}
        </div>
      )}

      <div className="relative flex items-center">
        <input
          id={inputId}
          ref={ref}
          required={required}
          className={`w-full h-11 md:h-12 px-3.5 md:px-4 bg-paper text-ink font-sans text-sm md:text-base border-2 transition-all placeholder:text-ink-muted/60 focus:outline-none focus:border-civic-blue ${
            error
              ? 'border-civic-red bg-red-50/20'
              : 'border-ink hover:border-zinc-800'
          } ${iconRight ? 'pr-11' : ''} ${className}`}
          {...props}
        />
        {iconRight && (
          <div className="absolute right-3.5 flex items-center pointer-events-none text-ink-secondary">
            {iconRight}
          </div>
        )}
      </div>

      {error ? (
        <p className="font-mono text-xs text-civic-red flex items-center gap-1 font-medium">
          <span className="font-bold">!</span> {error}
        </p>
      ) : helperText ? (
        <p className="font-mono text-[11px] text-ink-muted">
          {helperText}
        </p>
      ) : null}
    </div>
  );
});

BrutalistInput.displayName = 'BrutalistInput';
