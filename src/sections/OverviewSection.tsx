import { useMemo, useState } from 'react';
import { VENDORS } from '../data/vendors';
import type { Vendor } from '../types';
import { DIMENSIONS } from '../data/dimensions';
import { SCENARIO_BY_KEY } from '../data/scenarios';
import { rankVendors, summaryStats, formatScore } from '../scoring';
import { useWorkbench } from '../store';
import { StatCard } from '../components/StatCard';
import { SectionHeading } from '../components/SectionHeading';
import { DisclaimerBanner } from '../components/DisclaimerBanner';
import { RadarComparison } from '../components/RadarComparison';
import { Chip } from '../components/Chip';
import { IntegrationMatrix } from '../components/IntegrationMatrix';
import { VendorDetail } from '../components/VendorDetail';

export function OverviewSection({
  onGoToScenario,
  onGoToCompare,
}: {
  onGoToScenario: () => void;
  onGoToCompare: () => void;
}) {
  const weights = useWorkbench((s) => s.weights);
  const activeScenarioId = useWorkbench((s) => s.activeScenarioId);
  const scenario = SCENARIO_BY_KEY[activeScenarioId];

  const stats = useMemo(() => summaryStats(VENDORS, weights), [weights]);
  const rankings = useMemo(() => rankVendors(VENDORS, weights), [weights]);
  const topThree = rankings.slice(0, 3).map((r) => r.vendor);

  const [showMethod, setShowMethod] = useState(false);
  const [selectedVendor, setSelectedVendor] = useState<Vendor | null>(null);

  return (
    <div className="space-y-10 fade-in">
      <div>
        <div className="label-caps mb-3">AI Vendor Evaluation Workbench</div>
        <h1 className="font-serif text-4xl md:text-5xl leading-[1.05] tracking-tight max-w-3xl">
          A transparent way to think through AI vendor choices for a small specialty practice.
        </h1>
        <p className="mt-4 text-ink-muted text-[16px] leading-relaxed max-w-2xl">
          Compare fictional archetypes, tune priorities for a real clinic scenario, and read
          the recommendation with guardrails before any pilot.
        </p>
      </div>

      <DisclaimerBanner />

      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        <StatCard label="Vendors evaluated" value={stats.vendorCount} sub="Fictional archetypes" />
        <StatCard
          label="Avg. readiness"
          value={`${formatScore(stats.avgReadiness)} / 100`}
          sub={`Weighted for ${scenario.shortLabel.toLowerCase()}`}
          accent
        />
        <StatCard
          label="Highest privacy"
          value={stats.highestPrivacy.name}
          sub={`Score ${stats.highestPrivacy.scores.privacy}/10`}
        />
        <StatCard
          label="Easiest to implement"
          value={stats.easiestImplementation.name}
          sub={`Score ${stats.easiestImplementation.scores.easeOfImplementation}/10`}
        />
        <StatCard
          label="Best workflow fit"
          value={stats.bestWorkflowFit.name}
          sub={`Score ${stats.bestWorkflowFit.scores.workflowFit}/10`}
        />
      </div>

      <section className="bg-white border border-rule rounded-xl p-6 md:p-8 shadow-card">
        <SectionHeading
          eyebrow="Visual comparison"
          title="Top three vendors, all dimensions"
          description={
            <>
              Ranked for <span className="font-medium text-ink">{scenario.name}</span>.
              Higher is better on every axis.
            </>
          }
          right={
            <button
              onClick={onGoToScenario}
              className="text-[13px] border border-accent/30 text-accent-soft bg-accent-wash hover:bg-accent/10 px-3 py-1.5 rounded-md transition"
            >
              Adjust scenario →
            </button>
          }
        />

        <div className="flex flex-wrap gap-2 mb-4">
          {topThree.map((v, i) => (
            <Chip key={v.id} tone={i === 0 ? 'accent' : 'neutral'}>
              {i + 1}. {v.name}
            </Chip>
          ))}
        </div>

        <RadarComparison vendors={topThree} />
      </section>

      <section>
        <SectionHeading
          eyebrow="Operational fit"
          title="Integration fit, visible at a glance"
          description={
            <>
              Which vendors plug cleanly into Google Workspace, Microsoft 365, and the
              patient management system. Rows follow the current scenario ranking, and
              you can open the full profile directly from here.
            </>
          }
          right={
            <button
              onClick={onGoToCompare}
              className="text-[13px] border border-rule hover:border-ink-muted px-3 py-1.5 rounded-md transition"
            >
              Open comparison workspace →
            </button>
          }
        />

        <div className="mb-4 flex items-center gap-2 text-[12.5px] text-accent-soft bg-accent-wash border border-accent/20 rounded-md px-3 py-2">
          <svg width="14" height="14" viewBox="0 0 20 20" fill="none" className="shrink-0">
            <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5" />
            <path
              d="M10 6v5M10 14h.01"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
          <span>Click any row to open the full vendor profile.</span>
        </div>

        <IntegrationMatrix
          vendors={rankings.map((r) => r.vendor)}
          onSelect={setSelectedVendor}
        />
      </section>

      <section>
        <SectionHeading
          eyebrow="Methodology"
          title="How scoring works"
          right={
            <button
              onClick={() => setShowMethod((v) => !v)}
              className="text-[13px] border border-rule hover:border-ink-muted px-3 py-1.5 rounded-md transition"
            >
              {showMethod ? 'Hide dimensions' : 'See all dimensions'}
            </button>
          }
        />

        <div className="bg-white border border-rule rounded-xl p-6 md:p-10 shadow-card">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-10 items-center">
            <div className="md:col-span-2 flex flex-col items-center md:items-start">
              <div className="label-caps mb-4">Formula</div>
              <div className="flex items-center gap-4 font-serif text-ink">
                <div className="text-[15px] text-ink-muted">score =</div>
                <div className="inline-flex flex-col items-center text-[15px] md:text-[17px] leading-tight">
                  <div className="px-3 pb-1.5 whitespace-nowrap">
                    Σ&thinsp;(score&thinsp;·&thinsp;weight)
                  </div>
                  <div className="h-px w-full bg-ink" />
                  <div className="px-3 pt-1.5 whitespace-nowrap text-ink-soft">
                    Σ&thinsp;(weight)
                  </div>
                </div>
                <div className="text-[20px] md:text-[22px] text-ink">× 10</div>
              </div>
              <div className="mt-4 text-[12px] text-ink-faint tabular-nums">
                Range: 0 – 100
              </div>
            </div>
            <div className="md:col-span-3">
              <div className="label-caps mb-2">In plain English</div>
              <p className="text-[14.5px] text-ink-soft leading-relaxed">
                Each vendor is scored 0–10 on eight dimensions; you set the weight
                per dimension from 0–10. The result is a weighted average, rescaled
                to 0–100. A low per-dimension score can still rank well if weights
                favor its strengths.
              </p>
            </div>
          </div>

          {showMethod && (
            <div className="mt-6 pt-6 border-t border-rule grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 fade-in">
              {DIMENSIONS.map((d) => (
                <div key={d.key}>
                  <div className="text-[13px] font-medium text-ink">{d.label}</div>
                  <div className="text-[12.5px] text-ink-muted leading-relaxed">
                    {d.description}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {selectedVendor && (
        <VendorDetail vendor={selectedVendor} onClose={() => setSelectedVendor(null)} />
      )}
    </div>
  );
}
