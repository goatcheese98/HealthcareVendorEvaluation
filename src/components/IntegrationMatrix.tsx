import type { Vendor } from '../types';

const PLATFORMS: {
  key: 'googleWorkspace' | 'microsoft365' | 'patientManagement';
  label: string;
  sub: string;
}[] = [
  { key: 'googleWorkspace', label: 'Google Workspace', sub: 'Gmail · Drive · Calendar' },
  { key: 'microsoft365', label: 'Microsoft 365', sub: 'Outlook · SharePoint · Teams' },
  { key: 'patientManagement', label: 'Patient management', sub: 'Clinic system of record' },
];

function toneForScore(v: number): string {
  if (v >= 8) return 'bg-flag-green';
  if (v >= 5) return 'bg-accent';
  if (v >= 3) return 'bg-flag-amber';
  return 'bg-flag-red';
}

function labelForScore(v: number): string {
  if (v >= 8) return 'Strong';
  if (v >= 5) return 'Moderate';
  if (v >= 3) return 'Limited';
  return 'Weak';
}

export function IntegrationMatrix({
  vendors,
  onSelect,
}: {
  vendors: Vendor[];
  onSelect?: (v: Vendor) => void;
}) {
  return (
    <div className="bg-white border border-rule rounded-xl shadow-card overflow-hidden">
      <div className="overflow-x-auto scroll-thin">
        <table className="w-full text-[14px]">
          <thead>
            <tr className="border-b border-rule bg-paper/40">
              <th className="pl-4 pr-2 py-3 text-left label-caps font-medium">Vendor</th>
              {PLATFORMS.map((p) => (
                <th key={p.key} className="px-3 py-3 text-left label-caps font-medium">
                  <div className="text-[11px] text-ink-faint">{p.label}</div>
                  <div className="text-[10px] text-ink-faint/70 normal-case tracking-normal mt-0.5 font-normal">
                    {p.sub}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {vendors.map((v) => {
              const clickable = !!onSelect;
              return (
                <tr
                  key={v.id}
                  onClick={clickable ? () => onSelect!(v) : undefined}
                  tabIndex={clickable ? 0 : undefined}
                  onKeyDown={
                    clickable
                      ? (e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            onSelect!(v);
                          }
                        }
                      : undefined
                  }
                  aria-label={clickable ? `Open ${v.name} vendor profile` : undefined}
                  className={[
                    'border-b border-rule/70 transition-colors outline-none',
                    clickable
                      ? 'cursor-pointer hover:bg-accent-wash focus-visible:bg-accent-wash border-l-2 border-l-transparent hover:border-l-accent focus-visible:border-l-accent'
                      : '',
                  ].join(' ')}
                >
                  <td className="pl-4 pr-2 py-3.5">
                    <div className="font-medium text-ink">{v.name}</div>
                    <div className="text-[12px] text-ink-muted">{v.category}</div>
                  </td>
                  {PLATFORMS.map((p) => {
                    const score = v.integrationFit[p.key];
                    const pct = (score / 10) * 100;
                    return (
                      <td key={p.key} className="px-3 py-3.5 align-middle min-w-[180px]">
                        <div className="flex items-center gap-3">
                          <div className="flex-1 h-1.5 bg-rule/60 rounded-full overflow-hidden">
                            <div
                              className={`h-full ${toneForScore(score)} rounded-full`}
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                          <div className="text-right shrink-0">
                            <div className="font-mono tabular-nums text-[12.5px] text-ink leading-none">
                              {score.toFixed(1)}
                            </div>
                            <div className="text-[10px] text-ink-faint uppercase tracking-wider2 mt-0.5">
                              {labelForScore(score)}
                            </div>
                          </div>
                        </div>
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="px-4 py-2.5 border-t border-rule bg-paper/40 flex items-center gap-4 text-[11px] text-ink-muted flex-wrap">
        <span className="label-caps">Legend</span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-flag-green" /> Strong · 8–10
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-accent" /> Moderate · 5–7
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-flag-amber" /> Limited · 3–4
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-flag-red" /> Weak · 0–2
        </span>
      </div>
    </div>
  );
}
