import type { Vendor } from '../types';

// All vendors below are fictional archetypes constructed for illustration.
// Any resemblance to real products is unintended. No real compliance claims are implied.

export const VENDORS: Vendor[] = [
  {
    id: 'atlas-clinic-llm',
    archetype: 'General-purpose LLM platform',
    name: 'Atlas Clinic LLM',
    tagline: 'Broad-capability language model platform with clinic-oriented controls.',
    category: 'General-purpose LLM platform',
    primaryUseCase:
      'Flexible assistant for summarizing, drafting, and extracting structured fields from unstructured text across multiple workflows.',
    deploymentModel: 'Vendor-hosted SaaS',
    dataHandling:
      'Regional data processing with configurable retention. Training-data opt-out available on business tier. De-identification is the responsibility of the adopting practice.',
    auditLogging:
      'Per-session logs retained 90 days by default; export available via admin console. No tamper-evident guarantees documented.',
    humanApproval:
      'No native approval queue. Approval workflows must be built into the surrounding integration.',
    accessControls:
      'Role-based access with SSO support. Fine-grained permissions limited to seat-level rather than workflow-level.',
    integrationFit: {
      googleWorkspace: 8,
      microsoft365: 8,
      patientManagement: 4,
      notes:
        'First-class integrations with Google Workspace and Microsoft 365. Patient management integration typically requires custom middleware.',
    },
    implementationEffort: 'Medium',
    pricingBand: '$$',
    strengths: [
      'Flexible enough to support multiple workflows with a single contract.',
      'Strong connectors to Google Workspace and Microsoft 365 out of the box.',
      'Mature admin surface for seat management and usage review.',
    ],
    risks: [
      'General-purpose posture means clinic-specific guardrails must be layered on top.',
      'Default retention and training-data defaults require active configuration to align with a privacy-first posture.',
      'Approval queues, if required, must be built rather than configured.',
    ],
    openQuestions: [
      'What specific BC data-residency commitments apply under the selected region?',
      'What is the contractually guaranteed log retention window, and can it be extended?',
      'Is there a documented path to disable training-data use at the organization level?',
    ],
    scores: {
      privacy: 6,
      auditability: 6,
      humanOversight: 5,
      easeOfImplementation: 7,
      workflowFit: 7,
      scalability: 9,
      costEfficiency: 7,
      adoptionRisk: 7,
    },
  },
  {
    id: 'meridian-flow',
    archetype: 'Workflow automation platform',
    name: 'Meridian Flow',
    tagline: 'No-code automation fabric connecting the existing clinic stack.',
    category: 'Workflow automation tool',
    primaryUseCase:
      'Trigger-based automations between inbox, calendar, forms, and patient management — with optional AI steps for classification and drafting.',
    deploymentModel: 'Vendor-hosted SaaS',
    dataHandling:
      'Messages and payloads transit through vendor cloud during execution. Regional processing available on higher tiers.',
    auditLogging:
      'Step-level run history retained 30 days on standard tier. Each run is inspectable with input/output payloads.',
    humanApproval:
      'Native approval step supported: pause a run, route to a staff inbox, resume on approval.',
    accessControls:
      'Workspace-level roles with SSO; per-flow permissions configurable but require admin discipline.',
    integrationFit: {
      googleWorkspace: 10,
      microsoft365: 10,
      patientManagement: 6,
      notes:
        'Exceptional coverage of Google Workspace and Microsoft 365. Patient management fit depends on whether the clinic system exposes a supported connector or webhook.',
    },
    implementationEffort: 'Low',
    pricingBand: '$',
    strengths: [
      'Fastest path from idea to working automation without engineering effort.',
      'Native approval steps make human-in-the-loop patterns straightforward.',
      'Low unit cost scales well for small practices.',
    ],
    risks: [
      'Default run-log retention is short; may be insufficient for later review.',
      'Payloads transit vendor cloud — privacy posture depends on how carefully flows are designed.',
      'AI steps inherit the posture of their underlying provider, which must be evaluated separately.',
    ],
    openQuestions: [
      'Can run-log retention be extended to match internal review expectations?',
      'Which AI provider backs the classification and drafting steps, and what is its data posture?',
      'Is there a way to enforce approval steps as a mandatory template rather than a per-flow choice?',
    ],
    scores: {
      privacy: 6,
      auditability: 6,
      humanOversight: 8,
      easeOfImplementation: 9,
      workflowFit: 8,
      scalability: 7,
      costEfficiency: 9,
      adoptionRisk: 8,
    },
  },
  {
    id: 'cedar-knowledge-grove',
    archetype: 'Internal knowledge assistant',
    name: 'Cedar Knowledge Grove',
    tagline: 'Staff-only assistant grounded in the practice’s SOPs and training materials.',
    category: 'Internal knowledge assistant',
    primaryUseCase:
      'Answer staff questions against internal documents — SOPs, onboarding guides, policy manuals — with citations back to the source.',
    deploymentModel: 'Hybrid (SaaS + on-prem connectors)',
    dataHandling:
      'Documents indexed within a dedicated tenant. No patient data in scope by design. Queries stored 30 days, configurable to zero retention on enterprise tier.',
    auditLogging:
      'Per-query logs with source citations retained; admin-level export available.',
    humanApproval:
      'Not applicable — staff-only, read-only assistant by design.',
    accessControls:
      'SSO, role-based access to document collections, and per-folder permission inheritance from the source system.',
    integrationFit: {
      googleWorkspace: 9,
      microsoft365: 9,
      patientManagement: 3,
      notes:
        'Excellent on document sources in Google Drive and SharePoint. Not intended to touch patient management systems.',
    },
    implementationEffort: 'Medium',
    pricingBand: '$$',
    strengths: [
      'Narrow scope (staff-only, no patient data) significantly reduces risk surface.',
      'Citations make outputs traceable back to source documents.',
      'Good fit for onboarding and procedural consistency as the team grows.',
    ],
    risks: [
      'Only as useful as the underlying SOPs — weak or outdated documents will produce weak or outdated answers.',
      'Scope creep risk: pressure to expand beyond internal docs must be resisted.',
      'Document permission inheritance depends on source system being correctly configured.',
    ],
    openQuestions: [
      'What is the plan for keeping indexed documents current as SOPs evolve?',
      'How is out-of-scope usage (e.g. someone pasting a parent message) detected and prevented?',
      'Can queries be completely excluded from retention?',
    ],
    scores: {
      privacy: 9,
      auditability: 8,
      humanOversight: 7,
      easeOfImplementation: 7,
      workflowFit: 8,
      scalability: 7,
      costEfficiency: 7,
      adoptionRisk: 9,
    },
  },
  {
    id: 'aster-scribe',
    archetype: 'Documentation support assistant',
    name: 'Aster Scribe',
    tagline: 'Structured drafting assistant for post-visit notes and referral letters.',
    category: 'Documentation support assistant',
    primaryUseCase:
      'Produce structured drafts of post-visit summaries and referral letters from clinician inputs — always marked as draft, always requiring clinician sign-off.',
    deploymentModel: 'Self-hosted / single-tenant',
    dataHandling:
      'Single-tenant deployment with configurable regional hosting. No training on customer data. Explicit no-retention option for prompt/output pairs.',
    auditLogging:
      'Tamper-evident log trail: every draft generation, edit, and sign-off recorded and exportable.',
    humanApproval:
      'Mandatory clinician sign-off before any draft can be promoted to a record; cannot be disabled.',
    accessControls:
      'Role-based access, per-patient case isolation, session-level audit.',
    integrationFit: {
      googleWorkspace: 5,
      microsoft365: 6,
      patientManagement: 8,
      notes:
        'Designed to integrate with patient management systems as the system of record. Google/Microsoft integration is secondary.',
    },
    implementationEffort: 'High',
    pricingBand: '$$$',
    strengths: [
      'Strongest posture on privacy, audit trail, and mandatory human sign-off.',
      'Purpose-built for clinical documentation rather than repurposed general AI.',
      'Integrates with the patient management system as the source of truth.',
    ],
    risks: [
      'Meaningfully higher implementation cost and longer time-to-value.',
      'Scope is narrow — does not address scheduling, inbox, or general drafting.',
      'Requires disciplined change management to avoid "draft becomes record" creep.',
    ],
    openQuestions: [
      'What is the realistic implementation timeline for a small practice?',
      'How does pricing scale below a typical hospital-sized deployment?',
      'Is the sign-off flow compatible with the clinic’s existing record workflow?',
    ],
    scores: {
      privacy: 10,
      auditability: 10,
      humanOversight: 10,
      easeOfImplementation: 4,
      workflowFit: 7,
      scalability: 7,
      costEfficiency: 5,
      adoptionRisk: 6,
    },
  },
  {
    id: 'ledger-concierge',
    archetype: 'Scheduling & communication automation',
    name: 'Ledger Concierge',
    tagline: 'Booking, reminders, and recall automation for small practices.',
    category: 'Scheduling & communication automation platform',
    primaryUseCase:
      'Propose and confirm appointment slots, send reminders and recall messages, and flag edge cases for staff review.',
    deploymentModel: 'Vendor-hosted SaaS',
    dataHandling:
      'Stores scheduling-adjacent personal information (name, contact, appointment history). Regional hosting available; de-identified analytics opt-out.',
    auditLogging:
      'Per-message and per-action logs retained 180 days; exportable. Conversation threads are preserved with staff overrides visible.',
    humanApproval:
      'Configurable: edge cases (e.g. first-time bookings, clinically sensitive notes) route to staff. Low-risk actions can be auto-executed.',
    accessControls:
      'Role-based, with per-provider scoping and read-only auditor roles.',
    integrationFit: {
      googleWorkspace: 7,
      microsoft365: 7,
      patientManagement: 9,
      notes:
        'Strong patient management integration via direct connectors; Google/Microsoft used for calendar mirroring and staff notifications.',
    },
    implementationEffort: 'Medium',
    pricingBand: '$$',
    strengths: [
      'Purpose-built for the scheduling workflow — strong fit out of the box.',
      'Configurable approval thresholds balance automation with oversight.',
      'Integrates natively with common patient management systems.',
    ],
    risks: [
      'Automated scheduling decisions need careful scope definition to avoid surprises.',
      'Contact information handling must be reviewed against the clinic’s privacy posture.',
      'Parent-facing message templates require clinical-voice review before launch.',
    ],
    openQuestions: [
      'What is the fallback when the patient management integration drops?',
      'Can the approval threshold be set conservatively at launch and relaxed over time?',
      'How are message templates versioned and re-approved after changes?',
    ],
    scores: {
      privacy: 7,
      auditability: 8,
      humanOversight: 8,
      easeOfImplementation: 7,
      workflowFit: 9,
      scalability: 8,
      costEfficiency: 7,
      adoptionRisk: 8,
    },
  },
  {
    id: 'beacon-inbox',
    archetype: 'Inbox triage specialist',
    name: 'Beacon Inbox',
    tagline: 'Classifies, summarizes, and prioritizes inbound clinic email.',
    category: 'Inbox triage specialist',
    primaryUseCase:
      'Read inbound email and web-form submissions, classify intent, draft an internal summary for staff, and propose a next action — never auto-sending to parents.',
    deploymentModel: 'Embedded in existing suite',
    dataHandling:
      'Runs within the mailbox provider’s tenant; message content does not leave that boundary. Metadata-only telemetry sent to the vendor.',
    auditLogging:
      'Actions visible in the mailbox provider’s native audit log; additional vendor-side classification logs retained 60 days.',
    humanApproval:
      'All outbound drafts require staff send; nothing is auto-sent. Classifications are advisory.',
    accessControls:
      'Inherits mailbox provider access model; no separate identity store.',
    integrationFit: {
      googleWorkspace: 9,
      microsoft365: 9,
      patientManagement: 3,
      notes:
        'Deep fit with the mailbox provider. Does not integrate directly with patient management; summaries must be copied manually where needed.',
    },
    implementationEffort: 'Low',
    pricingBand: '$',
    strengths: [
      'Data stays within the existing mailbox tenant, which simplifies the privacy posture.',
      'Short implementation path — no new identity system or integration to stand up.',
      'Advisory-only by default; no autonomous outbound messages.',
    ],
    risks: [
      'Tied to one mailbox provider — switching costs if the clinic changes email platforms.',
      'Classifications can drift; needs a periodic review loop.',
      'Does not help with anything past the mailbox — scope is intentionally narrow.',
    ],
    openQuestions: [
      'How are false classifications reported and retrained?',
      'Can the classification log retention be extended?',
      'What happens to summaries if a message is deleted from the mailbox?',
    ],
    scores: {
      privacy: 8,
      auditability: 7,
      humanOversight: 9,
      easeOfImplementation: 9,
      workflowFit: 8,
      scalability: 6,
      costEfficiency: 8,
      adoptionRisk: 8,
    },
  },
];
