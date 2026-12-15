import type { CaseStudy } from './types';

export const thirdpartyIntegrationMarketplace: CaseStudy = {
  state: 'approved',
  problem:
    'An insurance platform already had a config-driven framework for connecting third-party APIs: a new integration is rows of configuration, not new code. The harder problem came after it existed. How do you keep adding integrations quickly, ship each release without breaking the ones already live, scale the count without scaling the team, and adopt AI in a way that speeds the work up without letting unreviewed output reach production? The answer was to treat the framework as a fixed base and build a layer of tooling, AI assistance and release discipline on top of it, never around it.',
  constraints: [
    'The framework is the contract. Enhancements may generate, validate or package configuration, but never add integration-specific code to the platform.',
    'Live integrations must not be disturbed by a new one: every change is isolated to what was newly configured.',
    'Configuration changes are additive and date-effective, so history is preserved and a release is reviewable as a set of changes.',
    'Production behaviour is the source of truth. Anything AI-generated has to be proven against it before it ships.',
    'Analysts, not only developers, need to be able to onboard an integration.',
  ],
  approach: [
    'Keep the base stable and event-first. The framework is keyed by platform event, not by integration, so an integration is rows attached to an event and nothing in the rules or workflow names a specific one.',
    'Add a tooling layer on top: a self-service workbench where analysts configure endpoints, authentication, field mappings and JSONata transformations step by step, with live API testing, instead of waiting on a developer.',
    'Add an AI layer on top of the tooling: AI assistance for suggesting, explaining and fixing JSONata mappings, code generation for the bulk field mapping work against a data structure of 5,500+ JSON paths, and Claude Code working from knowledge bases, skills and read-only research subagents that encode how the framework actually behaves.',
    'Put deterministic checks between AI output and production: an expression validator running the same JSONata library version and preamble as the production engine, path validation of request expressions against the canonical request hierarchy, and value-map comparison against the database.',
    'Package each release as a reviewable, versioned set of additive configuration changes, so shipping an integration is a controlled promotion instead of a hand-edited deployment.',
  ],
  keyDecisions: [
    {
      decision: 'Build on the framework; do not fork it',
      rationale:
        'Every enhancement produces or checks configuration. Because nothing integration-specific enters the platform, a faster workflow never costs reliability and the framework stays usable for every integration at once.',
    },
    {
      decision: 'AI proposes, deterministic checks decide',
      rationale:
        'AI is used where it saves the most time (drafting mappings, explaining expressions, bulk field mapping). Nothing it produces is trusted until the validator, path checks and database comparison pass, so speed from AI does not become risk in production.',
    },
    {
      decision: 'Give the AI the framework\'s knowledge, not just a prompt',
      rationale:
        'Knowledge bases and skills that capture the conventions, known failure patterns and data shapes let Claude Code reason about a large legacy codebase accurately from the start of a session, instead of being re-briefed each time.',
    },
    {
      decision: 'Fix problems in configuration, not in the engine',
      rationale:
        'When an audit of one integration\'s expressions found recurring bug patterns, the fix was applied to the configuration rows, not the shared engine. The common engine stays untouched, so one integration\'s fix cannot regress another.',
    },
    {
      decision: 'Additive versioning and versioned release packages',
      rationale:
        'Insert the new row and deactivate the old one, and cut each release from a clean baseline. History is kept, changes are reviewable as a unit, and a release is a promotion through staged environments rather than an in-place edit.',
    },
  ],
  outcomes: [
    { metric: '4', label: 'third-party integrations live in production on the framework' },
    { metric: 'Days → hours', label: 'new integration onboarding time, after moving from file-based mapping to JSONata configuration' },
  ],
  architectureNotes:
    'The existing framework sits at the centre and does not change when integrations are added. Around it: self-service tools for analysts, an AI-assisted authoring layer, automated checks that gate AI output, versioned release packages, and the live integrations they ship. Everything in the outer layers reads and writes configuration, so adding or releasing an integration never touches platform code.',
  learnings: [
    'AI is only as good as the context it is given. Knowledge bases and skills turned it from a generic assistant into one that follows the framework\'s conventions.',
    'Validators catch syntax and structure, not runtime behaviour. A real event run against the live flow is still the final check, so the checks narrow risk without replacing testing.',
    'Without end-to-end tooling, developers drift back to custom code. The framework scales only as far as its tooling is complete.',
    'Fixing at the configuration layer keeps releases small and reversible, which is what makes releasing often feel safe.',
  ],
  diagram: {
    nodes: [
      { id: 'framework', label: 'Existing framework' },
      { id: 'tools', label: 'Self-service tools' },
      { id: 'ai', label: 'AI-assisted authoring' },
      { id: 'checks', label: 'Automated checks' },
      { id: 'release', label: 'Versioned release' },
      { id: 'live', label: 'Live integrations' },
    ],
    edges: [
      { from: 'framework', to: 'tools' },
      { from: 'tools', to: 'ai' },
      { from: 'ai', to: 'checks' },
      { from: 'checks', to: 'release' },
      { from: 'release', to: 'live' },
      { from: 'live', to: 'framework', dashed: true },
    ],
  },
  todos: [
    'TODO(charan): "Days → hours" and "4 live integrations" are existing site claims; confirm they are current (notes suggest 5 integrations may be live).',
    'TODO(charan): The AI-assist features (suggest/explain/fix) come from the site\'s own copy about the mapping tool; confirm they are in the tool you want described here.',
    'TODO(charan): Do you want any release-speed or release-count figure here? None is claimed; I have no verified number.',
    'TODO(charan): Is it fine to say releases are "promoted through staged environments" without naming them?',
    'TODO(charan): Any part of the knowledge-base/skills description your employer considers confidential?',
  ],
};
