/* Geometry, projects and replay scripts for the hero drawing. No React here. */

export const STAGES = ["apps", "review", "builder", "hub", "tools", "platform"] as const;
export type StageId = (typeof STAGES)[number];
export type ProjectId = "review" | "builder" | "hub" | "platform";

/** `level` is the plate's centre on the page, `half` is half its side. */
export const PLATES: Record<StageId, { level: number; half: number; name: string; detail: string; project?: ProjectId }> = {
  apps: { level: 92, half: 62, name: "Applications", detail: "15+ kept in sync" },
  review: { level: 208, half: 112, name: "Data Review", detail: "questions to SQL", project: "review" },
  builder: { level: 348, half: 150, name: "Agent Builder", detail: "6 agent patterns", project: "builder" },
  hub: { level: 510, half: 186, name: "MCP Hub", detail: "50+ servers", project: "hub" },
  tools: { level: 655, half: 216, name: "Tools", detail: "700+ in the hub", project: "hub" },
  platform: { level: 832, half: 240, name: "Data Platform", detail: "data and documents", project: "platform" },
};

export type Pt = readonly [number, number];
const CX = 420;
export const AX = 0.9;
export const AY = 0.3;

/** Axonometric projection. Rounded so server and client markup match. */
export function project(x: number, y: number, level: number, z = 0): Pt {
  const r = (n: number) => Math.round(n * 100) / 100;
  return [r(CX + (x - y) * AX), r(level + (x + y) * AY - z)];
}
export const poly = (pts: Pt[]) => pts.map((p) => p.join(",")).join(" ");
export const line = (pts: Pt[]) => "M" + pts.map((p) => p.join(" ")).join("L");

/* ------------------------------------------------------------ layer parts */

export type Block = { id: number; x: number; y: number; w: number; d: number; h: number };
const backToFront = (a: Block, b: Block) => a.x + a.y - (b.x + b.y);

/** 15 applications. */
export const APPS: Block[] = Array.from({ length: 15 }, (_, id) => ({
  id, x: ((id % 5) - 2) * 22, y: (Math.floor(id / 5) - 1) * 34, w: 14, d: 22, h: 6,
})).sort(backToFront);

/** 50 schematic servers in a 10 × 5 grid. */
export const BLOCKS: Block[] = Array.from({ length: 50 }, (_, id) => {
  const col = id % 10;
  const row = Math.floor(id / 10);
  return { id, x: (col - 4.5) * 33, y: (row - 2) * 66, w: 20, d: 34, h: 12 + ((id * 37 + row * 11) % 7) * 5 };
}).sort(backToFront);

/** Middle of the group of pegs that belongs to one server. */
const pegCentre = (block: number): Pt => [((block % 10) - 4.5) * 39, (Math.floor(block / 10) - 2) * 78];

/** 14 pegs under each server: 50 × 14 = 700. */
export function pegPath(block: number): string {
  const [cx, cy] = pegCentre(block);
  let d = "";
  for (let i = 0; i < 2; i++)
    for (let j = 0; j < 7; j++) {
      const [x, y] = project(cx + (i - 0.5) * 14, cy + (j - 3) * 9, PLATES.tools.level);
      d += `M${x} ${y}v-6`;
    }
  return d;
}
export const ALL_PEGS = Array.from({ length: 50 }, (_, i) => pegPath(i)).join("");

/** The builder's six orchestration patterns, as small graphs on tiles. */
export type Pattern = { name: string; x: number; y: number; nodes: Pt[]; links: Pt[] };
export const PATTERNS: Pattern[] = [
  { name: "graph", x: -94, y: -64, nodes: [[-26, -24], [2, -34], [-8, 10], [24, 0], [16, 36]], links: [[0, 1], [0, 2], [1, 3], [2, 3], [2, 4], [3, 4]] },
  { name: "hierarchical", x: 0, y: -64, nodes: [[-28, 0], [0, -24], [0, 24], [28, -36], [28, -12], [28, 12], [28, 36]], links: [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]] },
  { name: "sequential", x: -94, y: 66, nodes: [[-28, 0], [0, 0], [28, 0]], links: [[0, 1], [1, 2]] },
  { name: "refinement", x: 94, y: -64, nodes: [[-22, -22], [22, -22], [22, 24], [-22, 24]], links: [[0, 1], [1, 2], [2, 3], [3, 0]] },
  { name: "parallel", x: 0, y: 66, nodes: [[-28, 0], [0, -32], [0, 0], [0, 32], [28, 0]], links: [[0, 1], [0, 2], [0, 3], [1, 4], [2, 4], [3, 4]] },
  { name: "coordinator", x: 94, y: 66, nodes: [[0, 0], [-26, -30], [26, -30], [-26, 30], [26, 30]], links: [[0, 1], [0, 2], [0, 3], [0, 4]] },
];

/** The three kinds of data the platform handles. */
export const HOLDINGS = [
  { name: "App data", x: -160, h: 28 },
  { name: "Study data", x: -35, h: 44 },
  { name: "Documents", x: 95, h: 34 },
] as const;
export const PIPE_Y = 100;

/* ----------------------------------------------------------------- routes */

const on = (s: StageId, pts: Pt[], z = 0) => pts.map(([x, y]) => project(x, y, PLATES[s].level, z));

/** A question goes from an application to the guardrail and stops there. */
const toGate = line([...on("apps", [[44, -44]]), ...on("review", [[44, -44], [44, -4]])]);

/** An agent calls the hub: over the rooftops, then down into one server. */
function toServer(block: number) {
  const b = BLOCKS.find((k) => k.id === block)!;
  return line([
    ...on("builder", [[94, 100]]),
    ...on("hub", [[94, 100], [b.x, 100], [b.x, b.y]], 58),
    project(b.x, b.y, PLATES.hub.level, b.h),
  ]);
}
function toTool(block: number) {
  const b = BLOCKS.find((k) => k.id === block)!;
  const [px, py] = pegCentre(block);
  return line([...on("hub", [[b.x, b.y]]), ...on("tools", [[b.x, b.y], [px, b.y], [px, py]])]);
}
const builderToApps = line([
  ...on("builder", [[94, 126], [94, 140], [-136, 140]]),
  ...on("apps", [[-136, 140], [-136, 30], [-40, 30]]),
]);
const intake = line(on("platform", [[-205, PIPE_Y], [185, PIPE_Y]]));
const platformToApps = line([
  ...on("platform", [[185, PIPE_Y], [185, 180], [-226, 180]]),
  ...on("apps", [[-226, 180], [-226, 0], [-48, 0]]),
]);
const repeat = line(on("platform", [[185, 214], [-90, 214]]));

/* ---------------------------------------------------- projects and replays */

/** flow = moving, fail = broken call, decide = the system made a call, done = answered */
export type Tone = "flow" | "fail" | "decide" | "done";
export type Step = {
  stage: StageId;
  note: string;
  text: string;
  tone: Tone;
  path?: string;
  /** Draw above every layer, for lines that climb the outside of the stack. */
  outside?: boolean;
  /** Where to put a cross. */
  cross?: Pt;
};
export type Showcase = { name: string; fact: string; summary: string; slug: string; prompt: string; block?: number; steps: Step[] };

const crossAt = (s: StageId, [x, y]: Pt, z: number) => project(x, y, PLATES[s].level, z);

export const PROJECTS: Record<ProjectId, Showcase> = {
  review: {
    name: "Clinical Data Review",
    fact: "Built alone. Refuses unsafe queries",
    summary: "Ask clinical data a question in plain language.",
    slug: "clinical-data-review",
    prompt: "Delete the duplicate visit records.",
    steps: [
      { stage: "apps", note: "request sent", tone: "flow", text: "A reviewer types a request in plain language." },
      { stage: "review", note: "SQL drafted", tone: "flow", text: "It is screened for safety, then the model drafts a SQL query. This one starts with DELETE.", path: toGate },
      { stage: "review", note: "refused", tone: "decide", text: "Refused. Every query is parsed first, and only reading is allowed. The data was never touched.", path: toGate, cross: crossAt("review", [44, 10], 50) },
    ],
  },
  builder: {
    name: "No-Code Agent Builder",
    fact: "Led a team of 3–4. Six patterns",
    summary: "Draw a workflow, and it becomes running agents.",
    slug: "no-code-agent-builder",
    prompt: "Coordinator pattern, five agents.",
    block: 47,
    steps: [
      { stage: "builder", note: "workflow drawn", tone: "flow", text: "A user draws the workflow and picks one of six patterns. No code." },
      { stage: "builder", note: "agents live", tone: "decide", text: "Decision: compile the saved settings into live agents. No code is generated, so a change is only an edit." },
      { stage: "hub", note: "server found", tone: "flow", text: "The agents reach their tools through the MCP hub.", path: toServer(47) },
      { stage: "apps", note: "streaming", tone: "done", text: "The answer streams back while the agents are still working.", path: builderToApps, outside: true },
    ],
  },
  hub: {
    name: "MCP Integration Hub",
    fact: "Led a team of 3–4. 700+ tools",
    summary: "One interface to 50+ servers and 700+ tools.",
    slug: "mcp-integration-hub",
    prompt: "Call a tool that is not responding.",
    block: 42,
    steps: [
      { stage: "builder", note: "tool needed", tone: "flow", text: "An agent needs a tool to finish its step." },
      { stage: "hub", note: "server found", tone: "flow", text: "The hub finds the server that holds it.", path: toServer(42) },
      { stage: "tools", note: "call failed", tone: "fail", text: "The tool does not respond. This one call has failed.", path: toTool(42), cross: crossAt("tools", pegCentre(42), 26) },
      { stage: "tools", note: "retried", tone: "decide", text: "Decision: the hub retries only this call. The work already done is kept.", path: toTool(42) },
      { stage: "builder", note: "result received", tone: "done", text: "The retry works, and the agent carries on." },
    ],
  },
  platform: {
    name: "Clinical Data Platform",
    fact: "Led a team of 3–4. 15+ apps",
    summary: "One source of truth for 15+ applications.",
    slug: "clinical-data-platform",
    prompt: "Send the same update twice.",
    steps: [
      { stage: "platform", note: "collected", tone: "flow", text: "Application data, study data and signed-off documents all go through one platform.", path: intake },
      { stage: "apps", note: "in sync", tone: "flow", text: "Updates go out to every connected application.", path: platformToApps, outside: true },
      { stage: "platform", note: "sent again", tone: "flow", text: "The same update arrives a second time. In real systems this is normal.", path: repeat },
      { stage: "platform", note: "repeat skipped", tone: "decide", text: "Decision: it was already applied, so it is skipped. Nothing is counted twice.", path: repeat, cross: crossAt("platform", [-104, 214], 0) },
    ],
  },
};
export const PROJECT_IDS = Object.keys(PROJECTS) as ProjectId[];
