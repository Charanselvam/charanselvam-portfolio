import type { CaseStudy } from './types';

export const thirdpartyIntegrationMarketplace: CaseStudy = {
  state: 'draft',
  problem:
    'Every new third-party API an insurance platform connects to (rating engines, document services, data providers) used to mean custom workflow and rule changes in a Java codebase. That does not scale when the goal is to add integrations quickly, and it breaks a core platform rule: customers get configured solutions, not one-off code. The question was how to turn "add an integration" from a development task into a data-entry task.',
  constraints: [
    'Multi-tenant platform: configuration is shared reference data, transactions live in isolated tenant databases.',
    'No per-customer custom code. Integrations had to be expressible as configuration.',
    'The production schema was the source of truth. The design had to work with the tables that already existed there, not an idealised model.',
    'Config changes are additive and date-effective: history stays intact, so nothing is edited in place.',
    'A new integration must be invisible to every other integration, and testing scope must stay limited to what was newly configured.',
  ],
  approach: [
    'Key the framework by platform event, not by integration. Events (a quote, a bind, a cancellation) are stable; integrations come and go and are just rows attached to an event.',
    'Store everything an integration needs as configuration: endpoint and method, headers template, authentication flow, request and response transformations written in JSONata, value translation maps, and per-owner settings.',
    'Run one generic workflow sub-process that loops over the ordered configuration rows for an event, with a fail-fast gate, so multi-call integrations (fetch a token, call the API, poll for a result) need no workflow change.',
    'Split the rules layer into small stages: resolve integration context, fetch configuration, build authentication and headers, build the request through JSONata, invoke, map the response back.',
    'Model authentication as data too: basic auth, token exchange through an auth service, inline login, and signed-assertion bearer flows are all configuration variants.',
  ],
  keyDecisions: [
    {
      decision: 'Event-first instead of integration-first',
      rationale:
        'A stable set of events lets one sprint cover one event across all integrations. It also bounds testing: adding an integration only requires testing the events it was configured for.',
    },
    {
      decision: 'Two proper columns for transaction type and call sequence, not overloaded existing columns',
      rationale:
        'Reusing a priority column or a file-path column looked free but both were already in use for other purposes (the latter held retry settings). Two explicit columns cost one small migration and avoid a fragile convention.',
    },
    {
      decision: 'Align to the production schema, delete the dependency on tables that only existed in design',
      rationale:
        'An earlier version relied on routing and hierarchy tables that production did not have. Rewriting the early rule stages to read what production actually had removed an entire class of "works locally, fails live" failures.',
    },
    {
      decision: 'JSONata for field mapping, stored in configuration',
      rationale:
        'Transformations stay editable by analysts, testable in isolation, and versioned like any other config row. It replaced a file-based mapping approach that needed a developer for every change.',
    },
    {
      decision: 'Additive versioning: insert the new row, deactivate the old one',
      rationale:
        'Preserves history and lets a future-dated change be scheduled. Updating rows in place would have destroyed the audit trail and made rollback guesswork.',
    },
  ],
  outcomes: [
    { metric: '4', label: 'third-party integrations live in production on the framework' },
    { metric: 'Days → hours', label: 'new integration onboarding time, after moving from file-based mapping to JSONata configuration' },
  ],
  architectureNotes:
    'A platform event enters the rules layer, which resolves the integration context and reads its configuration. The workflow sub-process iterates the ordered configuration rows, using the JSONata engine to build each request and parse each response, and calls the third-party API. Because every integration-specific value lives in configuration, nothing in the rules or workflow names an individual integration.',
  learnings: [
    'Without an end-to-end UI, developers drift back to custom code. The framework is only as adopted as its tooling is complete, which is what led to the self-service onboarding workbench.',
    'Stabilise the events first. Integrations are the volatile part; building around them couples the design to the wrong axis.',
    'Validate a design against the production schema early. Differences between design and production surface late and expensively.',
  ],
  diagram: {
    nodes: [
      { id: 'event', label: 'Platform event' },
      { id: 'rules', label: 'Rules stages' },
      { id: 'config', label: 'Config tables' },
      { id: 'flow', label: 'Workflow loop' },
      { id: 'jsonata', label: 'JSONata engine' },
      { id: 'api', label: 'Third-party API' },
    ],
    edges: [
      { from: 'event', to: 'rules' },
      { from: 'rules', to: 'config' },
      { from: 'rules', to: 'flow' },
      { from: 'flow', to: 'jsonata' },
      { from: 'flow', to: 'api' },
      { from: 'jsonata', to: 'config', dashed: true },
    ],
  },
  todos: [
    'TODO(charan): Confirm "Days → hours" wording is the number you want public (existing site claim, source unverified here).',
    'TODO(charan): Is "4 live integrations" still accurate? Session notes suggest 5 integrations exist.',
    'TODO(charan): OK to mention the goal of scaling to many integrations in months? Omitted for now.',
    'TODO(charan): OK to describe authentication variants (basic, token exchange, signed-assertion bearer)?',
    'TODO(charan): Anything here your employer considers confidential about platform internals?',
  ],
};
