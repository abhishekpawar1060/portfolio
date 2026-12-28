import { ArrowUpRight } from "lucide-react";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { posts } from "@/data/writing";

/**
 * Writing index, a plain list. Posts live in src/data/writing.ts. To drop this
 * section, remove <Writing /> from src/app/page.tsx and delete the nav entry.
 */
export default function Writing() {
  return (
    <section id="writing" className="py-14 sm:py-20">
      <Container size="wide">
        <SectionHeading title="Things I've written." description="Longer-form pieces, published on Medium." />

        <ul className="mt-10 border-t border-foreground">
          {posts.map((post) => (
            <li key={post.slug} className="border-b border-foreground">
              <a
                href={post.href}
                target={post.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer noopener"
                className="group grid gap-2 py-6 transition-colors hover:bg-card hover:text-iris lg:grid-cols-12 lg:gap-8"
              >
                <span className="text-sm text-muted-foreground lg:col-span-3 lg:pt-1.5">
                  {post.date && (
                    <time dateTime={post.date} className="block">
                      {new Date(post.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}
                    </time>
                  )}
                  {[post.tag, post.readingTime && `${post.readingTime} read`].filter(Boolean).join(", ")}
                </span>
                <span className="lg:col-span-8">
                  <span className="block text-2xl font-bold tracking-tight decoration-2 underline-offset-4 group-hover:underline">{post.title}</span>
                  {post.excerpt && <span className="mt-2 block max-w-prose text-pretty leading-relaxed text-muted-foreground">{post.excerpt}</span>}
                </span>
                <ArrowUpRight aria-hidden className="hidden size-6 justify-self-end lg:block" />
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
