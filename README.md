# Portfolio

Next.js 16 (App Router) + React 19 + Tailwind v4. All motion is CSS.
Drawn like an engineering sheet: ink on paper by default, white line on slate
in the dark theme. All content lives in `src/data/`.

```bash
npm run dev     # http://localhost:3000
npm run build
npm run lint

# with the site running:
npm run audit   # rendering guard — fails on hydration errors / invisible text
npm run shots   # screenshots to .screenshots/ (gitignored)
```

## Visual checks

Both scripts drive your installed Chrome through `playwright-core`, so there's
no bundled browser download. If you don't have Chrome: `CHANNEL=msedge npm run shots`.
Point them elsewhere with `SHOT_URL=https://… npm run audit`.

**`npm run audit` is the one that matters.** It loads every route in both
themes *and* both motion modes, and fails if it finds a hydration mismatch or
text rendering at `opacity: 0`.

That check exists because of a real bug this repo shipped and then fixed:
branching on `useReducedMotion()` during render made the server emit
`opacity: 0` while the client emitted no animation props. React declines to
patch that mismatch, so entire sections stayed permanently invisible for anyone
with "reduce motion" enabled — while `build`, `tsc` and `lint` all passed
green. Motion is CSS only now, and `globals.css` turns it off under
`prefers-reduced-motion`; don't branch on that setting while rendering.

```bash
npm run shots                  # light theme, desktop
npm run shots -- dark mobile   # dark theme, 390px
```

## Editing the content

**You should not need to touch a component.** Everything lives in `src/data/`,
typed by `src/types/index.ts`, so TypeScript flags anything you miss.

| File | Feeds |
| --- | --- |
| `src/data/site.ts` | Name, role, headline, positioning statement, email, socials, résumé path, metadata |
| `src/data/projects.ts` | Project sheets, `/projects` index, and every `/projects/[slug]` case study |
| `src/data/skills.ts` | Skills, with proof and project links, + "Learning now" |
| `src/data/experience.ts` | Work history, education, certifications |
| `src/data/writing.ts` | Writing section |
| `src/data/navigation.ts` | Navbar/footer links (`id` must match a section `id` in `page.tsx`) |

A few longer prose blocks live in the component that renders them: the About bio,
principles and quick-stack in `src/components/sections/About.tsx`, and the section
headings and descriptions in each section file.

### Adding a project

Append an object to `projects` in `src/data/projects.ts`. The case study route
is prerendered from that array via `generateStaticParams()` — no new files.

The small drawing on each project is optional and lives in
`src/components/drawing/ProjectFigure.tsx`. The hero drawing and its replays are
in `src/components/drawing/drawing.ts`.

### Architecture diagrams

Each project has `approach.diagram`. Leave `image` undefined and the `stages`
data renders as a styled flow diagram. To use a real diagram, drop the file in
`public/` and set `image: "/diagrams/your-file.png"` — it replaces the fallback.

### Photo

Replace `public/profile.jpg`. It is used in About and in the link preview image.
A plain white background suits the white print frame.

### Résumé

Replace `public/Abhishek_Pawar_Resume.pdf` (path configurable via `site.resume`).

## Design system

Everything is driven by tokens at the top of `src/app/globals.css`. Light is
`:root`, dark is `.dark`; retheme the whole site from those two blocks.

**Colour has meaning.** Don't use one as decoration:

| Token | Meaning |
| --- | --- |
| `--foreground` | ink: what exists |
| `--iris` | blue: structure, movement, links, hover, focus |
| `--jade` | green: an answer came back |
| `--ember` | orange: a decision, a refusal or a retry |

**`--border` is for quiet rules only.** A line that carries meaning uses ink.

**Buttons and links use `btn-ink`, `btn-line` and `link-ink`**, so hover states
stay the same everywhere.

**Lines that draw in on scroll use `draw-in` with `pathLength={1}`.** Never add
`vector-effect: non-scaling-stroke` to them: it breaks the dash and leaves gaps.

**Type** is Archivo, wide for headings and normal for text. B612 Mono is only for
prompts and measurements. Swap fonts in `src/app/layout.tsx`.

Light is the default with an explicit toggle; `enableSystem` is off in
`src/components/providers/ThemeProvider.tsx`.

## Structure

```
src/
├── app/
│   ├── layout.tsx              fonts, metadata, theme, nav/footer
│   ├── page.tsx                homepage section order
│   ├── globals.css             design tokens + utilities
│   └── projects/
│       ├── page.tsx            full index (accordion)
│       └── [slug]/page.tsx     case study (SSG)
├── components/
│   ├── layout/                 Navbar (scroll-spy), Footer
│   ├── sections/               one file per homepage section
│   ├── drawing/                hero drawing, project figures, architecture diagram
│   └── ui/                     small shared pieces
├── data/                       ← all content lives here
└── types/                      content shapes
```
