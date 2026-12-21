export interface DiagramNode {
  id: string;
  label: string;
}

export interface DiagramEdge {
  from: string;
  to: string;
  dashed?: boolean;
}

export interface CaseStudy {
  /** Only 'approved' studies are public. Drafts render in dev only. */
  state: 'draft' | 'approved';
  problem: string;
  constraints: string[];
  approach: string[];
  keyDecisions: { decision: string; rationale: string }[];
  outcomes: { metric: string; label: string }[];
  architectureNotes: string;
  learnings: string[];
  diagram: { nodes: DiagramNode[]; edges: DiagramEdge[] };
  /** Open questions for Charan. Never rendered. */
  todos?: string[];
}
