import type { CaseStudy } from './types';

export const jsonataExpressionToolkit: CaseStudy = {
  state: 'approved',
  problem:
    'In a config-driven integration framework, JSONata expressions are the one place configuration behaves like code, but there is no compiler. A typo, a wrong source path or a changed data shape fails quietly at runtime, often as a wrong value rather than an error. Expressions also drift between files and the database, one data-model change can hit many integrations at once, and AI-assisted authoring makes expressions faster to write and easier to get subtly wrong. The goal was to catch problems before a live integration does, without changing the framework or its engine.',
  constraints: [
    'The checks must match production. A lookalike engine that disagrees with the real one is worse than no check.',
    'The deployed database is the source of truth. Files on disk drift from it and cannot be trusted by themselves.',
    'Fixes go into configuration, never into the shared engine, so one integration\'s fix cannot affect another.',
    'The tooling is read-only against configuration. Changes still travel through the normal versioned release path.',
    'Static checks cannot prove runtime behaviour, so they must say what they cannot prove instead of claiming certainty.',
  ],
  approach: [
    'Validate syntax locally in seconds on the same JSONata library version and the same wrapping (the production preamble) as the production engine.',
    'Check every source path an expression reads against a real request sample and the platform data models, reporting each path as OK, empty, in the model only, or suspect, plus lints for known bad patterns such as missing fallback values.',
    'Always pull the deployed expression from the database and verify a checksum of the saved snapshot against the database before analysing it, so nothing is validated from a stale file.',
    'Roll results up across every integration into reviewable matrices: which canonical paths each API reads, a one-to-one field mapping per API, and a value-map comparison, delivered as Markdown for review first and Excel only after.',
    'Encode what is learned into Claude Code skills (contexts, contracts, null-safety rules, a pre-flight checklist, an anti-pattern table, fix recipes) so AI-assisted authoring starts from the framework\'s rules instead of rediscovering them.',
    'Keep a real event run against the live flow as the final gate, after the static checks narrow the risk.',
  ],
  keyDecisions: [
    {
      decision: 'Validate on the production engine, not a lookalike',
      rationale:
        'The validator wraps expressions exactly as production does and uses the same library version, so a pass locally means a pass in the engine. The cost is honest: the wrapper has to be kept in step with the engine\'s preamble, and that maintenance note is written down.',
    },
    {
      decision: '"Suspect" is a status, not a verdict',
      rationale:
        'The data models are not exhaustive: real requests carry keys the model lacks. So an unknown path is flagged for a person to verify rather than declared wrong. Honest uncertainty keeps reviewers trusting the output.',
    },
    {
      decision: 'Prove the checks can fail',
      rationale:
        'A check that has never failed proves nothing. The tests feed known-bad inputs and confirm they are caught, and snapshots are verified against the database by checksum, so the validator can never quietly examine the wrong thing.',
    },
    {
      decision: 'Fix in configuration, never in the engine',
      rationale:
        'An audit found that a data-model change, with coverage values becoming objects instead of plain numbers, made a numeric helper return nothing. Amounts would silently go out as zero. The fix was a configuration update rather than an engine change, because hard-coding the data shape in the engine would have tied the platform to it and forced a build and deploy for every future change.',
    },
    {
      decision: 'Review in Markdown before building Excel',
      rationale:
        'Analysts review a diff-friendly text version first. Changes there are cheap, and the Excel version is generated only once the content is agreed.',
    },
    {
      decision: 'Every bug becomes a rule',
      rationale:
        'Each confirmed failure pattern is turned into a lint, a checklist item or a skill rule, so the same mistake is caught automatically the next time, by a person or by AI.',
    },
  ],
  outcomes: [
    { metric: '66 / 66', label: 'value maps confirmed identical between the inspector view and the database' },
    { metric: '5,500+', label: 'JSON paths in the platform data structure that expressions are validated against' },
  ],
  architectureNotes:
    'Authoring, by a person or with AI help and skills, feeds a syntax check on the production engine, then a path check against real data and models, then cross-API matrix review, then a live event test, then a normal versioned release. The dashed path is feedback: every confirmed bug is fed back into the skills and lints, so authoring starts closer to correct each time.',
  learnings: [
    'Configuration that contains logic needs the same discipline as code: a compiler-like check, tests and review.',
    'The most dangerous failures are silent. A data-shape change produced wrong values, not errors, which is why path and value checks matter more than syntax checks.',
    'Files drift from the database. Verify against what is deployed, with a checksum, before drawing conclusions.',
    'Static checks narrow risk; they do not replace a real run. Say so in the tool\'s output.',
    'Capture each lesson as an automated rule. Knowledge held only in someone\'s head does not scale to more integrations or more authors.',
  ],
  diagram: {
    nodes: [
      { id: 'authoring', label: 'Authoring + skills' },
      { id: 'syntax', label: 'Syntax check' },
      { id: 'paths', label: 'Path check' },
      { id: 'matrix', label: 'Matrix review' },
      { id: 'live', label: 'Live event test' },
      { id: 'release', label: 'Versioned release' },
    ],
    edges: [
      { from: 'authoring', to: 'syntax' },
      { from: 'syntax', to: 'paths' },
      { from: 'paths', to: 'matrix' },
      { from: 'matrix', to: 'live' },
      { from: 'live', to: 'release' },
      { from: 'release', to: 'authoring', dashed: true },
    ],
  },
  todos: [
    'TODO(charan): The "66 / 66" value-map result is from the December matrix work (one product, one owner). OK to publish, and is it still current?',
    'TODO(charan): The silent-zero story comes from an audit in November. Did it reach live traffic, or was it caught beforehand? I wrote it as "an audit found".',
    'TODO(charan): The validator and matrices are committed locally only (not pushed). Do you plan a generic public version? Until then this page cannot link code.',
    'TODO(charan): Is it fine to mention checking against real request samples? No customer data is named or shown.',
    'TODO(charan): Do you want a count of integrations or expressions covered? None is claimed.',
  ],
};
