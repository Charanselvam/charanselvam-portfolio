import type { CaseStudy } from './types';

export const aiDocumentExtractor: CaseStudy = {
  state: 'approved',
  problem:
    'Customers send spreadsheets in different layouts. A parser keyed to fixed row and column positions breaks the moment a layout changes, and a previous AI-based implementation was failing on about 30% of files. The goal was a service that accepts any Excel layout and returns consistent structured data a downstream system can rely on, without per-customer configuration and without touching the core system it feeds.',
  constraints: [
    'Any layout must work: different headers, merged cells and column orders, with no per-customer set-up.',
    'The output has to be a consistent JSON shape, because a downstream system depends on it.',
    'It must sit beside the existing production system as a separate service, without changes to that system\'s internals.',
    'It has to deploy like the platform\'s other services, as a container, with secrets supplied through the environment and never in code.',
    'Model output cannot be trusted by default. It has to be checked before it reaches a database.',
  ],
  approach: [
    'Expose a small REST service that accepts an .xlsx upload, with an interactive API contract so callers can try it.',
    'Read the workbook with a standard Java library and flatten its contents to plain text. Deterministic code handles file parsing; the model is used only where meaning has to be interpreted.',
    'Send that text to Gemini with an engineered prompt that defines the target JSON shape and tells the model how to handle inconsistent headers and merged cells. The model interprets structure by meaning, not by position.',
    'Validate the returned JSON before it goes anywhere downstream.',
    'Package the service as a container with a compose file. The API key comes from an environment variable, with an example env file checked in instead of a real one.',
  ],
  keyDecisions: [
    {
      decision: 'Interpret by meaning, not position',
      rationale:
        'Position-based parsing needs the exact layout up front, and real customer files never agree on one. A model that understands that a column is a premium or a limit survives layout changes that break fixed indices.',
    },
    {
      decision: 'Keep AI to the narrowest job',
      rationale:
        'Reading the file stays deterministic. Only the interpretation step uses the model, which keeps the AI surface small, the cost low and the failures easy to localise.',
    },
    {
      decision: 'Engineered prompt plus validation, not prompt alone',
      rationale:
        'A good prompt makes wrong output rare; validation makes it harmless. The model\'s answer is treated as a proposal until it passes the checks, the same rule used for AI output elsewhere in the platform.',
    },
    {
      decision: 'A separate service beside the system, not changes inside it',
      rationale:
        'Treating the existing system as a data consumer meant AI could be added without touching its internals, which kept the change reversible and the blast radius small.',
    },
    {
      decision: 'Container and environment-supplied secrets from day one',
      rationale:
        'It deploys the same way as the rest of the platform, and nothing sensitive lives in the repository.',
    },
  ],
  outcomes: [
    { metric: '30% → near zero', label: 'file parsing failures after replacing the previous implementation' },
  ],
  architectureNotes:
    'A caller uploads an Excel file to the REST endpoint. A standard library reads it into plain text, the model interprets it into the agreed JSON shape under an engineered prompt, a validation step checks the result, and only then is it handed to the downstream system. The service is a container beside the core system, not part of it.',
  learnings: [
    'Use a model where input varies and rules break, and keep deterministic code for everything else.',
    'Never trust model output because it is usually right. Validate it before it reaches a database.',
    'Measure the failure rate first. A 30% failure rate turns "better" into a number you can check.',
    'A separate service is the cheapest way to add AI to a legacy system without touching it.',
    'Keep keys out of code from the first commit, not after the first scare.',
  ],
  diagram: {
    nodes: [
      { id: 'endpoint', label: 'REST upload' },
      { id: 'reader', label: 'Read workbook' },
      { id: 'model', label: 'Gemini + prompt' },
      { id: 'validate', label: 'Validate JSON' },
      { id: 'json', label: 'Structured JSON' },
      { id: 'downstream', label: 'Downstream system' },
    ],
    edges: [
      { from: 'endpoint', to: 'reader' },
      { from: 'reader', to: 'model' },
      { from: 'model', to: 'validate' },
      { from: 'validate', to: 'json' },
      { from: 'json', to: 'downstream' },
    ],
  },
  todos: [
    'TODO(charan): The public repo was created in May 2026, but the card says 2024 and the resume says 2025. Is the public repo the production service or a clean re-implementation? The page describes the approach and states the production claims from your site copy.',
    'TODO(charan): The chat context said this was built with Python; the README and resume say Java and Spring Boot. I corrected the chat context. Please confirm.',
    'TODO(charan): "30% to near zero" is an existing site claim. How was it measured (files over what period)? A line on that would strengthen the page.',
    'TODO(charan): The validation step and the merged-cell prompt handling come from your site copy, not the public README. Confirm they are in the production service.',
    'TODO(charan): Do you want the original provider named (the page says "a previous AI-based implementation")? The site names it, so I can too.',
  ],
};
