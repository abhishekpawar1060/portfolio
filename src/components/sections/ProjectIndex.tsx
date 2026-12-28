import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";

import Facts from "@/components/ui/Facts";
import { projects } from "@/data/projects";

/**
 * The full project index. Native <details> elements sharing a `name`, so the
 * browser keeps one row open at a time without any JavaScript.
 *
 * Content comes from src/data/projects.ts.
 */
export default function ProjectIndex() {
  return (
    <ul className="border-t border-foreground">
      {projects.map((project, i) => (
        <li key={project.slug} className="border-b border-foreground">
          <details name="projects" open={i === 0} className="group">
            <summary className="flex cursor-pointer list-none items-center gap-6 py-5 transition-colors hover:bg-card hover:text-iris [&::-webkit-details-marker]:hidden">
              <span className="min-w-0 flex-1">
                <span className="block text-xl font-bold tracking-tight sm:text-2xl">{project.title}</span>
                <span className="mt-0.5 block text-muted-foreground">{project.tagline}</span>
              </span>
              <span className="hidden shrink-0 text-sm text-muted-foreground sm:block">{project.period}</span>
              <Plus aria-hidden className="size-6 shrink-0 transition-transform group-open:rotate-45" />
            </summary>

            <div className="grid gap-8 pb-8 pt-2 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="max-w-prose text-pretty leading-relaxed text-muted-foreground">{project.summary}</p>
                <p className="mt-3 text-sm">{project.tags.join(", ")}</p>
                <Link href={`/projects/${project.slug}`} aria-label={`Read the ${project.title} case study`}
                  className="link-ink mt-3 inline-flex min-h-10 items-center gap-1.5 font-semibold">
                  Read the full case study <ArrowRight className="size-4" />
                </Link>
              </div>
              <Facts items={project.highlights} className="sm:grid-cols-3 lg:col-span-5 lg:self-start" />
            </div>
          </details>
        </li>
      ))}
    </ul>
  );
}
