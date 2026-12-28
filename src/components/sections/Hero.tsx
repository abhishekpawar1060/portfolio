"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Layers, Pause, Play, RotateCcw, SkipForward } from "lucide-react";

import Container from "@/components/ui/Container";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";
import SystemDrawing from "@/components/drawing/SystemDrawing";
import { PLATES, PROJECTS, PROJECT_IDS } from "@/components/drawing/drawing";
import type { ProjectId } from "@/components/drawing/drawing";

const STEP_MS = 1900;
const control =
  "inline-flex min-h-10 items-center gap-1.5 rounded-sm px-2.5 text-sm transition-colors hover:bg-secondary hover:text-iris active:translate-y-px disabled:pointer-events-none disabled:opacity-45";

export default function Hero() {
  /* Opens on the overview: all the work at once, and nothing moves until asked. */
  const [id, setId] = useState<ProjectId | null>(null);
  const [hovered, setHovered] = useState<ProjectId | null>(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [run, setRun] = useState(0);

  const show = id && PROJECTS[id];
  const last = show ? show.steps.length - 1 : 0;
  const step = show?.steps[index];
  const running = playing && index < last;

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setIndex((i) => i + 1), STEP_MS);
    return () => clearTimeout(t);
  }, [running, index]);

  function start(next: ProjectId) {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setId(next);
    setRun((r) => r + 1);
    setIndex(still ? PROJECTS[next].steps.length - 1 : 0);
    setPlaying(!still);
  }

  return (
    <section className="overflow-hidden pb-6 pt-28 lg:pt-24 short:pt-18">
      <Container size="wide">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5 lg:pt-3">
            <h1 className="text-[clamp(2.3rem,3.7vw,3.4rem)] leading-[1.03] short:text-[2.7rem]">
              {site.headline}
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground short:mt-3 short:text-base">
              {site.intro} {site.availability}.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 short:mt-4">
              <Link href="/#work" className="btn-ink">
                View selected work <ArrowDownRight className="size-4" />
              </Link>
              <a href={site.resume} target="_blank" rel="noreferrer noopener" className="btn-line">
                Résumé <ArrowUpRight className="size-4" />
              </a>
            </div>

            <div className="mt-8 border-t-2 border-foreground pt-4 short:mt-5 short:pt-3">
              <h2 className="text-base font-semibold">Four projects, one stack</h2>
              <div className="mt-3 grid gap-2 sm:grid-cols-2 short:mt-2">
                {PROJECT_IDS.map((key) => (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={id === key}
                    onClick={() => start(key)}
                    onPointerEnter={() => setHovered(key)}
                    onPointerLeave={() => setHovered(null)}
                    className={cn(
                      "rounded-sm border px-3.5 py-2.5 text-left short:py-1.5 transition-colors active:translate-y-px",
                      id === key
                        ? "border-foreground bg-foreground text-background hover:border-iris hover:bg-iris"
                        : "border-foreground bg-card hover:border-iris hover:bg-secondary hover:text-iris",
                    )}
                  >
                    <span className="block text-sm font-semibold">{PROJECTS[key].name}</span>
                    <span className="mt-0.5 block text-[0.8rem]">{PROJECTS[key].fact}</span>
                  </button>
                ))}
              </div>

              <div className="mt-4 lg:min-h-[11.5rem] short:mt-3">
                {show && step ? (
                  <>
                    <p className="font-mono text-sm">Try: {show.prompt}</p>
                    <p aria-live="polite" className={cn("mt-2 min-h-[3.3em] leading-relaxed",
                      step.tone === "decide" ? "text-ember" : step.tone === "done" ? "text-jade" : "text-foreground")}>
                      {step.text}
                    </p>
                    <div className="-ml-2.5 mt-1 flex flex-wrap items-center gap-x-1">
                      <button type="button" className={control} disabled={index === last} onClick={() => setPlaying(!playing)}>
                        {running ? <Pause className="size-4" /> : <Play className="size-4" />}
                        {running ? "Pause" : "Play"}
                      </button>
                      <button type="button" className={control} disabled={index === last}
                        onClick={() => { setPlaying(false); setIndex(index + 1); }}>
                        <SkipForward className="size-4" /> Step
                      </button>
                      <button type="button" className={control} onClick={() => start(id)}>
                        <RotateCcw className="size-4" /> Replay
                      </button>
                      <button type="button" className={control} onClick={() => { setId(null); setPlaying(false); }}>
                        <Layers className="size-4" /> Show all
                      </button>
                    </div>
                    <Link href={`/projects/${show.slug}`} className="link-ink mt-1 inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold">
                      Read the case study <ArrowRight className="size-4" />
                    </Link>
                  </>
                ) : (
                  <p className="max-w-md leading-relaxed text-muted-foreground">
                    {hovered
                      ? PROJECTS[hovered].summary
                      : "Pick a project, or click its layer in the drawing. Each one replays a decision I had to get right."}
                  </p>
                )}
              </div>
            </div>
          </div>

          <figure className="lg:col-span-7">
            <div className="overflow-hidden">
              <SystemDrawing
                selected={id} hovered={hovered} index={index} runKey={`${id}-${run}`}
                onSelect={start} onHover={setHovered}
                label={`Exploded drawing of my work in layers. From the top: applications, clinical data review, agent builder, MCP hub with its tools, and the clinical data platform.${step ? ` Current step: ${step.text}` : ""}`}
              />
            </div>
            {show && <PhoneSteps id={id} index={index} />}
            <figcaption className="mt-3 text-sm text-muted-foreground">
              My four main projects, drawn as one stack. The layout is schematic, and the replays use invented data.
            </figcaption>
          </figure>
        </div>
      </Container>
    </section>
  );
}

/** Phones hide the labels on the drawing, so the steps are listed below it. */
function PhoneSteps({ id, index }: { id: ProjectId; index: number }) {
  const { steps } = PROJECTS[id];
  const done = steps[index].tone === "done";
  return (
    <ol className="mt-4 md:hidden">
      {steps.map((s, i) => {
        const reached = i <= index;
        const colour = !reached ? "var(--muted-foreground)"
          : s.tone === "decide" ? "var(--ember)"
          : done ? "var(--jade)"
          : s.tone === "fail" ? "var(--foreground)" : "var(--iris)";
        return (
          <li key={s.note} className="relative flex gap-4 pb-5 last:pb-0" style={{ color: colour }}>
            {i < steps.length - 1 && (
              <span aria-hidden className="absolute left-[13px] top-7 h-[calc(100%-1.75rem)]"
                style={{ borderLeft: i < index ? "3px solid currentColor" : "2px dashed var(--muted-foreground)" }} />
            )}
            <span aria-hidden className="grid size-7 shrink-0 place-items-center border-2 border-current bg-card font-bold leading-none">
              {!reached ? "" : s.cross ? "×" : <span className="size-3 bg-current" />}
            </span>
            <span>
              <span className="block font-semibold leading-7 text-foreground">{PLATES[s.stage].name}</span>
              <span className="block text-sm">{s.note}</span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}
