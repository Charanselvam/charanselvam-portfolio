import type { CaseStudy } from './types';

export const agenticCarrierIntegrationBuilder: CaseStudy = {
  state: 'approved',
  problem:
    'Adding an integration used to mean hand-authoring workflow files, rules, fifteen to twenty database scripts across several tables, binary mapping archives that needed a desktop tool, and per-integration value tables, and no two integrations shared the same set of operations. The goal was to bring onboarding down to about a week by having agents generate those artifacts from inputs an analyst provides, while engineers keep reviewing what ships. This is a design, not a shipped product, and the interesting part is how the design changed when the platform underneath it improved.',
  constraints: [
    'Analysts provide confirmed mappings only. The tool never guesses a business mapping or scores its own confidence.',
    'Build-time only: nothing generated changes runtime behaviour, and engineers review every artifact before it is committed.',
    'Generated configuration has to satisfy completeness rules (for example, every operation needs its full set of mode rows) and those rules are enforced by a gate, not by good intentions.',
    'Read-only access to configuration at generation time, only to find the next available identifiers. Credentials are never generated.',
    'Anything with no equivalent on the platform becomes an explicit TODO for an engineer, never an invented value.',
  ],
  approach: [
    'Define the human contract first: the third-party API\'s own collection (operations, endpoints, authentication, example payloads) plus a two-sheet mapping workbook, one sheet of confirmed field mappings and one of confirmed value translations.',
    'A coordinator agent parses the collection into a single internal operation manifest and fans out to specialist agents in parallel.',
    'Each specialist owns one output type: mapping artifacts, rules, workflow definitions, or configuration SQL. None of them touches another\'s output.',
    'A separate validation agent runs last. It auto-fixes mechanical defects (formatting, a mistyped content type, a wrong owner value) and blocks on structural ones (missing required rows, mismatched process identifiers, malformed version strings), then writes a report.',
    'The output is a reviewable package: generated files, a TODO list of excluded fields, and the validation report. Nothing is applied automatically.',
    'Where generation was still needed, the same ideas were built as Claude Code skills: a plan stage that ends in a human confirmation gate, then artifact generation driven by a machine-readable task-state file as the source of truth, then an exception-handling review with sign-off.',
  ],
  keyDecisions: [
    {
      decision: 'Confirmed mappings only; domain knowledge stays with analysts',
      rationale:
        'Mapping a business field to an API field is a judgement the analyst owns. Letting an AI guess it would have made fast output unreliable. The tool does the mechanical work around confirmed decisions.',
    },
    {
      decision: 'One agent per artifact type, and a separate agent to verify',
      rationale:
        'Separating generation from verification keeps each agent small and testable, and means the checker is not the author marking its own work. This is the same principle as validators that gate AI output elsewhere in the pipeline.',
    },
    {
      decision: 'Auto-fix the mechanical, block on the structural',
      rationale:
        'A fix that cannot change meaning (whitespace, a typo in a constant) is safe to apply. A missing or mismatched structure needs a person, so the pipeline stops and reports rather than papering over it.',
    },
    {
      decision: 'Keep the engineer review gate',
      rationale:
        'Generated output is a proposal. Faster generation must not become a faster way to ship an unreviewed change.',
    },
    {
      decision: 'Drive long generation from a state file, not from prose',
      rationale:
        'In the skill-based version the task-state file is the contract and the readable plan is only a view of it. That prevents an assistant skipping steps on a long task, because the next step is blocked until the previous one is verified.',
    },
    {
      decision: 'Let the design shrink when the platform improved',
      rationale:
        'As the framework became event-first and configuration-driven, with JSONata for mapping and one generic workflow, per-integration workflow, rules and mapping-archive generation stopped earning its place. What survived is the contract, the gated generation and the validation, which now live in the workbench, the JSONata tooling and the release path.',
    },
  ],
  outcomes: [],
  architectureNotes:
    'Analyst inputs go to a coordinator, which fans out to specialist agents, then a validation agent, then engineer review, then a normal versioned release. The dashed path is review feedback returning to the agents. Status: the original multi-agent design is a specification; the gated-generation ideas exist as skills; much of the rest was absorbed by the configuration-driven framework.',
  learnings: [
    'Re-check a design against the platform it targets. Ours got smaller because the platform got better, and saying so is better than defending the original plan.',
    'Separate generating from verifying, and gate on rules a machine can check.',
    'Specify the human contract precisely: what the analyst provides, what the engineer reviews. Ambiguity there causes the most rework.',
    'For long AI-driven tasks, keep the plan in a machine-readable state file that gates each step.',
    'Be explicit about status. A design and a shipped system should never be described in the same voice.',
  ],
  diagram: {
    nodes: [
      { id: 'inputs', label: 'Analyst inputs' },
      { id: 'coordinator', label: 'Coordinator' },
      { id: 'specialists', label: 'Specialist agents' },
      { id: 'validation', label: 'Validation agent' },
      { id: 'review', label: 'Engineer review' },
      { id: 'release', label: 'Versioned release' },
    ],
    edges: [
      { from: 'inputs', to: 'coordinator' },
      { from: 'coordinator', to: 'specialists' },
      { from: 'specialists', to: 'validation' },
      { from: 'validation', to: 'review' },
      { from: 'review', to: 'release' },
      { from: 'review', to: 'specialists', dashed: true },
    ],
  },
  todos: [
    'TODO(charan): This page is built from the August design spec. My inference is that per-integration workflow, rules and mapping-archive generation was superseded by the config-driven framework. Please confirm, since I could not verify that the builder was formally shelved.',
    'TODO(charan): Do you want the one-week onboarding target stated? It is a goal in the spec, not a result.',
    'TODO(charan): The plan / generate / review skills are described from their own definitions. Confirm they are in real use and fine to mention.',
    'TODO(charan): I updated the project card description and chat context to say the design narrowed. Confirm you are happy with that wording on the public card.',
    'TODO(charan): No outcomes are claimed, deliberately. Add one only if you have a real, verified result.',
  ],
};
