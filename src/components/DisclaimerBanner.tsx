export function DisclaimerBanner({ variant = 'default' }: { variant?: 'default' | 'compact' }) {
  if (variant === 'compact') {
    return (
      <div className="text-[11px] uppercase tracking-wider2 text-flag-amber border border-flag-amber/30 bg-flag-amber/5 px-2.5 py-1 inline-flex items-center gap-1.5 rounded-full">
        <span className="w-1.5 h-1.5 rounded-full bg-flag-amber" />
        Mock / Illustrative Data
      </div>
    );
  }

  return (
    <div className="border border-flag-amber/30 bg-flag-amber/5 rounded-md px-4 py-3 text-ink-soft">
      <div className="flex items-start gap-3">
        <div className="mt-0.5 text-flag-amber text-[11px] uppercase tracking-wider2 font-semibold shrink-0">
          Notice
        </div>
        <div className="text-sm leading-relaxed">
          This workbench uses <strong>mock data only</strong>. Vendors, scores, and
          evaluations are fictional or illustrative. It is not legal advice, not a
          compliance certification, and not a procurement decision tool — it is a
          conceptual sandbox for thinking through AI vendor selection.
        </div>
      </div>
    </div>
  );
}
