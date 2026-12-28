import Link from "next/link";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { getProject } from "@/data/projects";
import { currentlyLearning, skillGroups } from "@/data/skills";

const group = "grid gap-x-8 gap-y-5 border-t border-foreground pt-5 lg:grid-cols-12";

/**
 * Skills as things I can do: the tools, what I built with them, and links to
 * the proof. No scores, because a reader cannot check a score.
 *
 * Everything lives in src/data/skills.ts.
 */
export default function Skills() {
  return (
    <section id="skills" className="py-14 sm:py-20">
      <Container size="wide">
        <SectionHeading
          title="What I can do, and where I did it."
          description="Each skill comes with the tools, what I built with them, and the projects that show it."
        />

        <div className="mt-12 flex flex-col gap-12">
          {skillGroups.map(({ name, blurb, skills }) => (
            <div key={name} className={group}>
              <div className="lg:col-span-3">
                <h3 className="text-xl font-bold tracking-tight">{name}</h3>
                <p className="mt-1 max-w-xs text-pretty text-sm leading-relaxed text-muted-foreground">{blurb}</p>
              </div>

              <ul className="lg:col-span-9">
                {skills.map((skill) => (
                  <li key={skill.name}
                    className="grid gap-x-8 gap-y-2 border-t border-border py-5 lg:grid-cols-9 lg:first:border-t-0 lg:first:pt-0">
                    <h4 className="text-lg font-semibold leading-snug lg:col-span-2">{skill.name}</h4>
                    <div className="lg:col-span-5">
                      <p className="font-medium leading-relaxed">{skill.tools.join(", ")}</p>
                      <p className="mt-1 text-pretty leading-relaxed text-muted-foreground">{skill.proof}</p>
                    </div>
                    {skill.projects && (
                      <ul aria-label={`Projects that show ${skill.name}`} className="flex flex-wrap gap-x-5 text-sm lg:col-span-2 lg:flex-col">
                        {skill.projects.map((slug) => (
                          <li key={slug}>
                            <Link href={`/projects/${slug}`} className="link-ink inline-block py-1.5 lg:py-0.5">
                              {getProject(slug)?.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className={group}>
            <h3 className="text-xl font-bold tracking-tight lg:col-span-3">Learning now</h3>
            <ul className="grid gap-x-8 gap-y-2 leading-relaxed sm:grid-cols-2 lg:col-span-9">
              {currentlyLearning.map((topic) => (
                <li key={topic}>{topic}</li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
