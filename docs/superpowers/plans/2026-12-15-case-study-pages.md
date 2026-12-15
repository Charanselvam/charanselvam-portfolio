# Case-Study Pages Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add `/projects/[slug]` case-study pages for internal tools, gated per page by Charan's approval.

**Architecture:** Typed `caseStudy` field on `Project`; text in `lib/case-studies/<slug>.ts`, attached in `lib/content.ts`. A server-rendered dynamic route renders approved studies (drafts only in dev, with a banner). Data-driven SVG diagram component; no new dependencies.

**Tech Stack:** Next.js 16 (cacheComponents ON), React 19, Tailwind v4 tokens, TypeScript.

**Spec:** `docs/superpowers/specs/2026-12-15-case-study-pages-design.md`

## Global Constraints
- No new dependencies; no new colors/fonts/animation libraries; CSS-first motion, respect `prefers-reduced-motion`.
- Content never contains carrier/client names, DB/table/environment names, internal paths, secrets. Unknown facts → `TODO(charan):` in `todos[]` + QUESTIONS.md; never rendered as fact. No invented numbers.
- One commit per task; run `npx tsc --noEmit` and `npm run build` before each commit. No test runner exists in this repo and none is added; verification = tsc + build + `curl` of the running dev/prod server.
- Commit messages end with `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>`. Do not push.
- **Deviation from spec (from Next 16 docs):** with cacheComponents, `generateStaticParams` must return ≥1 param. So it returns ALL project slugs; unpublished slugs call `notFound()` at render in production.

## Review Focus
- Draft slug in production build → 404 (not rendered). Verify with `next start`.
- Unknown slug → 404.
- Zero approved case studies → build still succeeds.
- Project with no `caseStudy` → fallback page, not crash.
- Diagram stops animating under reduced motion; no overflow at 360px width.
- Sitemap and card links include approved pages only.
- Confidentiality grep over `lib/case-studies/` finds no forbidden term.

---

### Task 1: Types, wiring, publish gate

**Files:** Create `lib/case-studies/types.ts`, `lib/case-studies/index.ts`; Modify `lib/content.ts`.

**Interfaces — Produces:**
```ts
// lib/case-studies/types.ts
export interface DiagramNode { id: string; label: string }
export interface DiagramEdge { from: string; to: string; dashed?: boolean }
export interface CaseStudy {
  state: 'draft' | 'approved';
  problem: string; constraints: string[]; approach: string[];
  keyDecisions: { decision: string; rationale: string }[];
  outcomes: { metric: string; label: string }[];
  architectureNotes: string; learnings: string[];
  diagram: { nodes: DiagramNode[]; edges: DiagramEdge[] };
  todos?: string[];
}
// lib/case-studies/index.ts
export const CASE_STUDIES: Record<string, CaseStudy>  // keyed by project slug
// lib/content.ts
Project.caseStudy?: CaseStudy
export function isPublished(p: Project): boolean       // caseStudy?.state === 'approved'
export const PUBLISHED_PROJECTS: Project[]
export function getAllProjectSlugs(): string[]          // already exists; unchanged
```

- [ ] Add types; `PROJECTS` built from the raw array mapped with `caseStudy: CASE_STUDIES[slug]`. `CASE_STUDIES` starts empty.
- [ ] `npx tsc --noEmit` passes; `npm run build` passes.
- [ ] Commit `feat(case-studies): types, wiring and publish gate`.

### Task 2: `CaseDiagram` component

**Files:** Create `components/CaseDiagram.tsx`.
**Interfaces — Consumes:** `CaseStudy['diagram']`. **Produces:** `export function CaseDiagram({ nodes, edges }: CaseStudy['diagram']): JSX.Element` (server component).

- [ ] Layout: nodes on a fixed row/grid computed from index (max 3 per row), amber filled node for the first node (hub), others `var(--surface)` with `hsl(var(--foreground)/0.18)` stroke; edges dashed lines (`strokeDasharray="5 5"`), `blink-dot` class on node dots reusing the existing keyframes from `globals.css`; `role="img"` with `aria-label` listing node labels; `width="100%"`, `viewBox` scaled to row count.
- [ ] Verify reduced-motion: existing global rule already disables `.blink-dot`/`.spin`; confirm by grep of `prefers-reduced-motion` block in `globals.css`.
- [ ] tsc + build; commit `feat(case-studies): data-driven architecture diagram`.

### Task 3: Route `/projects/[slug]`

**Files:** Create `app/projects/[slug]/page.tsx`.
**Interfaces — Consumes:** `getProjectBySlug`, `getAllProjectSlugs`, `isPublished`, `CaseDiagram`. **Produces:** default page, `generateStaticParams`, `generateMetadata`.

- [ ] `generateStaticParams(): { slug: string }[]` returns all slugs (≥1 required).
- [ ] `generateMetadata({ params })` → `{ title: "<title> — Case study", description: first 155 chars of problem or description }`; `notFound()` handled in page.
- [ ] Page: `await params`; unknown slug → `notFound()`; if `caseStudy?.state === 'draft'` and `process.env.NODE_ENV === 'production'` → `notFound()`; draft in dev → visible `DRAFT — not public` banner (mono, amber). No `caseStudy` → fallback layout (title, period, category, description, tags, status, back link). With case study: sections problem / constraints / approach / key decisions / outcomes (only if non-empty) / architecture (diagram + notes) / learnings, using existing tokens (mono uppercase labels, `.rv` on section wrappers, `max-w-5xl mx-auto` like `/projects`). Always include a "← All work" link to `/work`. `todos` are never rendered.
- [ ] Verify: `npm run build` lists `/projects/[slug]` with all slugs; unknown slug via `next start` returns 404.
- [ ] Commit `feat(case-studies): /projects/[slug] route with draft gate and fallback`.

### Task 4: Links and sitemap

**Files:** Modify `components/FlagshipCard.tsx:76`, `components/ProjectList.tsx` (title span), `app/work/page.tsx` (grid card `<h3>`), `app/sitemap.ts`.

- [ ] `FlagshipCard`: `href = project.link ?? (isPublished(project) ? \`/projects/${project.slug}\` : '/work')`.
- [ ] `ProjectList` and `/work` grid: wrap the title in `next/link` to `/projects/<slug>` only when `isPublished(p)` and no external `p.link`; add `READ CASE STUDY →` mono label on those cards.
- [ ] `sitemap.ts`: append `PUBLISHED_PROJECTS.map(p => ({ url: \`${SITE_URL}/projects/${p.slug}\`, ... priority: 0.7 }))`.
- [ ] tsc + build; with `CASE_STUDIES` empty, `curl` sitemap contains no `/projects/` URLs.
- [ ] Commit `feat(case-studies): link published case studies from cards and sitemap`.

### Task 5: Draft — Marketplace / factory model (template page)

**Files:** Create `lib/case-studies/thirdparty-integration-marketplace.ts`; Modify `lib/case-studies/index.ts`; Create/append `QUESTIONS.md`.

- [ ] Source facts only from the project's session notes/knowledge base and existing site copy; paraphrase, anonymise (no carrier/DB/table/env names).
- [ ] Write `state: 'draft'`; unknowns into `todos[]` and `QUESTIONS.md`.
- [ ] Confidentiality grep returns nothing: `grep -n -i -E "hiscox|vave|nationwide|munich|markel|great lakes|productconfig|sysconfig|prodconfig|local_pretest|cnf_|orchid|uat|staging" lib/case-studies/` (expect exit 1, no output).
- [ ] Verify in dev: `/projects/thirdparty-integration-marketplace` renders with DRAFT banner and diagram; mobile 360px has no horizontal overflow (check via screenshot or `scrollWidth`).
- [ ] Commit `docs(case-studies): draft marketplace case study`. **STOP: Charan reviews; flip `state` to `'approved'` only on their go.**

### Tasks 6–10: One page each (same steps as Task 5, each gated on approval)
Workbench (`carrier-onboarding-workbench`), JSONata Toolkit (`jsonata-expression-toolkit`), Agentic Builder (`agentic-carrier-integration-builder`, must state "in design"), AI Document Extractor (`ai-document-extractor`), PDF RAG Chatbot (`pdf-rag-chatbot`).

---
## Self-review
- Spec coverage: data (T1), diagram (T2), route/metadata/fallback/gate (T3), links+sitemap (T4), content+approval (T5–10). OG images etc. are non-goals.
- Types consistent: `CaseStudy`, `isPublished`, `PUBLISHED_PROJECTS`, `CaseDiagram` props used identically across tasks.
- Proportion: plan describes decisions, not code bodies.
