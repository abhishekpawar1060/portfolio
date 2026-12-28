import Link from "next/link";
import { ArrowRight } from "lucide-react";

import ProjectFigure, { isWideFigure } from "@/components/drawing/ProjectFigure";
import Container from "@/components/ui/Container";
import Facts from "@/components/ui/Facts";
import SectionHeading from "@/components/ui/SectionHeading";
import { featuredProjects, projects } from "@/data/projects";
import type { Project } from "@/types";
import { cn } from "@/lib/utils";

/**
 * Selected work, one drawing sheet per project. The layout follows the drawing:
 * wide figures run across the sheet, the others sit beside the text.
 *
 * Content lives in src/data/projects.ts, drawings in drawing/ProjectFigure.tsx.
 */
export default function Projects() {
  return (
    <section id="work" className="py-14 sm:py-20">
      <Container size="wide">
        <SectionHeading
          title="Systems I led and built, and what it took to ship them."
          description="Selected case studies on the problems, architecture, and engineering decisions behind the work."
        />

        <div className="mt-12 flex flex-col gap-10 sm:gap-14">
          {featuredProjects.map((project, i) => (
            <Sheet key={project.slug} project={project} figureFirst={i % 2 === 0} />
          ))}
        </div>

        {projects.length > featuredProjects.length && (
          <Link href="/projects" className="btn-line mt-12">
            All projects ({projects.length}) <ArrowRight className="size-4" />
          </Link>
        )}
      </Container>
    </section>
  );
}

function Sheet({ project, figureFirst }: { project: Project; figureFirst: boolean }) {
  const wide = isWideFigure(project.slug);

  const title = (
    <div>
      <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">
        <Link href={`/projects/${project.slug}`} className="decoration-2 underline-offset-4 transition-colors hover:text-iris hover:underline">
          {project.title}
        </Link>
      </h3>
      <p className="mt-1 text-lg">{project.tagline}</p>
    </div>
  );
  const body = (
    <div>
      <p className="max-w-prose text-pretty leading-relaxed text-muted-foreground">{project.summary}</p>
      <p className="mt-3 text-sm text-muted-foreground">
        {project.role.title}. {project.role.team}. {project.period}.
      </p>
      <p className="mt-3 text-sm">{project.tags.join(", ")}</p>
      <Link href={`/projects/${project.slug}`} aria-label={`Read the ${project.title} case study`}
        className="link-ink mt-3 inline-flex min-h-10 items-center gap-1.5 font-semibold">
        Read the case study <ArrowRight className="size-4" />
      </Link>
    </div>
  );

  if (wide) {
    return (
      <article className="border border-foreground bg-card p-5 sm:p-8 lg:p-10">
        {title}
        <div className="mt-8"><ProjectFigure slug={project.slug} /></div>
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">{body}</div>
          <Facts items={project.highlights} className="sm:grid-cols-3 lg:col-span-6" />
        </div>
      </article>
    );
  }
  return (
    <article className="grid gap-10 border border-foreground bg-card p-5 sm:p-8 lg:grid-cols-12 lg:items-center lg:p-10">
      <div className={cn("flex flex-col gap-6 lg:col-span-5", figureFirst && "lg:order-2")}>
        {title}
        {body}
        <Facts items={project.highlights} className="sm:grid-cols-3" />
      </div>
      <div className="lg:col-span-7"><ProjectFigure slug={project.slug} /></div>
    </article>
  );
}
