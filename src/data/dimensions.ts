import type { Dimension, DimensionKey } from '../types';

export const DIMENSIONS: Dimension[] = [
  {
    key: 'privacy',
    label: 'Privacy & Data Handling',
    short: 'Privacy',
    description:
      'How the vendor handles protected information — data residency, retention, training-data use, and de-identification practices.',
    helper:
      'Weighs higher when the workflow touches parent or patient-identifiable information, appointment details, or clinical notes.',
  },
  {
    key: 'auditability',
    label: 'Auditability',
    short: 'Audit',
    description:
      'Whether actions, prompts, and outputs are traceable after the fact — useful for internal review and regulator-style inquiries.',
    helper:
      'Prioritize when workflows generate records that may need to be reviewed, disputed, or re-examined later.',
  },
  {
    key: 'humanOversight',
    label: 'Human-in-the-Loop Control',
    short: 'Oversight',
    description:
      'The ease and reliability of requiring a staff member to approve drafts, actions, or outputs before they reach a parent or a record.',
    helper:
      'Weighs higher for any patient-facing or clinically consequential output.',
  },
  {
    key: 'easeOfImplementation',
    label: 'Ease of Implementation',
    short: 'Ease',
    description:
      'How realistic setup is for a small practice without a dedicated IT team — configuration, training, and day-one usability.',
    helper:
      'Raise for quick pilots; lower when a longer, phased rollout is acceptable.',
  },
  {
    key: 'workflowFit',
    label: 'Workflow Fit',
    short: 'Fit',
    description:
      'How well the vendor maps onto the specific clinic task — not generic capability, but real fit for the operation at hand.',
    helper:
      'Heavily scenario-dependent: a great tool for one workflow may be mediocre for another.',
  },
  {
    key: 'scalability',
    label: 'Scalability',
    short: 'Scale',
    description:
      'Whether the tool holds up as volume grows — more staff, more templates, more patient contacts — without a rebuild.',
    helper:
      'Less critical for a time-boxed pilot; more critical for tools intended to become load-bearing.',
  },
  {
    key: 'costEfficiency',
    label: 'Cost Efficiency',
    short: 'Cost',
    description:
      'Total cost — licensing, per-seat fees, integration work, training time — relative to the hours returned to staff.',
    helper:
      'Weigh against the expected administrative time saved, not headline pricing.',
  },
  {
    key: 'adoptionRisk',
    label: 'Staff Adoption Risk',
    short: 'Adoption',
    description:
      'How likely staff are to actually use the tool consistently — UX friction, training overhead, and behavior change required.',
    helper:
      'Higher score = lower risk. A powerful tool that nobody uses returns zero value.',
  },
];

export const DIMENSION_BY_KEY: Record<DimensionKey, Dimension> = DIMENSIONS.reduce(
  (acc, d) => {
    acc[d.key] = d;
    return acc;
  },
  {} as Record<DimensionKey, Dimension>,
);
