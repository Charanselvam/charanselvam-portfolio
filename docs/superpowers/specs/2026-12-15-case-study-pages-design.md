# Case-study pages for internal tools — design

Date: 2026-12-15 · Scope: CLAUDE.md "1.1 Project detail pages" only (not 1.2–1.5).

## Intent and why
Most of Charan's strongest work is internal, tied to client systems, and cannot be shown
as a demo or repo. Case-study pages show how each tool works and why it was designed that
way, without client data. Audience: recruiters and hiring managers evaluating an AI
integration engineer. Decision (Charan): use the richer version — draw on real design
decisions, trade-offs and bugs from past working sessions, and Charan approves each page
before it goes public.

## Goals
- `/projects/[slug]` renders a real case study for each approved project.
- Cards (flagship + list + /work grid) link to the page when one is approved.
- Each page: problem, constraints, approach, key decisions (+rationale), outcomes,
  architecture diagram, learnings.
- Per-project `generateMetadata`; sitemap lists approved pages only.

## Non-goals
- OG/Twitter images, JSON-LD, security headers (CLAUDE.md 1.2–1.5).
- New visual language, colors, fonts, animation libraries, MDX, new dependencies.
- Pages for projects with no case study (fallback layout from existing fields only).

## Anti-goals (failure even if it works)
- Any carrier name, client name, DB/table name, environment name, internal path, secret
  or customer data appears on a page.
- Invented numbers, dates, outcomes. Unknown facts become `TODO(charan)` + a line in
  QUESTIONS.md; they never render as fact.
- An unapproved case study reachable on the production site.

## Constraints
- Next.js 16 (breaking changes): read `node_modules/next/dist/docs/01-app/` guides on
  layouts-and-pages, metadata, and dynamic routes before writing the route; cacheComponents
  is ON, so verify `generateStaticParams`/async `params` behaviour against the docs.
- Design tokens, `.rv` scroll-reveal, mono labels, amber accent, prefers-reduced-motion.
- One commit per task; `npx tsc --noEmit` + `npm run build` after each.

## Approaches considered
1. All text inside `lib/content.ts` — one file, but six long studies bury the project list.
2. **Chosen:** typed `caseStudy` field on `Project`; text in `lib/case-studies/<slug>.ts`,
   imported and attached by `content.ts`. Typed, no new deps, one reviewable file per page.
3. MDX — best for prose, but new dependencies and breaks the content.ts convention.

## Design
**Data.** `Project.caseStudy?: CaseStudy` with: `state: 'draft' | 'approved'`, `problem`,
`constraints[]`, `approach[]`, `keyDecisions[{decision, rationale}]`,
`outcomes[{metric, label}]`, `architectureNotes`, `learnings[]`, `diagram`
(`{nodes[{id,label}], edges[{from,to,dashed?}]}`), optional `todos[]`.
`content.ts` attaches `caseStudy` from `lib/case-studies/<slug>.ts`.

**Approval gate.** Helper `isPublished(p)` = `caseStudy?.state === 'approved'`.
Card links and the sitemap use only published projects. `generateStaticParams` lists ALL project slugs because Next 16 with cacheComponents requires at least one param (empty arrays fail the build); unpublished slugs call `notFound()` at render in production. In
`NODE_ENV !== 'production'` a draft page renders with a visible DRAFT banner so it can be
reviewed locally; in production a draft slug is a 404.

**Route.** `app/projects/[slug]/page.tsx`, server-rendered, `generateMetadata` per project,
`.rv` reveal on sections. Projects without a case study render a clean fallback from
existing fields (title, period, description, tags, status).

**Diagram.** `components/CaseDiagram.tsx`: data-driven inline SVG in the existing API-hub
motif (nodes with blink, dashed edges via CSS), reduced-motion respected, no library.

**Links.** `FlagshipCard` (`project.link ?? '/work'`), `ProjectList`, and the `/work` grid
link to `/projects/<slug>` when published; otherwise unchanged. Existing `link` field
(external) keeps precedence only if explicitly set.

## Order of work
1. Types, `isPublished`, route + fallback, `CaseDiagram`, sitemap, card links (with one
   throwaway-free real draft: the marketplace / factory-model study as the template).
2. One page per task, each gated on Charan's approval: Workbench, JSONata Toolkit,
   Agentic Builder, AI Document Extractor, PDF RAG Chatbot.

## Left to the builder
Exact section styling, diagram layout algorithm (simple fixed grid/row layout is fine),
copy tightening, metadata wording.

## Open items for Charan
- Confirm which facts in each draft are safe to publish (reviewed per page).
- Whether "4 live integrations" is still the right public number (existing site claim).
