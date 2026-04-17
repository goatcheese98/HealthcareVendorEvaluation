import type { ReactNode } from 'react';

export function StatCard({
  label,
  value,
  sub,
  accent,
}: {
  label: string;
  value: ReactNode;
  sub?: ReactNode;
  accent?: boolean;
}) {
  return (
    <div
      className={[
        'bg-white border rounded-lg p-5 shadow-card',
        accent ? 'border-accent/30' : 'border-rule',
      ].join(' ')}
    >
      <div className="label-caps">{label}</div>
      <div className="mt-3 font-serif text-[32px] leading-none text-ink">
        {value}
      </div>
      {sub && <div className="mt-2 text-[13px] text-ink-muted leading-snug">{sub}</div>}
    </div>
  );
}
