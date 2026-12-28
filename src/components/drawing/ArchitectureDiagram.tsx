import Image from "next/image";

import type { ArchitectureStage } from "@/types";

/**
 * Architecture figure for a case study: stages in order, joined by a blue line.
 * Runs down the page on phones and across it on wide screens.
 *
 * If `image` is set, that file from /public is shown instead.
 */
export default function ArchitectureDiagram({
  image,
  caption,
  stages,
}: {
  image?: string;
  caption: string;
  stages: ArchitectureStage[];
}) {
  return (
    <figure>
      {image ? (
        <Image src={image} alt={caption} width={1600} height={900} className="w-full border border-foreground" sizes="(min-width: 1024px) 900px, 100vw" />
      ) : (
        <ol className="flex flex-col gap-7 lg:flex-row">
          {stages.map((stage, i) => (
            <li key={stage.name} className="relative flex min-w-0 flex-1 flex-col">
              <p className="mb-2 font-semibold">{stage.name}</p>
              <div className="flex flex-1 flex-col gap-2">
                {stage.nodes.map((node) => (
                  <div key={node.title} className="flex-1 border border-foreground bg-card p-3">
                    <p className="text-sm font-semibold leading-snug">{node.title}</p>
                    <p className="mt-1 text-sm leading-snug text-muted-foreground">{node.detail}</p>
                    {node.tech && <p className="mt-2 text-sm font-medium leading-snug">{node.tech}</p>}
                  </div>
                ))}
              </div>
              {i < stages.length - 1 && (
                <>
                  <Arrow className="absolute left-5 top-full h-7 w-3 lg:hidden" d="M6 0v26M1 20l5 6 5-6" box="0 0 12 28" />
                  <Arrow className="absolute left-full top-1/2 hidden h-3 w-7 lg:block" d="M0 6h26M20 1l6 5-6 5" box="0 0 28 12" />
                </>
              )}
            </li>
          ))}
        </ol>
      )}
      <figcaption className="mt-4 text-sm text-muted-foreground">{caption}</figcaption>
    </figure>
  );
}

function Arrow({ d, box, className }: { d: string; box: string; className: string }) {
  return (
    <svg aria-hidden viewBox={box} fill="none" className={className}>
      <path d={d} stroke="var(--iris)" strokeWidth={2.5} />
    </svg>
  );
}
