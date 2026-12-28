import { ALL_PEGS, APPS, AX, AY, BLOCKS, PATTERNS, HOLDINGS, PIPE_Y, PLATES, PROJECTS, STAGES, line, pegPath, poly, project } from "./drawing";
import type { Block, Pattern, ProjectId, StageId, Step } from "./drawing";

const TONE = {
  flow: "var(--iris)",
  fail: "var(--foreground)",
  decide: "var(--ember)",
  done: "var(--jade)",
} as const;

const INK = "var(--foreground)";
const THICK = 9;

/** Halftone fill in a tone colour. Patterns cannot inherit colour, so there is one each. */
const dots = (c: string) => `url(#lab-dots-${c.slice(6, -1)})`;

function Plate({ id, marked }: { id: StageId; marked: boolean }) {
  const { level, half: h } = PLATES[id];
  const p = (x: number, y: number, z = 0) => project(x, y, level, z);
  return (
    <g className="lab-plate" stroke={marked ? "var(--iris)" : INK} strokeWidth={marked ? 3 : 1.4} strokeLinejoin="round">
      <polygon points={poly([p(-h, h), p(h, h), p(h, h, -THICK), p(-h, h, -THICK)])} fill="url(#lab-hatch)" />
      <polygon points={poly([p(h, h), p(h, -h), p(h, -h, -THICK), p(h, h, -THICK)])} fill="var(--card)" />
      <polygon points={poly([p(-h, -h), p(h, -h), p(h, h), p(-h, h)])} fill="var(--card)" />
    </g>
  );
}

function Box({ b, on, active }: { b: Omit<Block, "id">; on: StageId; active?: string }) {
  const [l, r, t, f] = [b.x - b.w / 2, b.x + b.w / 2, b.y - b.d / 2, b.y + b.d / 2];
  const p = (x: number, y: number, z: number) => project(x, y, PLATES[on].level, z);
  const front = poly([p(l, f, b.h), p(r, f, b.h), p(r, f, 0), p(l, f, 0)]);
  return (
    <g stroke={active ?? INK} strokeWidth={active ? 2 : 1.1} strokeLinejoin="round">
      <polygon points={front} fill="var(--card)" />
      <polygon points={front} fill={active ? dots(active) : "url(#lab-hatch)"} />
      <polygon points={poly([p(r, f, b.h), p(r, t, b.h), p(r, t, 0), p(r, f, 0)])} fill={active ?? "var(--card)"} />
      <polygon points={poly([p(l, t, b.h), p(r, t, b.h), p(r, f, b.h), p(l, f, b.h)])} fill="var(--card)" />
    </g>
  );
}

function PatternTile({ t, active }: { t: Pattern; active?: string }) {
  const at = (x: number, y: number, z = 0) => project(t.x + x, t.y + y, PLATES.builder.level, z);
  const c = active ?? INK;
  return (
    <g stroke={c}>
      <polygon points={poly([at(-41, -56), at(41, -56), at(41, 56), at(-41, 56)])}
        fill="var(--background)" strokeWidth={active ? 2.4 : 1} strokeLinejoin="round" />
      <path d={t.links.map(([a, b]) => line([at(...t.nodes[a]), at(...t.nodes[b])])).join("")} strokeWidth={active ? 2.4 : 1.3} />
      {t.nodes.map((n, i) => {
        const [x, y] = at(...n);
        return (
          <g key={i} strokeWidth={1.3}>
            <path d={`M${x - 7} ${y - 6}v6a7 2.6 0 0 0 14 0v-6`} fill={active ?? "var(--card)"} />
            <ellipse cx={x} cy={y - 6} rx={7} ry={2.6} fill="var(--card)" />
          </g>
        );
      })}
    </g>
  );
}

/** Lettering that lies flat on a plate. */
function FlatText({ on, x, y, children }: { on: StageId; x: number; y: number; children: string }) {
  const [tx, ty] = project(x, y, PLATES[on].level);
  return (
    <text transform={`matrix(${AX} ${AY} ${-AX} ${AY} ${tx} ${ty})`} fontSize={21} fontWeight={700} fill={INK} textAnchor="middle">
      {children}
    </text>
  );
}

/** Height of the bars on the review layer's little chart. */
const BARS = [14, 30, 22, 40, 26];
/** Lit in the overview: the five servers dedicated to retrieval. */
const OVERVIEW_BLOCKS = [40, 43, 47, 48, 36];

export default function SystemDrawing({
  selected,
  hovered,
  index,
  runKey,
  label,
  onSelect,
  onHover,
}: {
  selected: ProjectId | null;
  hovered: ProjectId | null;
  index: number;
  /** Changes whenever a replay restarts, so line animations play again. */
  runKey: string;
  label: string;
  onSelect: (id: ProjectId) => void;
  onHover: (id: ProjectId | null) => void;
}) {
  const show = selected ? PROJECTS[selected] : null;
  const seen = show ? show.steps.slice(0, index + 1) : [];
  const now = seen.at(-1);
  const done = now?.tone === "done";
  const refused = selected === "review" && now?.tone === "decide";
  const at = (id: StageId) => seen.findLast((s) => s.stage === id);
  /* Orange stays orange once an answer comes back: it marks a decision. */
  const toneOf = (s: Step) => (done && s.tone !== "decide" ? TONE.done : TONE[s.tone]);
  const colour = (id: StageId) => {
    if (!show) return TONE.flow;
    const s = at(id);
    return s && toneOf(s);
  };
  /* A later step that redraws the same line replaces the earlier one. */
  const routes = seen.filter((s, i) => s.path && !seen.slice(i + 1).some((later) => later.path === s.path));

  const drawRoute = (s: Step) => (
    <g key={`${runKey}-${s.note}`}>
      <path d={s.path} pathLength={1} className={s.tone === "fail" ? undefined : "lab-draw"} stroke={toneOf(s)}
        strokeWidth={4.5} strokeLinejoin="round" strokeLinecap="round" strokeDasharray={s.tone === "fail" ? "0.02 0.03" : undefined} />
      {s === now && s.tone !== "fail" && !s.cross && (
        <circle className="lab-dot" r={8} fill={toneOf(s)} style={{ offsetPath: `path("${s.path}")` }} />
      )}
    </g>
  );
  const drawCross = (s: Step) =>
    s.cross && (
      <path key={`${runKey}-x`} className="lab-pop" d={`M${s.cross[0] - 12} ${s.cross[1] - 12}l24 24m0-24l-24 24`}
        stroke={toneOf(s)} strokeWidth={5} strokeLinecap="round" />
    );

  const wall = (from: number, to: number, active?: string) => (
    <Box on="review" active={active} b={{ x: (from + to) / 2, y: 6, w: to - from, d: 8, h: 32 }} />
  );

  const contents: Record<StageId, React.ReactNode> = {
    apps: APPS.map((b) => <Box key={b.id} b={b} on="apps" active={colour("apps")} />),
    review: (
      <>
        {wall(-98, 18, show ? undefined : TONE.flow)}
        {refused && <g className="lab-pop">{wall(18, 70, TONE.decide)}</g>}
        {wall(70, 98, show ? undefined : TONE.flow)}
        {BARS.map((h, i) => (
          <Box key={i} on="review" b={{ x: -66 + i * 32, y: 66, w: 18, d: 18, h }} />
        ))}
      </>
    ),
    builder: PATTERNS.map((t) => (
      <PatternTile key={t.name} t={t} active={!show || t.name === "coordinator" ? colour("builder") : undefined} />
    )),
    hub: BLOCKS.map((b) => (
      <Box key={b.id} b={b} on="hub"
        active={(show ? b.id === show.block : OVERVIEW_BLOCKS.includes(b.id)) ? colour("hub") : undefined} />
    )),
    tools: (
      <>
        <path d={ALL_PEGS} stroke="var(--muted-foreground)" strokeWidth={2} strokeLinecap="round" />
        {show?.block !== undefined && at("tools") && (
          <path d={pegPath(show.block)} stroke={colour("tools")} strokeWidth={4} strokeLinecap="round" />
        )}
        {!show && <path d={OVERVIEW_BLOCKS.map(pegPath).join("")} stroke={TONE.flow} strokeWidth={3.5} strokeLinecap="round" />}
      </>
    ),
    platform: (
      <>
        <path d={line([project(-222, 180, PLATES.platform.level), project(205, 180, PLATES.platform.level)])}
          stroke={INK} strokeWidth={1.4} strokeDasharray="6 5" />
        {HOLDINGS.map((s) => (
          <g key={s.name}>
            {/* The box stops just behind the pipe so the route stays visible. */}
            <Box on="platform" active={show ? (at("platform") && toneOf(seen[0])) : TONE.flow} b={{ x: s.x, y: PIPE_Y - 34, w: 52, d: 44, h: s.h }} />
            <FlatText on="platform" x={s.x} y={PIPE_Y + 46}>{s.name}</FlatText>
          </g>
        ))}
      </>
    ),
  };

  return (
    <svg viewBox="-20 8 1050 984" className="block h-auto w-[124%] max-w-none md:w-full" role="img" aria-label={label} fill="none">
      <defs>
        <pattern id="lab-hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M0 0v5" stroke={INK} strokeWidth="1" opacity="0.55" />
        </pattern>
        {Object.values(TONE).map((c) => (
          <pattern key={c} id={`lab-dots-${c.slice(6, -1)}`} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
            <circle cx="2.5" cy="2.5" r="1.7" fill={c} />
          </pattern>
        ))}
      </defs>

      {/* Bottom plate first, so each layer correctly hides what is behind it. */}
      {[...STAGES].reverse().map((id) => {
        const { level, half, name, detail, project: owner } = PLATES[id];
        const step = at(id);
        const marked = owner !== undefined && (owner === selected || owner === hovered);
        const inside = routes.filter((s) => s.stage === id && !s.outside);
        const edge = project(half, -half, level)[0];
        /* The hub's route runs over its rooftops; the others run on the plate. */
        const partsFirst = id === "hub";
        return (
          <g
            key={id}
            className="lab-layer"
            data-hover={owner !== undefined && owner === hovered ? "" : undefined}
            style={{ "--lift": `${(PLATES.platform.level - level) * 0.7}px`, cursor: owner ? "pointer" : undefined } as React.CSSProperties}
            onClick={owner && (() => onSelect(owner))}
            onPointerEnter={owner && (() => onHover(owner))}
            onPointerLeave={owner && (() => onHover(null))}
          >
            <g className="lab-body" pointerEvents="none">
              <Plate id={id} marked={marked} />
              {partsFirst && contents[id]}
              {inside.map(drawRoute)}
              {!partsFirst && contents[id]}
              {seen.filter((s) => s.stage === id && s === now).map(drawCross)}
            </g>
            {/* The hit area stays put while the layer rises, so hovering its edge
                cannot make it flicker. */}
            {owner && (
              <polygon fill="transparent" points={poly([project(-half, half, level), project(-half, -half, level), project(half, -half, level),
                project(half, -half, level, -THICK), project(half, half, level, -THICK), project(-half, half, level, -THICK)])} />
            )}
            <g className="lab-label max-md:hidden">
              <path d={`M${edge + 8} ${level}H858`} stroke="var(--muted-foreground)" strokeWidth={1} strokeDasharray="2 5" />
              <text x={868} y={level - 1} fontSize={23} fontWeight={marked ? 800 : 600} fill={INK}>{name}</text>
              <text x={868} y={level + 21} fontSize={18} fill={step ? toneOf(step) : "var(--muted-foreground)"} fontWeight={step ? 600 : 400}>
                {step ? step.note : detail}
              </text>
            </g>
          </g>
        );
      })}
      <g pointerEvents="none">{routes.filter((s) => s.outside).map(drawRoute)}</g>
    </svg>
  );
}
