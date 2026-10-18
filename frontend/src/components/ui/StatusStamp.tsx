// Civic Status Stamp Component.

import React from 'react';

/** Supported civic status variant types */
export type StatusType = 'verified' | 'live' | 'closed' | 'pending' | 'danger' | 'neutral' | 'mono' | 'active' | 'draft';

/**
 * Props for the StatusStamp component.
 */
export interface StatusStampProps {
  /** Variant of the status stamp (determines color, border, and default label) */
  status: StatusType;
  /** Custom label override (defaults to canonical status label) */
  label?: string;
  /** Size variant: small or medium */
  size?: 'sm' | 'md';
  /** Whether to render a pulsating or solid status dot indicator */
  showDot?: boolean;
  /** Optional additional CSS classes */
  className?: string;
}

const statusConfig: Record<StatusType, { bg: string; text: string; border: string; defaultLabel: string; dotColor: string }> = {
  verified: {
    bg: 'bg-emerald-50',
    text: 'text-emerald-950',
    border: 'border-emerald-800',
    defaultLabel: 'VERIFIED',
    dotColor: 'bg-emerald-600',
  },
  active: {
    bg: 'bg-emerald-50',
    text: 'text-emerald-950',
    border: 'border-emerald-800',
    defaultLabel: 'ACTIVE',
    dotColor: 'bg-emerald-600',
  },
  live: {
    bg: 'bg-blue-50',
    text: 'text-blue-950',
    border: 'border-civic-blue',
    defaultLabel: 'POLLS OPEN',
    dotColor: 'bg-civic-blue animate-pulse',
  },
  closed: {
    bg: 'bg-zinc-100',
    text: 'text-zinc-800',
    border: 'border-zinc-700',
    defaultLabel: 'CONCLUDED',
    dotColor: 'bg-zinc-500',
  },
  pending: {
    bg: 'bg-amber-50',
    text: 'text-amber-950',
    border: 'border-amber-700',
    defaultLabel: 'PENDING AUDIT',
    dotColor: 'bg-amber-600',
  },
  draft: {
    bg: 'bg-canvas',
    text: 'text-ink-secondary',
    border: 'border-wire-hairline',
    defaultLabel: 'DRAFT',
    dotColor: 'bg-ink-muted',
  },
  danger: {
    bg: 'bg-red-50',
    text: 'text-red-950',
    border: 'border-civic-red',
    defaultLabel: 'FLAGGED',
    dotColor: 'bg-civic-red',
  },
  neutral: {
    bg: 'bg-canvas',
    text: 'text-ink',
    border: 'border-ink',
    defaultLabel: 'OFFICIAL',
    dotColor: 'bg-ink',
  },
  mono: {
    bg: 'bg-paper',
    text: 'text-ink',
    border: 'border-wire/40',
    defaultLabel: 'LEDGER',
    dotColor: 'bg-ink-secondary',
  },
};

export const StatusStamp: React.FC<StatusStampProps> = ({
  status,
  label,
  size = 'md',
  showDot = true,
  className = '',
}) => {
  const config = statusConfig[status] || statusConfig.neutral;
  const displayLabel = label || config.defaultLabel;

  const sizeClasses = {
    sm: 'text-[10px] px-2 py-0.5 gap-1.5 border',
    md: 'text-xs px-2.5 py-1 gap-2 border-[1.5px]',
  };

  return (
    <span
      className={`inline-flex items-center font-mono font-bold uppercase tracking-wider select-none ${config.bg} ${config.text} ${config.border} ${sizeClasses[size]} ${className}`}
    >
      {showDot && (
        <span className={`w-1.5 h-1.5 rounded-none shrink-0 ${config.dotColor}`} />
      )}
      <span>[{displayLabel}]</span>
    </span>
  );
};
