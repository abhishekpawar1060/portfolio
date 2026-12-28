import type { Metadata, Viewport } from "next";
import { Archivo, B612_Mono } from "next/font/google";

import "./globals.css";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ThemeProvider from "@/components/providers/ThemeProvider";
import { site } from "@/data/site";

/* Archivo carries everything; its width axis lets headings run wide.
   B612 Mono is for measurements and prompts only. See globals.css. */
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

const b612Mono = B612_Mono({
  variable: "--font-b612-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.role}`,
    template: `%s · ${site.name}`,
  },
  description: site.positioning,
  keywords: [
    "AI Engineer",
    "Machine Learning Engineer",
    "LLM",
    "RAG",
    "Retrieval",
    "Agents",
    "MLOps",
    site.name,
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    title: `${site.name} — ${site.role}`,
    description: site.tagline,
    siteName: site.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.role}`,
    description: site.tagline,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  // The theme is a site setting, not the OS one, so this follows the default.
  themeColor: "#f1efe8",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      // next-themes writes the theme class here after mount
      suppressHydrationWarning
      // Next 16 no longer forces scroll-behavior back to `auto` during route
      // transitions unless this attribute is present. Without it, the global
      // `scroll-behavior: smooth` makes navigating to a case study animate a
      // long scroll instead of landing at the top.
      data-scroll-behavior="smooth"
      className={`${archivo.variable} ${b612Mono.variable}`}
    >
      <body id="top" className="min-h-svh bg-background text-foreground">
        <ThemeProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-sm focus:bg-iris focus:px-4 focus:py-2 focus:text-sm focus:text-background"
          >
            Skip to content
          </a>

          <Navbar />
          <main id="main">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
