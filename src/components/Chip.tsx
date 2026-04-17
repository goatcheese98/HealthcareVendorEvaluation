import type { ReactNode } from 'react';

export function Chip({
  children,
  tone = 'neutral',
}: {
  children: ReactNode;
  tone?: 'neutral' | 'accent' | 'amber' | 'red' | 'green';
}) {
  const map: Record<string, string> = {
    neutral: 'bg-rule/40 text-ink-soft border-rule',
    accent: 'bg-accent-wash text-accent-soft border-accent/20',
    amber: 'bg-flag-amber/10 text-flag-amber border-flag-amber/30',
    red: 'bg-flag-red/10 text-flag-red border-flag-red/30',
    green: 'bg-flag-green/10 text-flag-green border-flag-green/30',
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider2 px-2 py-0.5 border rounded-full font-medium ${map[tone]}`}
    >
      {children}
    </span>
  );
}
