import { useMemo, useState } from 'react';
import { VENDORS } from '../data/vendors';
import type { Vendor } from '../types';
import { rankVendors, formatScore } from '../scoring';
import { useWorkbench } from '../store';
import { SCENARIO_BY_KEY } from '../data/scenarios';
import { SectionHeading } from '../components/SectionHeading';
import { DisclaimerBanner } from '../components/DisclaimerBanner';
import { VendorDetail } from '../components/VendorDetail';
import { TradeoffScatter } from '../components/TradeoffScatter';

type SortKey = 'score' | 'privacy' | 'ease' | 'fit';

const SORT_OPTIONS: { key: SortKey; label: string }[] = [
  { key: 'score', label: 'Score' },
  { key: 'privacy', label: 'Privacy' },
  { key: 'ease', label: 'Ease' },
  { key: 'fit', label: 'Fit' },
];

export function VendorComparisonSection() {
  const weights = useWorkbench((s) => s.weights);
  const activeScenarioId = useWorkbench((s) => s.activeScenarioId);
  const scenario = SCENARIO_BY_KEY[activeScenarioId];

  const [sortKey, setSortKey] = useState<SortKey>('score');
  const [filterCategory, setFilterCategory] = useState<string>('All');
  const [selected, setSelected] = useState<Vendor | null>(null);
  const [showQuadrantGuide, setShowQuadrantGuide] = useState(false);

  const categories = useMemo(() => {
    const set = new Set<string>();
    VENDORS.forEach((v) => set.add(v.category));
    return ['All', ...Array.from(set)];
  }, []);

  const rankings = useMemo(() => rankVendors(VENDORS, weights), [weights]);

  const rows = useMemo(() => {
    const filtered = rankings.filter(
      (r) => filterCategory === 'All' || r.vendor.category === filterCategory,
    );
    const sorted = [...filtered].sort((a, b) => {
      if (sortKey === 'score') return b.score - a.score;
      if (sortKey === 'privacy') return b.vendor.scores.privacy - a.vendor.scores.privacy;
      if (sortKey === 'ease')
        return b.vendor.scores.easeOfImplementation - a.vendor.scores.easeOfImplementation;
      if (sortKey === 'fit') return b.vendor.scores.workflowFit - a.vendor.scores.workflowFit;
      return 0;
    });
    return sorted;
  }, [rankings, sortKey, filterCategory]);

  return (
    <div className="space-y-10 fade-in">
      <SectionHeading
        eyebrow="Workspace"
        title="Vendor comparison"
        description={
          <>
            Six fictional archetypes, ranked for{' '}
            <span className="font-medium text-ink">{scenario.name}</span>.
          </>
        }
        right={<DisclaimerBanner variant="compact" />}
      />

      <div className="flex items-center gap-2 text-[12.5px] text-accent-soft bg-accent-wash border border-accent/20 rounded-md px-3 py-2">
        <svg width="14" height="14" viewBox="0 0 20 20" fill="none" className="shrink-0">
          <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5" />
          <path d="M10 6v5M10 14h.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <span>
          Tip — click any row to open the full vendor profile (data handling, audit posture, integrations).
        </span>
      </div>

      <div className="bg-white border border-rule rounded-xl shadow-card overflow-hidden">
        <div className="px-4 py-3 border-b border-rule flex flex-wrap items-center gap-3 bg-paper/50">
          <div className="label-caps">Filter</div>
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="text-[13px] border border-rule bg-white rounded-md px-2.5 py-1.5 focus:outline-none focus:border-accent"
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <div className="h-4 w-px bg-rule mx-1" />

          <div className="label-caps">Sort</div>
          <div className="flex items-center gap-1">
            {SORT_OPTIONS.map((opt) => (
              <button
                key={opt.key}
                onClick={() => setSortKey(opt.key)}
                className={[
                  'text-[12.5px] px-2.5 py-1 rounded-md border transition',
                  sortKey === opt.key
                    ? 'border-accent text-accent-soft bg-accent-wash'
                    : 'border-transparent text-ink-muted hover:text-ink hover:border-rule',
                ].join(' ')}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="ml-auto text-[12px] text-ink-faint">
            {rows.length} {rows.length === 1 ? 'vendor' : 'vendors'}
          </div>
        </div>

        <div className="overflow-x-auto scroll-thin">
          <table className="w-full text-[14px]">
            <thead>
              <tr className="text-left border-b border-rule bg-paper/40">
                <th className="pl-4 pr-2 py-3 label-caps font-medium">Vendor</th>
                <th className="px-3 py-3 label-caps font-medium hidden md:table-cell">Deployment</th>
                <th className="px-3 py-3 label-caps font-medium">Privacy</th>
                <th className="px-3 py-3 label-caps font-medium">Oversight</th>
                <th className="px-3 py-3 label-caps font-medium hidden lg:table-cell">Audit</th>
                <th className="px-3 py-3 label-caps font-medium">Fit</th>
                <th className="px-3 py-3 label-caps font-medium hidden lg:table-cell">Ease</th>
                <th className="px-3 py-3 label-caps font-medium text-right">Score</th>
                <th className="pr-4 pl-1 py-3" aria-hidden />
              </tr>
            </thead>
            <tbody>
              {rows.map((r, idx) => {
                const v = r.vendor;
                return (
                  <tr
                    key={v.id}
                    onClick={() => setSelected(v)}
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelected(v);
                      }
                    }}
                    className="group border-b border-rule/70 cursor-pointer transition-colors outline-none
                               hover:bg-accent-wash focus-visible:bg-accent-wash
                               border-l-2 border-l-transparent hover:border-l-accent focus-visible:border-l-accent"
                  >
                    <td className="pl-4 pr-2 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-5 text-[11px] text-ink-faint tabular-nums">{idx + 1}</div>
                        <div>
                          <div className="font-medium text-ink">{v.name}</div>
                          <div className="text-[12px] text-ink-muted">{v.category}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-4 text-[12.5px] text-ink-soft hidden md:table-cell">
                      {v.deploymentModel}
                    </td>
                    <td className="px-3 py-4 tabular-nums">{v.scores.privacy}</td>
                    <td className="px-3 py-4 tabular-nums">{v.scores.humanOversight}</td>
                    <td className="px-3 py-4 tabular-nums hidden lg:table-cell">{v.scores.auditability}</td>
                    <td className="px-3 py-4 tabular-nums">{v.scores.workflowFit}</td>
                    <td className="px-3 py-4 tabular-nums hidden lg:table-cell">
                      {v.scores.easeOfImplementation}
                    </td>
                    <td className="px-3 py-4 text-right">
                      <div className="font-serif text-lg leading-none">{formatScore(r.score)}</div>
                      <div className="text-[11px] text-ink-faint mt-0.5">/ 100</div>
                    </td>
                    <td className="pr-4 pl-1 py-4 text-right">
                      <span
                        className="inline-flex items-center gap-1 text-[11px] uppercase tracking-wider2 text-ink-faint
                                   group-hover:text-accent-soft group-focus-visible:text-accent-soft
                                   transition-all"
                      >
                        <span className="hidden md:inline opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
                          View
                        </span>
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 20 20"
                          fill="none"
                          className="transition-transform group-hover:translate-x-0.5 group-focus-visible:translate-x-0.5"
                        >
                          <path
                            d="M7 5l5 5-5 5"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <section className="bg-white border border-rule rounded-xl p-6 md:p-8 shadow-card">
        <SectionHeading
          eyebrow="Tradeoff view"
          title="Privacy vs. ease of implementation"
          description="Where each vendor falls when privacy and implementation realism are weighed together."
          right={
            <button
              onClick={() => setShowQuadrantGuide((v) => !v)}
              className="text-[12.5px] text-ink-muted hover:text-ink border border-rule rounded-md px-2.5 py-1 transition"
            >
              {showQuadrantGuide ? 'Hide quadrant guide' : 'Quadrant guide'}
            </button>
          }
        />
        <TradeoffScatter vendors={VENDORS} />
        {showQuadrantGuide && (
          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3 text-[12px] text-ink-muted fade-in">
            <QuadrantNote title="Upper-right" body="Strong privacy, realistic to implement — natural pilot starting point." />
            <QuadrantNote title="Upper-left" body="Strong privacy, longer implementation — worth it for clinical records." />
            <QuadrantNote title="Lower-right" body="Easy to stand up, needs privacy work — scope tightly." />
            <QuadrantNote title="Lower-left" body="Generally deprioritize unless a specific capability justifies it." />
          </div>
        )}
      </section>

      {selected && <VendorDetail vendor={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}

function QuadrantNote({ title, body }: { title: string; body: string }) {
  return (
    <div>
      <div className="label-caps">{title}</div>
      <div className="leading-snug">{body}</div>
    </div>
  );
}
