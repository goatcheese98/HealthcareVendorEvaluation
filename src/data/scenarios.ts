import type { Scenario } from '../types';

export const SCENARIOS: Scenario[] = [
  {
    key: 'inboxTriage',
    name: 'Administrative inbox triage',
    shortLabel: 'Inbox triage',
    description:
      'Sort, summarize, and prioritize incoming email and web-form messages from parents — booking requests, post-visit questions, insurance paperwork — before a staff member responds.',
    rationale:
      'Outputs are staff-facing, not parent-facing, so oversight and workflow fit matter most. Privacy still weighs heavily since inbound messages often contain identifying details.',
    defaultWeights: {
      privacy: 9,
      auditability: 7,
      humanOversight: 8,
      easeOfImplementation: 7,
      workflowFit: 9,
      scalability: 5,
      costEfficiency: 6,
      adoptionRisk: 7,
    },
  },
  {
    key: 'patientCommunication',
    name: 'Parent-facing communication drafting',
    shortLabel: 'Communication',
    description:
      'Draft reminders, post-visit follow-ups, and pre-appointment prep messages for staff to review before sending to parents and caregivers.',
    rationale:
      'Parent-facing content is the highest-trust surface in a pediatric practice. Privacy, oversight, and auditability all dominate; staff adoption is critical because friction kills consistency.',
    defaultWeights: {
      privacy: 10,
      auditability: 8,
      humanOversight: 10,
      easeOfImplementation: 6,
      workflowFit: 8,
      scalability: 5,
      costEfficiency: 5,
      adoptionRisk: 8,
    },
  },
  {
    key: 'documentation',
    name: 'Post-visit documentation support',
    shortLabel: 'Documentation',
    description:
      'Assist staff with structuring post-visit summaries, referral letters, and internal notes — never as the final record, always as a draft for clinician review.',
    rationale:
      'Touches clinical records, so privacy and auditability are non-negotiable. Human oversight is foundational: no draft should become a record without review.',
    defaultWeights: {
      privacy: 10,
      auditability: 10,
      humanOversight: 10,
      easeOfImplementation: 5,
      workflowFit: 8,
      scalability: 6,
      costEfficiency: 4,
      adoptionRisk: 7,
    },
  },
  {
    key: 'scheduling',
    name: 'Scheduling assistance',
    shortLabel: 'Scheduling',
    description:
      'Help staff handle booking requests, reschedules, and recall reminders — suggest slots, detect conflicts, and flag cases that need a human call-back.',
    rationale:
      'Lower clinical sensitivity than documentation, higher operational load. Workflow fit and ease of implementation matter more than exhaustive audit trails, though privacy stays non-trivial.',
    defaultWeights: {
      privacy: 7,
      auditability: 6,
      humanOversight: 7,
      easeOfImplementation: 9,
      workflowFit: 10,
      scalability: 8,
      costEfficiency: 8,
      adoptionRisk: 8,
    },
  },
  {
    key: 'internalSop',
    name: 'Internal SOP & knowledge assistant',
    shortLabel: 'Internal knowledge',
    description:
      'A staff-only assistant that answers questions against internal SOPs, onboarding materials, and training documents — no patient data in scope.',
    rationale:
      'Staff-facing only with no patient data, so the privacy bar is structural rather than per-message. Workflow fit, adoption, and implementation ease carry the most weight.',
    defaultWeights: {
      privacy: 6,
      auditability: 5,
      humanOversight: 5,
      easeOfImplementation: 9,
      workflowFit: 9,
      scalability: 7,
      costEfficiency: 8,
      adoptionRisk: 9,
    },
  },
];

export const SCENARIO_BY_KEY = SCENARIOS.reduce<Record<string, Scenario>>((acc, s) => {
  acc[s.key] = s;
  return acc;
}, {});
