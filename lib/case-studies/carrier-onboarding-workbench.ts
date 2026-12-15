import type { CaseStudy } from './types';

export const carrierOnboardingWorkbench: CaseStudy = {
  state: 'approved',
  problem:
    'The integration framework made a new integration a matter of configuration, but doing that configuration still needed someone fluent in the config tables, JSONata and release SQL. Analysts waited on developers, hand-written expressions were an easy place for mistakes, and nobody could easily see what an already-deployed expression actually mapped. The goal: let an analyst take an API from its own collection to release-ready configuration without writing an expression or a line of SQL, using the framework exactly as it is.',
  constraints: [
    'The tool writes by the framework\'s rules: additive versions, owner scoping, active flags and effective dates. It does not invent its own data model.',
    'Analysts should never type a source path or see JSONata. The tool has to make the right path the easy path.',
    'Everything must be testable before it is saved, without deploying anything to the platform.',
    'Credentials are entered masked and never appear in plain text in exported SQL.',
    'First version covers linear call sequences only. Branching and conditional flows are out of scope.',
  ],
  approach: [
    'Guide the analyst through nine steps: start from the API\'s own collection or from an existing service loaded from the database, define the service, choose its operations, map fields, configure authentication, set the call sequence, translate values, test, and save.',
    'Map apple-to-apple against the platform\'s own data structure. The analyst browses a tree of the platform fields and picks a source for each target field instead of typing paths.',
    'Compile the JSONata under the hood from the approved mapping, so the expression stays an implementation detail unless a power user opens it.',
    'Test before anything is saved: evaluate the generated expression inline and call the third-party API directly, with no platform deployment in the loop.',
    'Save as release-ready, additive configuration, exported as SQL for the normal versioned release path, with credentials kept out of the exported text.',
    'Close the loop in reverse: a deterministic parser reads deployed expressions back into a one-to-one mapping table, so existing configuration can be reviewed the same way.',
  ],
  keyDecisions: [
    {
      decision: 'Map against the platform data structure; never ask for a path',
      rationale:
        'Wrong source paths are the most common way a mapping goes wrong. Letting analysts pick from the real structure removes that class of error at the source, the same way the automated checks later in the pipeline guard against it.',
    },
    {
      decision: 'Generate the expression from the mapping, not the other way around',
      rationale:
        'The mapping is what the analyst understands and approves. The expression is derived, consistent and validated, and it keeps working as the interface for power users and AI assistance.',
    },
    {
      decision: 'Test inline before saving, with no platform dependency',
      rationale:
        'Fast feedback is the whole point. Evaluating the expression and calling the API directly gives a result in seconds, before any row is written, so a bad mapping never reaches configuration.',
    },
    {
      decision: 'Write through the framework\'s own conventions and release path',
      rationale:
        'Additive versions and a SQL export fit straight into the existing review and promotion process. The tool speeds up authoring without creating a second, riskier way to change production configuration.',
    },
    {
      decision: 'Build the reverse parser, and validate it against real deployed expressions',
      rationale:
        'A viewer is only useful if it is faithful. An early version under-reported a real deployed expression by more than half because it treated merged and joined objects as one opaque value. It was fixed and covered by tests built from the real expression.',
    },
    {
      decision: 'Choose the frontend for where it has to live next',
      rationale:
        'The tool was built so it can later be embedded in the platform\'s own configuration tool, which shaped the choice of UI framework more than the first release did.',
    },
  ],
  outcomes: [
    { metric: '9', label: 'guided steps from API collection to release-ready configuration' },
  ],
  architectureNotes:
    'The workbench sits entirely on top of the framework. It takes an API collection (or an existing service) as input, drives a guided mapping UI, generates JSONata, tests it live, and emits additive configuration as release SQL. The dashed path is the reverse direction: deployed configuration is parsed back into the same mapping view so what is live can be reviewed as easily as what is new.',
  learnings: [
    'Tooling is what makes a config-driven framework usable by the people it was meant for. Without it, work drifts back to developers.',
    'Validate any viewer or parser against real production inputs, not fixtures written from the same assumption as the code.',
    'Make the safe path the easy path: picking from a real structure beats checking typed paths afterwards.',
    'Keep the first version narrow. Linear flows shipped; branching can wait until it is actually needed.',
  ],
  diagram: {
    nodes: [
      { id: 'collection', label: 'API collection' },
      { id: 'mapping', label: 'Guided mapping' },
      { id: 'jsonata', label: 'Generated JSONata' },
      { id: 'test', label: 'Live test' },
      { id: 'sql', label: 'Release SQL' },
      { id: 'config', label: 'Framework config' },
    ],
    edges: [
      { from: 'collection', to: 'mapping' },
      { from: 'mapping', to: 'jsonata' },
      { from: 'jsonata', to: 'test' },
      { from: 'test', to: 'sql' },
      { from: 'sql', to: 'config' },
      { from: 'config', to: 'mapping', dashed: true },
    ],
  },
  todos: [
    'TODO(charan): The site card for this project says "FastAPI"; the current 9-step tool looks Next.js-based (inferred from pages/api and a .next build). Which is right? I named no stack in the text.',
    'TODO(charan): Does "start from the API\'s own collection" (Postman import) work today? Notes from late October listed it as a gap, but Step 1 is an upload step.',
    'TODO(charan): The site says AI assist (suggest/explain/fix) lives in the mapping tool. I left AI assist out of this page; add it if it is in the current Workbench.',
    'TODO(charan): The "under-reported by more than half" figure is from one deployed expression (56 rows shown vs 120 real). OK to describe without the numbers?',
    'TODO(charan): Do you want an adoption number (analysts using it, integrations onboarded through it)? None is claimed.',
  ],
};
