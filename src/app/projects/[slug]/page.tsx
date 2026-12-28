import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

import ArchitectureDiagram from "@/components/drawing/ArchitectureDiagram";
import ProjectFigure, { hasFigure, isWideFigure } from "@/components/drawing/ProjectFigure";
import Container from "@/components/ui/Container";
import Facts from "@/components/ui/Facts";
import { getProject, getProjectNeighbours, projects } from "@/data/projects";
import { cn } from "@/lib/utils";

type Params = { params: Promise<{ slug: string }> };

/* Prerender every case study at build time. Adding a project to
   src/data/projects.ts is all it takes to get a new static page. */
export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) return { title: "Project not found" };

  return {
    title: `${project.title} — ${project.tagline}`,
    description: project.summary,
    openGraph: {
      title: `${project.title} — ${project.tagline}`,
      description: project.summary,
      type: "article",
      // Defining openGraph here replaces the root layout's, image included.
      images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
    },
  };
}

export default async function CaseStudyPage({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  const { prev, next } = getProjectNeighbours(slug);

  const externalLinks = [
    { label: "Repository", href: project.links?.repo },
    { label: "Live", href: project.links?.live },
    { label: "Paper", href: project.links?.paper },
  ].filter((l): l is { label: string; href: string } => Boolean(l.href));

  return (
    <article>
      <Container size="wide" className="pb-20 pt-28">
        <Link href="/#work" className="link-ink inline-flex min-h-10 items-center gap-2 text-sm font-semibold">
          <ArrowLeft className="size-4" /> All work
        </Link>

        <header className="mt-6 grid gap-x-8 gap-y-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="text-[clamp(2.3rem,5.4vw,4rem)] leading-[1.02]">{project.title}</h1>
            <p className="mt-4 text-xl sm:text-2xl">{project.tagline}</p>
          </div>
          <div className="lg:col-span-5 lg:pt-2">
            <p className="text-pretty leading-relaxed text-muted-foreground">{project.summary}</p>
            <p className="mt-3 text-sm text-muted-foreground">{project.category}. {project.period}.</p>
            {externalLinks.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-3">
                {externalLinks.map((link) => (
                  <a key={link.label} href={link.href} target="_blank" rel="noreferrer noopener" className="btn-line">
                    {link.label} <ArrowUpRight className="size-4" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </header>

        {hasFigure(slug) ? (
          <div className={cn("mt-10 border border-foreground bg-card p-5 sm:p-8 lg:p-10",
            !isWideFigure(slug) && "grid gap-10 lg:grid-cols-12 lg:items-center")}>
            <div className="lg:col-span-7"><ProjectFigure slug={slug} /></div>
            <Facts items={project.highlights} className={isWideFigure(slug) ? "mt-10 sm:grid-cols-3" : "sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1"} />
          </div>
        ) : (
          <Facts items={project.highlights} className="mt-10 sm:grid-cols-3" />
        )}

        <Block title="The problem">
          <p className="max-w-prose text-pretty text-lg leading-relaxed">{project.problem.context}</p>
          <h3 className="mt-8">Constraints</h3>
          <ul className="mt-3 grid gap-x-8 sm:grid-cols-2">
            {project.problem.constraints.map((constraint) => (
              <li key={constraint} className="border-t border-border py-3 leading-relaxed text-muted-foreground">{constraint}</li>
            ))}
          </ul>
        </Block>

        <Block title="Approach and architecture">
          <p className="mb-10 max-w-prose text-pretty text-lg leading-relaxed">{project.approach.summary}</p>
          <ArchitectureDiagram {...project.approach.diagram} />
        </Block>

        <Block title="Decisions worth defending">
          <ul className="flex flex-col gap-8">
            {project.approach.decisions.map((decision) => (
              <li key={decision.title} className="grid grid-cols-[auto_1fr] gap-x-4">
                {/* Orange always marks a decision on this site. */}
                <span aria-hidden className="mt-2 size-3 rotate-45 bg-ember" />
                <div>
                  <h3 className="text-lg">{decision.title}</h3>
                  <p className="mt-1 max-w-prose text-pretty leading-relaxed text-muted-foreground">{decision.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </Block>

        <Block title="My role">
          <p className="text-lg font-semibold">{project.role.title}</p>
          <p className="text-muted-foreground">{project.role.team}</p>
          <ul className="mt-5 grid gap-x-8 sm:grid-cols-2">
            {project.role.contributions.map((c) => (
              <li key={c} className="border-t border-border py-3 text-pretty leading-relaxed text-muted-foreground">{c}</li>
            ))}
          </ul>
        </Block>

        <Block title="Outcomes">
          <Facts items={project.outcomes} className="sm:grid-cols-2" />
        </Block>

        <Block title="Stack">
          <dl className="grid gap-x-8 sm:grid-cols-2">
            {project.stack.map((group) => (
              <div key={group.group} className="border-t border-border py-3">
                <dt className="font-semibold">{group.group}</dt>
                <dd className="text-muted-foreground">{group.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </Block>

        {project.reflection && (
          <Block title="In hindsight">
            <p className="max-w-prose text-pretty text-xl leading-relaxed">{project.reflection}</p>
          </Block>
        )}
      </Container>

      {prev && next && (
        <nav aria-label="More projects" className="border-t border-foreground">
          <Container size="wide" className="grid sm:grid-cols-2">
            {[{ p: prev, name: "Previous" }, { p: next, name: "Next" }].map(({ p, name }, i) => (
              <Link key={name} href={`/projects/${p.slug}`}
                className={cn("group py-7 transition-colors hover:bg-card hover:text-iris sm:px-6",
                  i === 0 ? "border-foreground max-sm:border-b sm:border-r" : "sm:text-right")}>
                <span className={cn("flex items-center gap-2 text-sm", i === 1 && "sm:justify-end")}>
                  {i === 0 && <ArrowLeft className="size-4" />}
                  {name}
                  {i === 1 && <ArrowRight className="size-4" />}
                </span>
                <span className="mt-1 block text-xl font-bold tracking-tight underline-offset-4 group-hover:underline">{p.title}</span>
                <span className="block text-sm text-muted-foreground">{p.tagline}</span>
              </Link>
            ))}
          </Container>
        </nav>
      )}
    </article>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-16 grid gap-x-8 gap-y-5 border-t-2 border-foreground pt-5 lg:grid-cols-12">
      <h2 className="text-2xl leading-tight lg:col-span-3">{title}</h2>
      <div className="min-w-0 lg:col-span-9">{children}</div>
    </section>
  );
}
