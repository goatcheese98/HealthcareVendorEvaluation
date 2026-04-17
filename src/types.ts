export const DIMENSION_KEYS = [
  'privacy',
  'auditability',
  'humanOversight',
  'easeOfImplementation',
  'workflowFit',
  'scalability',
  'costEfficiency',
  'adoptionRisk',
] as const;

export type DimensionKey = (typeof DIMENSION_KEYS)[number];

export type Dimension = {
  key: DimensionKey;
  label: string;
  short: string;
  description: string;
  helper: string;
};

export type Weights = Record<DimensionKey, number>;

export type IntegrationFit = {
  googleWorkspace: number; // 0-10
  microsoft365: number; // 0-10
  patientManagement: number; // 0-10
  notes: string;
};

export type ImplementationEffort = 'Low' | 'Medium' | 'High';
export type PricingBand = '$' | '$$' | '$$$' | '$$$$';
export type DeploymentModel =
  | 'Vendor-hosted SaaS'
  | 'Hybrid (SaaS + on-prem connectors)'
  | 'Self-hosted / single-tenant'
  | 'Embedded in existing suite';

export type Vendor = {
  id: string;
  archetype: string; // e.g. "General-purpose LLM platform"
  name: string; // fictional name
  tagline: string;
  category: string;
  primaryUseCase: string;
  deploymentModel: DeploymentModel;
  dataHandling: string;
  auditLogging: string;
  humanApproval: string;
  accessControls: string;
  integrationFit: IntegrationFit;
  implementationEffort: ImplementationEffort;
  pricingBand: PricingBand;
  strengths: string[];
  risks: string[];
  openQuestions: string[];
  scores: Record<DimensionKey, number>;
};

export type ScenarioKey =
  | 'inboxTriage'
  | 'patientCommunication'
  | 'documentation'
  | 'scheduling'
  | 'internalSop';

export type Scenario = {
  key: ScenarioKey;
  name: string;
  shortLabel: string;
  description: string;
  rationale: string;
  defaultWeights: Weights;
};
