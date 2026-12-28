import { ArrowUpRight } from "lucide-react";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { certifications, education, experience } from "@/data/experience";
import type { ExperienceItem } from "@/types";

/** A bullet with a `lead` opens a project; the ones after it continue it. */
function byProject(points: ExperienceItem["points"]) {
  const groups: { lead?: string; texts: string[] }[] = [];
  for (const { lead, text } of points) {
    if (lead || !groups.length) groups.push({ lead, texts: [text] });
    else groups[groups.length - 1].texts.push(text);
  }
  return groups;
}

/**
 * Work history as a drawing's revision table: newest revision on top, lettered
 * from the oldest. Roles and education live in src/data/experience.ts.
 */
export default function Experience() {
  return (
    <section id="experience" className="py-14 sm:py-20">
      <Container size="wide">
        <SectionHeading
          title="Where I've been putting agents into production."
          description="Short, but dense: an internship that became a platform, and a clinical-data role I started before I graduated."
        />

        <ol className="mt-12 border border-foreground bg-card">
          {experience.map((item, i) => (
            <li key={`${item.company}-${item.period}`} className="grid border-b border-foreground last:border-b-0 lg:grid-cols-12">
              <div className="flex gap-5 border-b border-border p-5 sm:p-7 lg:col-span-3 lg:flex-col lg:border-b-0 lg:border-r lg:border-foreground">
                <p className="shrink-0 leading-none">
                  <span className="block text-sm text-muted-foreground">Revision</span>
                  <span className="mt-1 block text-5xl font-bold">{String.fromCharCode(64 + experience.length - i)}</span>
                </p>
                <div className="text-sm leading-relaxed">
                  <p className="font-semibold">{item.period}</p>
                  <p className="text-muted-foreground">{item.location}</p>
                  {item.current && <p className="mt-1 font-semibold text-jade">Current role</p>}
                </div>
              </div>

              <div className="p-5 sm:p-7 lg:col-span-9">
                <h3 className="text-2xl font-bold tracking-tight">{item.role}</h3>
                <p className="mt-1">
                  <span className="font-semibold">{item.company}</span>
                  <span className="text-muted-foreground">, {item.companyNote}</span>
                </p>
                <div className="mt-6 grid gap-x-10 gap-y-6 md:grid-cols-2">
                  {byProject(item.points).map((group) => (
                    <div key={group.texts[0]} className={group.lead ? undefined : "grid gap-x-10 md:col-span-2 md:grid-cols-2"}>
                      {group.lead && <h4 className="font-semibold">{group.lead}</h4>}
                      {group.texts.map((text) => (
                        <p key={text} className="mt-1.5 text-pretty leading-relaxed text-muted-foreground">{text}</p>
                      ))}
                    </div>
                  ))}
                </div>
                <p className="mt-6 border-t border-border pt-3 text-sm leading-relaxed">{item.stack.join(", ")}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-14 grid gap-x-8 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h3 className="border-b-2 border-foreground pb-2 text-xl font-bold tracking-tight">Education</h3>
            {education.map((item) => (
              <div key={item.degree} className="py-4">
                <h4 className="font-semibold">{item.degree}</h4>
                <p className="mt-1 text-muted-foreground">{item.school}</p>
                <p className="mt-1 text-sm text-muted-foreground">{[item.period, item.note].filter(Boolean).join(" · ")}</p>
              </div>
            ))}
          </div>

          {certifications.length > 0 && (
            <div className="lg:col-span-7">
              <h3 className="border-b-2 border-foreground pb-2 text-xl font-bold tracking-tight">Certifications</h3>
              <ul>
                {certifications.map((cert) => (
                  <li key={cert.name} className="border-b border-border">
                    <a href={cert.href} target="_blank" rel="noreferrer noopener"
                      className="group flex items-center justify-between gap-4 py-3 transition-colors hover:bg-card hover:text-iris">
                      <span>
                        <span className="block font-semibold underline-offset-4 group-hover:underline">{cert.name}</span>
                        <span className="block text-sm text-muted-foreground">{cert.issuer}</span>
                      </span>
                      <ArrowUpRight aria-hidden className="size-5 shrink-0" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
