import { ArrowUpRight } from "lucide-react";

import Container from "@/components/ui/Container";
import CopyEmail from "@/components/ui/CopyEmail";
import SectionHeading from "@/components/ui/SectionHeading";
import SocialLinks from "@/components/ui/SocialLinks";
import { site } from "@/data/site";

const cell = "p-5 sm:p-6";
const label = "text-sm text-muted-foreground";

/**
 * Contact, laid out as the drawing's title block: the box in the corner of a
 * sheet that says who drew it and how to reach them. No form, because a form on
 * a personal site mostly collects spam.
 *
 * Everything comes from src/data/site.ts.
 */
export default function Contact() {
  return (
    <section id="contact" className="py-14 sm:py-20">
      <Container size="wide">
        <SectionHeading
          title="Looking for someone to build agents that hold up?"
          description="I'm open to AI/ML engineering roles. Happy to talk through anything in the case studies. The guardrail design and the MCP tool layer are the parts I'd most enjoy arguing about."
        />

        <div className="mt-12 border-2 border-foreground bg-card">
          <div className={`${cell} border-b border-foreground`}>
            <p className={label}>Write to me</p>
            <a href={`mailto:${site.email}`}
              className="mt-1 inline-block max-w-full break-words text-[min(4.9vw,1.5rem)] font-bold tracking-tight decoration-2 underline-offset-4 transition-colors hover:text-iris hover:underline sm:text-4xl lg:text-5xl">
              {site.email}
            </a>
            <div className="mt-5 flex flex-wrap gap-3">
              <CopyEmail email={site.email} />
              <a href={site.resume} target="_blank" rel="noreferrer noopener" className="btn-line">
                Résumé <ArrowUpRight className="size-4" />
              </a>
            </div>
          </div>

          <dl className="grid border-b border-foreground sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Drawn by", site.name],
              ["Role", site.role],
              ["Location", site.location],
              ["Status", site.availability],
            ].map(([k, v]) => (
              <div key={k} className={`${cell} border-foreground max-sm:[&:not(:last-child)]:border-b sm:max-lg:odd:border-r sm:max-lg:[&:nth-child(-n+2)]:border-b lg:[&:not(:last-child)]:border-r`}>
                <dt className={label}>{k}</dt>
                <dd className="mt-1 font-semibold">{v}</dd>
              </div>
            ))}
          </dl>

          <div className={cell}>
            <p className={label}>Elsewhere</p>
            <SocialLinks />
          </div>
        </div>
      </Container>
    </section>
  );
}
