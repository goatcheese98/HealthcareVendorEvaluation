import type { ReactNode } from 'react';

export function SectionHeading({
  eyebrow,
  title,
  description,
  right,
}: {
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  right?: ReactNode;
}) {
  return (
    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6">
      <div className="max-w-2xl">
        {eyebrow && <div className="label-caps mb-2">{eyebrow}</div>}
        <h2 className="font-serif text-3xl md:text-4xl leading-[1.1] text-ink tracking-tight">
          {title}
        </h2>
        {description && (
          <p className="mt-3 text-ink-muted text-[15px] leading-relaxed">{description}</p>
        )}
      </div>
      {right && <div className="shrink-0">{right}</div>}
    </div>
  );
}
