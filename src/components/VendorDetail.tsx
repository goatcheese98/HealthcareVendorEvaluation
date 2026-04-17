import { useEffect, useState } from 'react';
import type { Vendor, DimensionKey } from '../types';
import { DIMENSIONS } from '../data/dimensions';
import { Chip } from './Chip';
import { ScoreBarLabeled } from './ScoreBar';
import { computeVendorScore, formatScore } from '../scoring';
import { useWorkbench } from '../store';
import { SCENARIO_BY_KEY } from '../data/scenarios';

function effortTone(effort: Vendor['implementationEffort']) {
  return effort === 'Low' ? 'green' : effort === 'Medium' ? 'amber' : 'red';
}

export function VendorDetail({ vendor, onClose }: { vendor: Vendor; onClose: () => void }) {
  const weights = useWorkbench((s) => s.weights);
  const activeScenarioId = useWorkbench((s) => s.activeScenarioId);
  const scenario = SCENARIO_BY_KEY[activeScenarioId];
  const scored = computeVendorScore(vendor, weights);
  const [openSection, setOpenSection] = useState<'posture' | 'integration' | 'scores' | null>(
    'posture',
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50">
      <div
        className="absolute inset-0 bg-ink/30 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden
      />
      <aside
        role="dialog"
        aria-label={`${vendor.name} details`}
        className="absolute right-0 top-0 h-full w-full md:w-[640px] bg-paper border-l border-rule shadow-drawer overflow-y-auto scroll-thin fade-in"
      >
        <div className="sticky top-0 bg-paper/95 backdrop-blur border-b border-rule px-6 py-4 flex items-center justify-between gap-4 z-10">
          <div className="min-w-0">
            <div className="label-caps">{vendor.archetype}</div>
            <h3 className="font-serif text-2xl mt-0.5 leading-tight truncate">
              {vendor.name}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-ink-muted hover:text-ink text-sm border border-rule rounded-full px-3 py-1"
            aria-label="Close"
          >
            Close ✕
          </button>
        </div>

        <div className="px-6 py-6 space-y-8">
          <p className="text-[15px] text-ink-soft leading-relaxed">{vendor.tagline}</p>

          <div className="flex flex-wrap gap-2">
            <Chip tone="accent">{vendor.category}</Chip>
            <Chip>{vendor.deploymentModel}</Chip>
            <Chip tone={effortTone(vendor.implementationEffort)}>
              {vendor.implementationEffort} implementation
            </Chip>
            <Chip>Pricing {vendor.pricingBand}</Chip>
          </div>

          <div className="bg-white border border-rule rounded-lg p-5">
            <div className="flex items-baseline justify-between">
              <div>
                <div className="label-caps">Weighted score — {scenario.shortLabel}</div>
                <div className="font-serif text-4xl mt-1">
                  {formatScore(scored.score)}
                  <span className="text-ink-faint text-lg"> / 100</span>
                </div>
              </div>
              <div className="text-[11px] text-ink-muted max-w-[220px] text-right leading-snug">
                Updates as scenario and priority weights change.
              </div>
            </div>
          </div>

          <div>
            <div className="label-caps mb-2">Primary use case</div>
            <p className="text-[14.5px] text-ink-soft leading-relaxed">{vendor.primaryUseCase}</p>
          </div>

          <Collapsible
            title="Posture — data, audit, oversight, access"
            open={openSection === 'posture'}
            onToggle={() =>
              setOpenSection((v) => (v === 'posture' ? null : 'posture'))
            }
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Attribute label="Data handling">{vendor.dataHandling}</Attribute>
              <Attribute label="Audit logging">{vendor.auditLogging}</Attribute>
              <Attribute label="Human approval">{vendor.humanApproval}</Attribute>
              <Attribute label="Access controls">{vendor.accessControls}</Attribute>
            </div>
          </Collapsible>

          <Collapsible
            title="Integration fit"
            open={openSection === 'integration'}
            onToggle={() =>
              setOpenSection((v) => (v === 'integration' ? null : 'integration'))
            }
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <ScoreBarLabeled label="Google Workspace" value={vendor.integrationFit.googleWorkspace} />
              <ScoreBarLabeled label="Microsoft 365" value={vendor.integrationFit.microsoft365} />
              <ScoreBarLabeled label="Patient management" value={vendor.integrationFit.patientManagement} />
            </div>
            <p className="mt-3 text-[13px] text-ink-muted leading-relaxed">
              {vendor.integrationFit.notes}
            </p>
          </Collapsible>

          <Collapsible
            title="Dimension scores"
            open={openSection === 'scores'}
            onToggle={() =>
              setOpenSection((v) => (v === 'scores' ? null : 'scores'))
            }
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
              {DIMENSIONS.map((d) => {
                const key = d.key as DimensionKey;
                return (
                  <ScoreBarLabeled
                    key={d.key}
                    label={d.label}
                    value={vendor.scores[key]}
                    rightHint={`w ${weights[key]}`}
                  />
                );
              })}
            </div>
          </Collapsible>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <BulletList title="Strengths" items={vendor.strengths} tone="green" />
            <BulletList title="Risks" items={vendor.risks} tone="amber" />
            <BulletList title="Open questions" items={vendor.openQuestions} tone="neutral" />
          </div>

          <div className="text-[11px] text-ink-faint border-t border-rule pt-4">
            Scoring framework is illustrative and based on mock criteria. No real vendor
            is evaluated here. No real compliance determination is implied.
          </div>
        </div>
      </aside>
    </div>
  );
}

function Collapsible({
  title,
  open,
  onToggle,
  children,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <section className="border border-rule rounded-md bg-white overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-paper/50 transition"
        aria-expanded={open}
      >
        <div className="text-[13px] font-medium text-ink">{title}</div>
        <span
          className={[
            'text-ink-faint text-[12px] transition-transform',
            open ? 'rotate-180' : '',
          ].join(' ')}
          aria-hidden
        >
          ▾
        </span>
      </button>
      {open && <div className="px-4 pb-4 pt-1 fade-in">{children}</div>}
    </section>
  );
}

function Attribute({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="bg-paper/50 border border-rule rounded-md p-3">
      <div className="label-caps mb-1">{label}</div>
      <div className="text-[13px] text-ink-soft leading-relaxed">{children}</div>
    </div>
  );
}

function BulletList({
  title,
  items,
  tone,
}: {
  title: string;
  items: string[];
  tone: 'green' | 'amber' | 'neutral';
}) {
  const [expanded, setExpanded] = useState(false);
  const dotTone =
    tone === 'green' ? 'bg-flag-green' : tone === 'amber' ? 'bg-flag-amber' : 'bg-ink-faint';
  const visible = expanded ? items : items.slice(0, 2);
  const hasMore = items.length > 2;
  return (
    <div className="bg-white border border-rule rounded-md p-4">
      <div className="label-caps mb-3">{title}</div>
      <ul className="space-y-2">
        {visible.map((item, i) => (
          <li key={i} className="text-[13px] text-ink-soft leading-relaxed flex gap-2">
            <span className={`w-1.5 h-1.5 rounded-full ${dotTone} mt-1.5 shrink-0`} />
            <span>{item}</span>
          </li>
        ))}
      </ul>
      {hasMore && (
        <button
          onClick={() => setExpanded((v) => !v)}
          className="mt-2 text-[12px] text-accent-soft hover:text-accent transition"
        >
          {expanded ? 'Show less' : `Show ${items.length - 2} more`}
        </button>
      )}
    </div>
  );
}
