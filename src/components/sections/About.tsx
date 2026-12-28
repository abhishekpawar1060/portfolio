import Image from "next/image";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { site } from "@/data/site";

const bio = [
  "I build multi-agent LLM systems for clinical trial data — a domain where a confidently wrong answer isn't a bad demo, it's a regulatory problem. Most of my work sits in the gap between a model that produces plausible text and a system you can actually let near a validated dataset.",
  "At Dizzaroo I lead teams of 3–4 on a no-code agent builder, an MCP hub of 50+ servers and 700+ tools, and a data platform that keeps 15+ applications in sync. I also built a clinical data review tool on my own.",
  "I finished my B.Tech in Computer Science in 2025 and have been shipping production LLM systems since before I graduated. I'm still early enough in this to be genuinely curious about how other people solve these problems, and far enough in to know which parts break.",
];

/* Drawn from decisions actually made on the systems in the timeline —
   change these if your thinking changes, but keep them defensible. */
const principles = [
  {
    title: "Guard the boundary",
    detail: "Validate and allow-list before the query runs, not after it returns.",
  },
  {
    title: "Retry, don't restart",
    detail: "Idempotent consumers and tool-level recovery beat re-running the whole job.",
  },
  {
    title: "Keep a human on the merge",
    detail: "Extraction proposes, a reviewer approves — especially on regulated data.",
  },
  {
    title: "Route by cost, not habit",
    detail: "Cheap models for classification, strong ones for synthesis and planning.",
  },
];

/* The stack front and centre. Full breakdown lives in data/skills.ts */
const quickStack = [
  "Python", "Google ADK", "MCP", "FastAPI", "React",
  "PostgreSQL", "MongoDB", "Weaviate", "Kafka", "Airflow", "Azure",
];

export default function About() {
  return (
    <section id="about" className="py-14 sm:py-20">
      <Container size="wide">
        <SectionHeading
          title="Plausible text is the easy part."
          description="The rest is guardrails, retries and knowing what the system should refuse to do."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-8">
          {/* A passport print fixed to the sheet. The frame stays white in both
              themes, to match the photo's own background. The file is 325px
              wide, so don't show it much larger than this or it turns soft. */}
          <figure className="w-[15rem] lg:col-span-4 lg:w-[17rem]">
            <div className="border border-foreground bg-white p-3">
              <Image
                src="/profile.jpg"
                alt={`Portrait of ${site.name}`}
                width={325}
                height={354}
                sizes="17rem"
                className="h-auto w-full"
              />
            </div>
            <figcaption className="mt-3">
              <span className="block font-semibold">{site.name}</span>
              <span className="block text-sm text-muted-foreground">{site.role}, {site.location}</span>
            </figcaption>
          </figure>

          <div className="lg:col-span-8">
            <div className="flex max-w-prose flex-col gap-5 text-pretty text-lg leading-relaxed">
              {bio.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>

            <dl className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {principles.map((p) => (
                <div key={p.title} className="border-t border-foreground pt-3">
                  <dt className="font-semibold">{p.title}</dt>
                  <dd className="mt-1 text-pretty leading-relaxed text-muted-foreground">{p.detail}</dd>
                </div>
              ))}
            </dl>

            <p className="mt-10 border-t border-foreground pt-3 leading-relaxed">
              <span className="font-semibold">Working stack: </span>
              <span className="text-muted-foreground">{quickStack.join(", ")}</span>
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
