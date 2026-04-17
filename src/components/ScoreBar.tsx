export function ScoreBar({ value, max = 10 }: { value: number; max?: number }) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  return (
    <div className="w-full h-1.5 bg-rule/60 rounded-full overflow-hidden">
      <div
        className="h-full bg-accent rounded-full transition-[width] duration-300 ease-out"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

export function ScoreBarLabeled({
  value,
  label,
  rightHint,
}: {
  value: number;
  label: string;
  rightHint?: string;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <div className="text-[13px] text-ink-soft">{label}</div>
        <div className="text-[12px] text-ink-muted tabular-nums">
          {value.toFixed(1)}
          {rightHint && <span className="ml-2 text-ink-faint">{rightHint}</span>}
        </div>
      </div>
      <div className="mt-1.5">
        <ScoreBar value={value} />
      </div>
    </div>
  );
}
