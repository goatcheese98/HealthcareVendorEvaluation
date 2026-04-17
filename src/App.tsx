import { useState } from 'react';
import { OverviewSection } from './sections/OverviewSection';
import { VendorComparisonSection } from './sections/VendorComparisonSection';
import { ScenarioPanelSection } from './sections/ScenarioPanelSection';
import { RecommendationSection } from './sections/RecommendationSection';
import { useWorkbench } from './store';
import { SCENARIO_BY_KEY } from './data/scenarios';

type TabKey = 'overview' | 'compare' | 'scenario' | 'recommendation';

const TABS: { key: TabKey; label: string; sub: string }[] = [
  { key: 'overview', label: 'Overview', sub: '01' },
  { key: 'compare', label: 'Vendor comparison', sub: '02' },
  { key: 'scenario', label: 'Scenario & weights', sub: '03' },
  { key: 'recommendation', label: 'Recommendation', sub: '04' },
];

export default function App() {
  const [tab, setTab] = useState<TabKey>('overview');
  const activeScenarioId = useWorkbench((s) => s.activeScenarioId);
  const scenario = SCENARIO_BY_KEY[activeScenarioId];

  return (
    <div className="min-h-full flex flex-col">
      <Header
        tab={tab}
        onTab={setTab}
        scenarioLabel={scenario.shortLabel}
      />

      <main className="max-w-[1200px] w-full mx-auto px-4 md:px-8 py-8 md:py-10 flex-1">
        {tab === 'overview' && (
          <OverviewSection
            onGoToScenario={() => setTab('scenario')}
            onGoToCompare={() => setTab('compare')}
          />
        )}
        {tab === 'compare' && <VendorComparisonSection />}
        {tab === 'scenario' && <ScenarioPanelSection />}
        {tab === 'recommendation' && <RecommendationSection />}
      </main>

      <Footer />
    </div>
  );
}

function Header({
  tab,
  onTab,
  scenarioLabel,
}: {
  tab: TabKey;
  onTab: (t: TabKey) => void;
  scenarioLabel: string;
}) {
  return (
    <header className="border-b border-rule bg-paper/95 backdrop-blur sticky top-0 z-40 no-print">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 py-4 flex flex-col md:flex-row md:items-center gap-4">
        <div className="flex items-center gap-3">
          <div
            aria-hidden
            className="w-6 h-6 rounded-sm bg-accent relative"
            style={{
              backgroundImage:
                'linear-gradient(135deg, #1F4B4A 0%, #1F4B4A 50%, #2E6B68 50%, #2E6B68 100%)',
            }}
          />
          <div className="min-w-0">
            <div className="font-serif text-[18px] leading-none text-ink">
              AI Vendor Evaluation Workbench
            </div>
            <div className="text-[11px] text-ink-muted uppercase tracking-wider2 mt-1">
              Portfolio concept · mock data
            </div>
          </div>
        </div>

        <nav className="md:ml-auto flex flex-wrap items-center gap-1 overflow-x-auto scroll-thin -mx-1 px-1">
          {TABS.map((t) => (
            <button
              key={t.key}
              onClick={() => onTab(t.key)}
              className={[
                'flex items-baseline gap-2 px-3 py-1.5 rounded-md text-[13px] transition whitespace-nowrap',
                tab === t.key
                  ? 'bg-ink text-paper'
                  : 'text-ink-muted hover:text-ink hover:bg-rule/40',
              ].join(' ')}
            >
              <span
                className={[
                  'text-[10px] tabular-nums',
                  tab === t.key ? 'text-paper/60' : 'text-ink-faint',
                ].join(' ')}
              >
                {t.sub}
              </span>
              {t.label}
            </button>
          ))}
        </nav>

        <div className="hidden md:block text-[11px] text-ink-muted uppercase tracking-wider2">
          Scenario · <span className="text-ink">{scenarioLabel}</span>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t border-rule mt-12 no-print">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 py-6 flex flex-col md:flex-row gap-3 md:items-center md:justify-between text-[12px] text-ink-muted">
        <div className="max-w-2xl leading-relaxed">
          This is a conceptual decision-support sandbox built with mock data. It is not
          legal, compliance, or procurement advice. PIPEDA, PHIPA, and HIPAA are
          referenced only as evaluation lenses — no regulatory determination is made.
        </div>
        <div className="shrink-0">
          Built with React · Vite · Tailwind · Recharts · Zustand
        </div>
      </div>
    </footer>
  );
}
