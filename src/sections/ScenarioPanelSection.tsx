import { useMemo, useState } from 'react';
import { VENDORS } from '../data/vendors';
import { DIMENSIONS } from '../data/dimensions';
import { SCENARIOS, SCENARIO_BY_KEY } from '../data/scenarios';
import { rankVendors, formatScore } from '../scoring';
import { useWorkbench } from '../store';
import { SectionHeading } from '../components/SectionHeading';
import { RankingBarChart } from '../components/RankingBarChart';
import { DisclaimerBanner } from '../components/DisclaimerBanner';

export function ScenarioPanelSection() {
  const activeScenarioId = useWorkbench((s) => s.activeScenarioId);
  const weights = useWorkbench((s) => s.weights);
  const setScenario = useWorkbench((s) => s.setScenario);
  const setWeight = useWorkbench((s) => s.setWeight);
  const resetWeights = useWorkbench((s) => s.resetWeightsToScenarioDefault);

  const scenario = SCENARIO_BY_KEY[activeScenarioId];
  const rankings = useMemo(() => rankVendors(VENDORS, weights), [weights]);
  const [showHelpers, setShowHelpers] = useState(false);

  return (
    <div className="space-y-8 fade-in">
      <SectionHeading
        eyebrow="Scenario & priorities"
        title="Tune the weights"
        description="Pick a scenario to load a starting point. Adjust any slider — rankings update live."
        right={<DisclaimerBanner variant="compact" />}
      />

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* LEFT column: scenario + sliders */}
        <div className="lg:col-span-3 space-y-6">
          <section className="bg-white border border-rule rounded-xl p-6 shadow-card">
            <div className="label-caps mb-3">Clinic scenario</div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {SCENARIOS.map((s) => {
                const active = s.key === activeScenarioId;
                return (
                  <button
                    key={s.key}
                    onClick={() => setScenario(s.key)}
                    className={[
                      'text-left border rounded-md px-3 py-2.5 transition',
                      active
                        ? 'border-accent bg-accent-wash'
                        : 'border-rule hover:border-ink-muted bg-white',
                    ].join(' ')}
                  >
                    <div className="font-medium text-[13px] text-ink leading-snug">
                      {s.shortLabel}
                    </div>
                    {active && (
                      <div className="text-[10px] uppercase tracking-wider2 text-accent-soft mt-1">
                        Active
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="mt-5 border-t border-rule pt-4">
              <div className="font-medium text-[14px] text-ink leading-snug">{scenario.name}</div>
              <p className="mt-1.5 text-[13px] text-ink-muted leading-relaxed">
                {scenario.description}
              </p>
              <details className="mt-3 group">
                <summary className="text-[12px] text-accent-soft cursor-pointer list-none flex items-center gap-1 hover:text-accent">
                  <span className="inline-block w-3 transition-transform group-open:rotate-90">▸</span>
                  Why these defaults
                </summary>
                <p className="mt-2 pl-4 text-[13px] text-ink-soft leading-relaxed">
                  {scenario.rationale}
                </p>
              </details>
            </div>
          </section>

          <section className="bg-white border border-rule rounded-xl p-6 shadow-card">
            <div className="flex items-center justify-between mb-4 gap-2 flex-wrap">
              <div>
                <div className="label-caps">Dimension weights</div>
                <div className="text-[12px] text-ink-muted mt-1">
                  0 = irrelevant · 10 = non-negotiable
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowHelpers((v) => !v)}
                  className="text-[12px] border border-rule hover:border-ink-muted px-2.5 py-1 rounded-md transition"
                  aria-pressed={showHelpers}
                >
                  {showHelpers ? 'Hide hints' : 'Show hints'}
                </button>
                <button
                  onClick={resetWeights}
                  className="text-[12px] border border-rule hover:border-ink-muted px-2.5 py-1 rounded-md transition"
                >
                  Reset
                </button>
              </div>
            </div>

            <div className="space-y-3.5">
              {DIMENSIONS.map((d) => {
                const value = weights[d.key];
                return (
                  <div key={d.key}>
                    <div className="flex items-baseline justify-between mb-1">
                      <div className="text-[13.5px] font-medium text-ink">{d.label}</div>
                      <div className="font-mono tabular-nums text-ink font-medium text-[13px] ml-4">
                        {value}
                      </div>
                    </div>
                    {showHelpers && (
                      <div className="text-[12px] text-ink-muted leading-snug mb-1.5 fade-in">
                        {d.helper}
                      </div>
                    )}
                    <input
                      type="range"
                      min={0}
                      max={10}
                      step={1}
                      value={value}
                      onChange={(e) => setWeight(d.key, Number(e.target.value))}
                      className="dim-slider"
                      aria-label={`${d.label} weight`}
                    />
                  </div>
                );
              })}
            </div>

            <div className="mt-5 border-t border-rule pt-3 text-[11px] text-ink-faint">
              Illustrative scoring framework. No compliance determination is implied.
            </div>
          </section>
        </div>

        {/* RIGHT column: rankings */}
        <div className="lg:col-span-2">
          <section className="bg-white border border-rule rounded-xl p-6 shadow-card lg:sticky lg:top-6">
            <div className="label-caps mb-1">Live rankings</div>
            <div className="text-[12.5px] text-ink-muted mb-4">
              Current weights · {scenario.shortLabel.toLowerCase()}
            </div>

            <RankingBarChart rankings={rankings} />

            <ol className="mt-5 space-y-2">
              {rankings.map((r, i) => (
                <li
                  key={r.vendor.id}
                  className={[
                    'flex items-baseline justify-between border-b border-rule/70 pb-2 last:border-b-0',
                    i === 0 ? 'text-ink' : 'text-ink-soft',
                  ].join(' ')}
                >
                  <div className="flex items-baseline gap-2 min-w-0">
                    <span className="text-[12px] text-ink-faint tabular-nums w-5">
                      {i + 1}
                    </span>
                    <span
                      className={[
                        'truncate',
                        i === 0 ? 'font-medium' : '',
                      ].join(' ')}
                    >
                      {r.vendor.name}
                    </span>
                  </div>
                  <div className="font-mono tabular-nums text-[12.5px]">
                    {formatScore(r.score)}
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>
    </div>
  );
}
