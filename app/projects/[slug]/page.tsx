import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { CaseDiagram } from '@/components/CaseDiagram';
import { getAllProjectSlugs, getProjectBySlug, type Project } from '@/lib/content';

type Params = Promise<{ slug: string }>;

const mono = { fontFamily: 'var(--font-geist-mono)' } as const;

// Next 16 + cacheComponents requires >= 1 param, so every slug is listed and
// unpublished case studies are rejected at render time in production.
export function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

function isVisible(project: Project): boolean {
  const state = project.caseStudy?.state;
  return state !== 'draft' || process.env.NODE_ENV !== 'production';
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project || !isVisible(project)) return {};
  const text = project.caseStudy?.problem ?? project.description;
  return {
    title: project.caseStudy ? `${project.title} — Case study` : project.title,
    description: text.length > 155 ? `${text.slice(0, 154)}…` : text,
  };
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[13px] text-foreground/45 tracking-wider mb-4" style={mono}>
      {children}
    </p>
  );
}

function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className="rv pt-10 mt-10 border-t border-foreground/25">
      <Label>{label}</Label>
      {children}
    </section>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3 text-base leading-relaxed text-foreground/70">
          <span className="text-[var(--amber)] shrink-0" style={mono}>—</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

async function ProjectContent({ params }: { params: Params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project || !isVisible(project)) notFound();

  const cs = project.caseStudy;

  return (
    <div className="px-6 sm:px-8 py-16 sm:py-24 max-w-5xl mx-auto">
      <Link
        href="/work"
        className="text-[13px] text-foreground/45 hover:text-[var(--amber)] transition-colors"
        style={mono}
      >
        ← All work
      </Link>

      {cs?.state === 'draft' && (
        <p
          className="mt-8 inline-block text-[12px] tracking-wider text-[var(--amber)] border border-[var(--amber)] rounded-full px-3 py-1"
          style={mono}
        >
          DRAFT — not public
        </p>
      )}

      <header className="mt-8">
        <p className="text-[13px] text-[var(--amber)] tracking-[0.06em] mb-4" style={mono}>
          {project.category ?? 'PROJECT'} · {project.period}
        </p>
        <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.1]">
          {project.title}
        </h1>
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-5 text-[13px] text-foreground/55 hover:text-[var(--amber)] transition-colors"
            style={mono}
          >
            View code on GitHub ↗
          </a>
        )}
        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-5">
          {project.tags.map((tag) => (
            <span key={tag} className="text-[11px] text-[var(--amber)] tracking-wider uppercase" style={mono}>
              {tag}
            </span>
          ))}
        </div>
      </header>

      {!cs && (
        <p className="mt-10 text-lg leading-relaxed text-foreground/70 max-w-3xl">
          {project.description}
        </p>
      )}

      {cs && (
        <div className="max-w-3xl">
          <Section label="problem">
            <p className="text-lg leading-relaxed text-foreground/75">{cs.problem}</p>
          </Section>

          {cs.constraints.length > 0 && (
            <Section label="constraints">
              <Bullets items={cs.constraints} />
            </Section>
          )}

          {cs.approach.length > 0 && (
            <Section label="approach">
              <ol className="space-y-3">
                {cs.approach.map((step, i) => (
                  <li key={i} className="flex gap-3 text-base leading-relaxed text-foreground/70">
                    <span className="text-[var(--amber)] shrink-0" style={mono}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </Section>
          )}

          {cs.keyDecisions.length > 0 && (
            <Section label="key_decisions">
              <div className="space-y-6">
                {cs.keyDecisions.map((d, i) => (
                  <div key={i}>
                    <p className="text-base font-semibold text-foreground">{d.decision}</p>
                    <p className="text-base leading-relaxed text-foreground/60 mt-1">{d.rationale}</p>
                  </div>
                ))}
              </div>
            </Section>
          )}

          {cs.outcomes.length > 0 && (
            <Section label="outcomes">
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {cs.outcomes.map((o, i) => (
                  <div key={i}>
                    <dt className="text-2xl font-semibold text-[var(--amber)]">{o.metric}</dt>
                    <dd className="text-sm text-foreground/60 mt-1">{o.label}</dd>
                  </div>
                ))}
              </dl>
            </Section>
          )}

          <Section label="architecture">
            <div
              style={{
                background: 'var(--surface)',
                borderRadius: '14px',
                padding: '20px',
                border: '1px solid hsl(var(--foreground)/0.08)',
                overflowX: 'auto',
              }}
            >
              <CaseDiagram nodes={cs.diagram.nodes} edges={cs.diagram.edges} />
            </div>
            <p className="text-base leading-relaxed text-foreground/60 mt-5">{cs.architectureNotes}</p>
          </Section>

          {cs.learnings.length > 0 && (
            <Section label="learnings">
              <Bullets items={cs.learnings} />
            </Section>
          )}
        </div>
      )}
    </div>
  );
}

// `params` is URL data: read it inside a Suspense boundary so the App Shell stays shared.
export default function ProjectPage({ params }: { params: Params }) {
  return (
    <Suspense fallback={<div className="px-6 sm:px-8 py-16 sm:py-24 max-w-5xl mx-auto" aria-busy="true" />}>
      <ProjectContent params={params} />
    </Suspense>
  );
}
