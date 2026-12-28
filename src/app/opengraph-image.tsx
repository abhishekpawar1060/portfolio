import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";

import { site } from "@/data/site";

/* ============================================================================
   OPEN GRAPH IMAGE — the 1200x630 card shown when the site is shared.
   ----------------------------------------------------------------------------
   Rendered in code rather than exported from a design tool, for two reasons:

   1. The text is real text. An image model asked to draw "Abhishek Pawar"
      produces convincing gibberish; this renders actual glyphs.
   2. It reads from data/site.ts, so changing your name or tagline updates
      the link preview automatically — no re-export, no drift.

   The portrait is embedded byte-for-byte from public/profile.jpg. It is
   never redrawn or "enhanced" — a subtly-wrong version of your own face is
   worse than no photo at all.
   ========================================================================= */

export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Inline a fixed local asset, since satori can't fetch from disk. */
function dataUri(bytes: Buffer, mime: string) {
  return `data:${mime};base64,${bytes.toString("base64")}`;
}

const INK = "#16181d";
const PAPER = "#f1efe8";

/** The light theme's sheet: ink frame, title, photo, and a title block below. */
export default async function OpengraphImage() {
  const photo = dataUri(readFileSync(join(process.cwd(), "public/profile.jpg")), "image/jpeg");

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", padding: 36, backgroundColor: PAPER, color: INK }}>
        <div style={{ display: "flex", flexDirection: "column", flex: 1, border: `3px solid ${INK}` }}>
          <div style={{ display: "flex", flex: 1, alignItems: "center", justifyContent: "space-between", padding: "0 52px" }}>
            <div style={{ display: "flex", flexDirection: "column", width: 660 }}>
              <div style={{ fontSize: 78, fontWeight: 700, letterSpacing: -3, lineHeight: 1.02 }}>{site.name}</div>
              <div style={{ marginTop: 24, fontSize: 34, lineHeight: 1.3 }}>{site.headline}</div>
              <div style={{ display: "flex", marginTop: 34, width: 200, height: 8, backgroundColor: "#1e3a9e" }} />
            </div>
            <div style={{ display: "flex", padding: 12, backgroundColor: "#ffffff", border: `2px solid ${INK}` }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photo} alt="" width={294} height={320} />
            </div>
          </div>
          <div style={{ display: "flex", borderTop: `3px solid ${INK}`, fontSize: 26 }}>
            {[site.role, site.location, "Google ADK, MCP, guardrails"].map((text, i) => (
              <div key={text} style={{ display: "flex", flex: i === 2 ? 1.6 : 1, padding: "20px 28px", borderLeft: i ? `2px solid ${INK}` : "none" }}>
                {text}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
