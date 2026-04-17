import { useMemo, useState } from 'react';
import { VENDORS } from '../data/vendors';
import { DIMENSIONS, DIMENSION_BY_KEY } from '../data/dimensions';
import { SCENARIO_BY_KEY } from '../data/scenarios';
import { rankVendors, formatScore } from '../scoring';
import { useWorkbench } from '../store';
import { SectionHeading } from '../components/SectionHeading';
import { Chip } from '../components/Chip';
import { ScoreBarLabeled } from '../components/ScoreBar';
import { DisclaimerBanner } from '../components/DisclaimerBanner';

export function RecommendationSection() {
  const weights = useWorkbench((s) => s.weights);
  const activeScenarioId = useWorkbench((s) => s.activeScenarioId);
  const scenario = SCENARIO_BY_KEY[activeScenarioId];

  const rankings = useMemo(() => rankVendors(VENDORS, weights), [weights]);
  const top = rankings[0];
  const runnerUp = rankings[1];

  // Identify the three dimensions where the top vendor contributes most to its score.
  const topContributions = [...top.contributions]
    .sort((a, b) => b.weightedRaw - a.weightedRaw)
    .slice(0, 3);

  // And the three dimensions where the top vendor is weakest (lowest raw score, weight > 0).
  const weakest = [...top.contributions]
    .filter((c) => c.weight > 0)
    .sort((a, b) => a.score - b.score)
    .slice(0, 3);

  return (
    <div className="space-y-8 fade-in">
      <SectionHeading
        eyebrow="Structured recommendation"
        title="Summary"
        description="Where the workbench lands under current weights. Pair with the vendor detail before any pilot."
        right={
          <div className="flex items-center gap-2 no-print">
            <DisclaimerBanner variant="compact" />
            <button
              onClick={() => window.print()}
              className="text-[13px] border border-rule hover:border-ink-muted px-3 py-1.5 rounded-md transition"
            >
              Print
            </button>
          </div>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <section className="lg:col-span-2 bg-white border border-rule rounded-xl p-6 md:p-8 shadow-card print-block print-full-width">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <Chip tone="accent">Top-ranked</Chip>
            <Chip>{scenario.shortLabel}</Chip>
            <Chip tone="amber">Illustrative only</Chip>
          </div>

          <div className="label-caps">{top.vendor.archetype}</div>
          <h3 className="font-serif text-3xl md:text-4xl mt-1">{top.vendor.name}</h3>
          <p className="mt-2 text-ink-muted leading-relaxed max-w-2xl">
            {top.vendor.tagline}
          </p>

          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-4">
            <Metric
              label={`Score — ${scenario.shortLabel}`}
              value={`${formatScore(top.score)} / 100`}
            />
            <Metric
              label="Deployment"
              value={top.vendor.deploymentModel}
              small
            />
            <Metric
              label="Implementation"
              value={`${top.vendor.implementationEffort} · ${top.vendor.pricingBand}`}
              small
            />
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <div className="label-caps mb-2">Why it ranks well here</div>
              <ul className="space-y-2">
                {topContributions.map((c) => {
                  const d = DIMENSION_BY_KEY[c.key];
                  return (
                    <li key={c.key} className="text-[14px] text-ink-soft leading-relaxed">
                      <span className="font-medium text-ink">{d.label}</span> —
                      score {c.score}/10 × weight {c.weight} contributes{' '}
                      <span className="font-mono tabular-nums">
                        {c.weightedRaw}
                      </span>{' '}
                      of the total.
                    </li>
                  );
                })}
              </ul>
            </div>

            <div>
              <div className="label-caps mb-2">Where it is weakest</div>
              <ul className="space-y-2">
                {weakest.map((c) => {
                  const d = DIMENSION_BY_KEY[c.key];
                  return (
                    <li key={c.key} className="text-[14px] text-ink-soft leading-relaxed">
                      <span className="font-medium text-ink">{d.label}</span> —
                      scores {c.score}/10. Worth mitigating if weight is high
                      ({c.weight}) in your scenario.
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <MiniList title="Key implementation risks" items={top.vendor.risks} tone="amber" />
            <MiniList title="Open questions before pilot" items={top.vendor.openQuestions} />
            <div>
              <div className="label-caps mb-2">Suggested pilot scope</div>
              <p className="text-[13px] text-ink-soft leading-relaxed">
                Constrain to <strong>{scenario.shortLabel.toLowerCase()}</strong> only, a
                small user group, and a defined review cadence. Expand only after three
                review cycles confirm expected behavior.
              </p>
            </div>
          </div>

          {runnerUp && (
            <div className="mt-8 pt-6 border-t border-rule">
              <div className="label-caps mb-2">Close second — consider if priorities shift</div>
              <div className="flex flex-wrap items-baseline gap-3">
                <div className="font-serif text-xl">{runnerUp.vendor.name}</div>
                <div className="text-ink-muted text-[14px]">
                  {formatScore(runnerUp.score)} / 100
                </div>
                <div className="text-[13px] text-ink-muted">· {runnerUp.vendor.category}</div>
              </div>
              <p className="mt-2 text-[13.5px] text-ink-soft leading-relaxed max-w-2xl">
                {runnerUp.vendor.tagline}
              </p>
            </div>
          )}
        </section>

        <aside className="lg:col-span-1 space-y-6">
          <section className="bg-white border border-rule rounded-xl p-6 shadow-card print-block">
            <div className="label-caps mb-3">Guardrails before adoption</div>
            <ol className="space-y-3">
              {GUARDRAILS.map((g, i) => (
                <li key={i} className="flex gap-3">
                  <span className="w-5 h-5 rounded-full bg-accent/10 text-accent-soft text-[11px] flex items-center justify-center font-medium mt-0.5 shrink-0">
                    {i + 1}
                  </span>
                  <div>
                    <div className="text-[13.5px] font-medium text-ink">{g.title}</div>
                    <div className="text-[12.5px] text-ink-muted leading-relaxed">
                      {g.body}
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="bg-white border border-rule rounded-xl p-6 shadow-card print-block">
            <div className="label-caps mb-3">What this tool does not decide</div>
            <ul className="space-y-2">
              {NOT_DECIDED.map((line, i) => (
                <li key={i} className="text-[13px] text-ink-soft leading-relaxed flex gap-2">
                  <span className="text-ink-faint mt-0.5">—</span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-white border border-rule rounded-xl p-6 shadow-card">
            <div className="label-caps mb-3">Dimension breakdown (top pick)</div>
            <div className="space-y-3">
              {DIMENSIONS.map((d) => (
                <ScoreBarLabeled
                  key={d.key}
                  label={d.label}
                  value={top.vendor.scores[d.key]}
                  rightHint={`w ${weights[d.key]}`}
                />
              ))}
            </div>
          </section>
        </aside>
      </div>

      <div className="text-[11px] text-ink-faint pt-2">
        This recommendation summary is generated from mock data. It is not legal,
        compliance, or procurement advice. PIPEDA, PHIPA, and HIPAA are referenced
        only as evaluation lenses and no regulatory determination is made here.
      </div>
    </div>
  );
}

function Metric({
  label,
  value,
  small,
}: {
  label: string;
  value: React.ReactNode;
  small?: boolean;
}) {
  return (
    <div className="bg-paper border border-rule rounded-md p-3">
      <div className="label-caps">{label}</div>
      <div
        className={[
          'mt-1 text-ink',
          small ? 'text-[14px] font-medium' : 'font-serif text-2xl leading-tight',
        ].join(' ')}
      >
        {value}
      </div>
    </div>
  );
}

function MiniList({
  title,
  items,
  tone = 'neutral',
}: {
  title: string;
  items: string[];
  tone?: 'neutral' | 'amber';
}) {
  const [expanded, setExpanded] = useState(false);
  const dotTone = tone === 'amber' ? 'bg-flag-amber' : 'bg-ink-faint';
  const visible = expanded ? items : items.slice(0, 2);
  const hasMore = items.length > 2;
  return (
    <div>
      <div className="label-caps mb-2">{title}</div>
      <ul className="space-y-2">
        {visible.map((item, i) => (
          <li key={i} className="text-[13px] text-ink-soft leading-relaxed flex gap-2">
            <span className={`w-1.5 h-1.5 rounded-full ${dotTone} mt-2 shrink-0`} />
            <span>{item}</span>
          </li>
        ))}
      </ul>
      {hasMore && (
        <button
          onClick={() => setExpanded((v) => !v)}
          className="mt-2 text-[12px] text-accent-soft hover:text-accent transition no-print"
        >
          {expanded ? 'Show less' : `Show ${items.length - 2} more`}
        </button>
      )}
    </div>
  );
}

const GUARDRAILS = [
  {
    title: 'Confirm data handling',
    body: 'What the vendor sees, where it is processed, how long it is retained, and whether it is excluded from training — reviewed against PIPEDA and PHIPA.',
  },
  {
    title: 'Verify audit logging',
    body: 'Log retention length, export format, and whether actions, drafts, and approvals are captured. Run a sample review before go-live.',
  },
  {
    title: 'Define human review',
    body: 'Any parent-facing or clinically consequential output requires explicit staff approval. Document who approves what.',
  },
  {
    title: 'Limit pilot scope',
    body: 'One workflow, a small user group, a defined review cadence. Do not expand until the current scope is working.',
  },
  {
    title: 'Review access & retention',
    body: 'Least-privilege by default. Set retention windows deliberately, not by vendor defaults.',
  },
];

const NOT_DECIDED = [
  'Whether any vendor is actually compliant with PIPEDA, PHIPA, or HIPAA.',
  'Whether a vendor should be adopted for a real clinical workflow.',
  'Whether pricing or contract terms are acceptable.',
  'Whether the underlying model is appropriate for a specific clinical use case.',
  'Anything requiring a privacy officer, counsel, or clinical leadership.',
];
