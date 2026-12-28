"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

/**
 * Light by default, with a toggle to the dark slate theme.
 *
 * `enableSystem` is off on purpose: the drawing is designed ink-on-paper first,
 * and the diagrams' small labels read best there.
 *
 * Motion on this site is CSS only, and globals.css switches it off under
 * prefers-reduced-motion. If you ever add a JS animation library, never branch
 * on the motion preference during render: the server cannot know it, the markup
 * will not match, and content can stay invisible. That bug once blanked most of
 * this page (see scripts/audit.js).
 */
export default function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
      {children}
    </NextThemesProvider>
  );
}
