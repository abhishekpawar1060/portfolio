import { PATTERNS } from "./drawing";

/**
 * One small drawing per project, each showing the idea that project turned on.
 * Counts are real, layouts are schematic, and example requests are invented.
 * A project without a drawing here simply shows no figure.
 */

const INK = "var(--foreground)";
const FLOW = "var(--iris)";
const DECIDE = "var(--ember)";
const DONE = "var(--jade)";

/** SVG text scales with the figure, so it is set larger where the figure is smaller. */
const LABEL = "fill-foreground text-[20px] font-semibold sm:text-[13px]";
const LABEL_WIDE = "fill-foreground text-[21px] font-semibold sm:text-[12px] lg:text-[8px]";
/** For lines that draw in on scroll. They can't use `thin`: a non-scaling stroke
 *  breaks the pathLength dash, and the line shows gaps. So the width is set per
 *  breakpoint instead. */
const DRAW = "draw-in [stroke-width:6] sm:[stroke-width:3.2]";
const DRAW_WIDE = "draw-in [stroke-width:6] sm:[stroke-width:3.4] lg:[stroke-width:1.9]";
const thin = { vectorEffect: "non-scaling-stroke" } as const;

const Key = ({ colour, children }: { colour: string; children: React.ReactNode }) => (
  <span className="inline-flex items-baseline gap-2">
    <span aria-hidden className="size-2.5 shrink-0" style={{ background: colour }} />
    <span>{children}</span>
  </span>
);

/* ---------------------------------------------------- Hub: 50 servers × 14 */

const col = (i: number) => 15 + i * 10;
const TOOLS = Array.from({ length: 50 }, (_, c) => Array.from({ length: 14 }, (_, r) => `M${col(c) - 2.5} ${101 + r * 7}h5`).join("")).join("");
const SERVERS = Array.from({ length: 50 }, (_, c) => `M${col(c)} 64v12M${col(c) - 3} 76h6v9h-6z`).join("");
const CALLERS = Array.from({ length: 10 }, (_, i) => `M${20 + i * 53} 26v16M${14 + i * 53} 14h12v12h-12z`).join("");

function HubFigure() {
  return (
    <svg viewBox="0 6 520 194" className="block w-full" fill="none" role="img"
      aria-label="Ten applications connect to one hub. The hub connects to 50 servers, and each server is drawn with 14 tools, 700 in total. One failed call is marked and retried.">
      <path d={CALLERS} stroke={INK} strokeWidth={1.3} {...thin} />
      <path d={SERVERS} stroke={INK} strokeWidth={1.2} {...thin} />
      <path d={TOOLS} stroke="var(--muted-foreground)" strokeWidth={2} {...thin} />
      <rect x={10} y={42} width={500} height={22} fill="var(--background)" stroke={INK} strokeWidth={2} {...thin} />
      <text x={20} y={53} dominantBaseline="central" className={LABEL_WIDE}>MCP hub</text>
      <path d={`M179 26V53H${col(31)}V157`} pathLength={1} className={DRAW_WIDE} stroke={FLOW} strokeLinejoin="round" />
      <path d="M173 14h12v12h-12z" fill={FLOW} />
      <circle cx={col(31)} cy={164} r={6} fill="var(--card)" stroke={DECIDE} strokeWidth={3.5} {...thin} />
    </svg>
  );
}

/* --------------------------------------------- Agent Builder: six patterns */

const PATTERN_NAMES: Record<string, string> = { refinement: "Iterative refinement" };

function BuilderFigure() {
  return (
    <ul className="grid grid-cols-2 gap-x-6 gap-y-7 sm:grid-cols-3" aria-label="The six orchestration patterns">
      {PATTERNS.map((p) => (
        <li key={p.name}>
          <svg viewBox="-44 -46 88 92" className="block w-full" fill="none" aria-hidden>
            <path d={p.links.map(([a, b]) => `M${p.nodes[a].join(" ")}L${p.nodes[b].join(" ")}`).join("")} stroke={FLOW} strokeWidth={2.4} {...thin} />
            {p.nodes.map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r={6} fill="var(--card)" stroke={INK} strokeWidth={1.8} {...thin} />
            ))}
          </svg>
          <p className="mt-1 border-t border-foreground pt-1.5 text-sm font-semibold first-letter:uppercase">{PATTERN_NAMES[p.name] ?? p.name}</p>
        </li>
      ))}
    </ul>
  );
}

/* ----------------------------------------------- Clinical Review: the gate */

function ReviewFigure() {
  return (
    <svg viewBox="0 0 520 262" className="block w-full" fill="none" role="img"
      aria-label="Two requests reach a wall. A question that only reads passes through the opening and is answered. A request to delete is stopped at the wall.">
      <defs>
        <pattern id="gate-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M0 0v6" stroke={INK} strokeWidth="1.2" />
        </pattern>
      </defs>
      {[[6, 54], [96, 160]].map(([y, h]) => (
        <rect key={y} x={310} y={y} width={18} height={h} fill="url(#gate-hatch)" stroke={INK} strokeWidth={1.5} {...thin} />
      ))}

      <text x={4} y={40} className={LABEL}>How many patients missed</text>
      <text x={4} y={62} className={LABEL}>a visit?</text>
      <path d="M4 78H428" pathLength={1} className={DRAW} stroke={DONE} />
      <text x={340} y={66} className={LABEL} style={{ fill: DONE }}>Allowed</text>

      <text x={4} y={160} className={LABEL}>Delete the duplicate visits.</text>
      <path d="M4 178H292" pathLength={1} className={DRAW} stroke={DECIDE} />
      <path d="M286 168l20 20m0-20l-20 20" stroke={DECIDE} strokeWidth={4} {...thin} />
      <text x={4} y={206} className={LABEL} style={{ fill: DECIDE }}>Refused before it runs</text>

      <path d="M430 62v138a40 13 0 0 0 80 0V62" fill="var(--background)" stroke={INK} strokeWidth={1.6} {...thin} />
      <ellipse cx={470} cy={62} rx={40} ry={13} fill="var(--background)" stroke={INK} strokeWidth={1.6} {...thin} />
      <text x={470} y={240} textAnchor="middle" className={LABEL}>Study data</text>
    </svg>
  );
}

/* ------------------------ Data Platform: three kinds of data, one platform */

/** Each lane is [title, y, boxes], and each box is [text, x, width]. */
const LANES: [string, number, [string, number, number][]][] = [
  ["Application data", 24, [["Users, permissions, clinical data", 10, 420]]],
  ["Study data", 90, [["EDC", 10, 78], ["SDTM", 124, 78], ["ADaM", 238, 78], ["TLF", 352, 78]]],
  ["GxP documents", 172, [["Document", 10, 120], ["Sign-off", 160, 120], ["Publish", 310, 120]]],
];

function PlatformFigure() {
  return (
    <svg viewBox="0 0 520 256" className="block w-full" fill="none" role="img"
      aria-label="Three kinds of data enter one platform: application data, study data and GxP documents. Study data goes from EDC through SDTM and ADaM to TLF, and rolls back if a step fails. Documents are signed off and then published. Everything goes out to 15 applications.">
      <path d="M430 40H500M50 106H500M50 188H500M500 40V222H12" pathLength={1} className={DRAW_WIDE} stroke={FLOW} strokeLinejoin="round" />
      {LANES.map(([title, y, boxes]) => (
        <g key={title}>
          <text x={10} y={y - 6} className={LABEL_WIDE}>{title}</text>
          {boxes.map(([text, x, w]) => (
            <g key={text}>
              <rect x={x} y={y} width={w} height={32} fill="var(--background)" stroke={text === "Sign-off" ? DECIDE : INK} strokeWidth={text === "Sign-off" ? 3 : 1.6} {...thin} />
              <text x={x + w / 2} y={y + 17} textAnchor="middle" dominantBaseline="central" className={LABEL_WIDE}>{text}</text>
            </g>
          ))}
        </g>
      ))}
      <path d="M334 112V136H49V126" stroke={DECIDE} strokeWidth={3} strokeDasharray="7 5" {...thin} />
      <path d="M43 132l6-8 6 8" stroke={DECIDE} strokeWidth={3} {...thin} />
      <path d="M327 99l14 14m0-14l-14 14" stroke={DECIDE} strokeWidth={4} {...thin} />
      <path d={Array.from({ length: 15 }, (_, i) => `M${12 + i * 34} 222v14m-6 0h12v12h-12z`).join("")} stroke={INK} strokeWidth={1.3} {...thin} />
    </svg>
  );
}

const FIGURES: Record<string, { Drawing: () => React.ReactElement; wide: boolean; caption: React.ReactNode }> = {
  "mcp-integration-hub": {
    Drawing: HubFigure,
    wide: true,
    caption: (
      <>
        <Key colour={FLOW}>One call, from an application to a tool</Key>
        <Key colour={DECIDE}>The call fails, so the hub retries only that call</Key>
        <span>Each short line is a tool: 700 of them, drawn evenly across 50 servers.</span>
      </>
    ),
  },
  "no-code-agent-builder": {
    Drawing: BuilderFigure,
    wide: false,
    caption: "Circles are agents. A user draws one of these six shapes, and it becomes running agents.",
  },
  "clinical-data-review": {
    Drawing: ReviewFigure,
    wide: false,
    caption: "The wall is the read-only check. Both requests are invented examples.",
  },
  "clinical-data-platform": {
    Drawing: PlatformFigure,
    wide: true,
    caption: (
      <>
        <Key colour={FLOW}>All data goes through one platform, then out to 15+ applications</Key>
        <Key colour={DECIDE}>Control points: a failed step rolls back, and documents need sign-off</Key>
      </>
    ),
  },
};

/** Wide figures want the full page width; the others sit beside text. */
export const isWideFigure = (slug: string) => FIGURES[slug]?.wide ?? false;
export const hasFigure = (slug: string) => slug in FIGURES;

export default function ProjectFigure({ slug }: { slug: string }) {
  const figure = FIGURES[slug];
  if (!figure) return null;
  return (
    <figure>
      <figure.Drawing />
      <figcaption className="mt-4 flex flex-wrap gap-x-8 gap-y-1.5 text-sm leading-relaxed text-muted-foreground">{figure.caption}</figcaption>
    </figure>
  );
}
