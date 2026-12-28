"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

import { navLinks } from "@/data/navigation";
import { site } from "@/data/site";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  // Tracked only while on the homepage; derived below so leaving the page
  // clears the highlight without a state write.
  const [spied, setSpied] = useState<string>("");
  const active = isHome ? spied : "";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Scroll-spy. Watches the middle band of the viewport so a section counts as
     "active" when it's actually being read, not when its top edge grazes the
     bottom of the screen. Only meaningful on the homepage. */
  useEffect(() => {
    if (!isHome) return;

    const sections = navLinks
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => el !== null);

    if (!sections.length) return;

    /* The observer only reports changes, so keep the full set. An empty set
       means the hero is in view, and nothing should be highlighted. */
    const inView = new Set<string>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) inView.add(e.target.id);
          else inView.delete(e.target.id);
        }
        setSpied(sections.findLast((el) => inView.has(el.id))?.id ?? "");
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome]);

  /* Lock body scroll while the mobile menu is open. */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  /* Close the menu on Escape. */
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-colors",
          scrolled || menuOpen ? "border-foreground bg-background" : "border-transparent",
        )}
      >
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
          <Link href="/" className="group flex items-center gap-3" onClick={() => setMenuOpen(false)}>
            <span className="grid size-9 shrink-0 place-items-center rounded-sm border border-foreground bg-card text-sm font-bold transition-colors group-hover:border-iris group-hover:text-iris">
              {site.shortName}
            </span>
            {/* Hidden on very small screens so the mark has room to breathe */}
            <span className="hidden flex-col leading-tight sm:flex">
              <span className="text-sm font-semibold transition-colors group-hover:text-iris">{site.name}</span>
              <span className="text-xs text-muted-foreground">{site.role}</span>
            </span>
          </Link>

          {/* From lg: on tablets the links crowd out the name. */}
          <ul className="hidden items-center gap-6 lg:flex">
            {navLinks.map((link) => (
              <li key={link.id}>
                <Link
                  href={link.href}
                  aria-current={active === link.id ? "true" : undefined}
                  className={cn(
                    "block border-b-2 py-2 text-sm transition-colors hover:border-iris hover:text-iris",
                    active === link.id ? "border-foreground font-semibold" : "border-transparent text-muted-foreground",
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link href="/#contact" className="btn-line hidden min-h-9 px-4 sm:inline-flex">
              Get in touch
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="grid size-9 place-items-center rounded-sm border border-foreground transition-colors hover:border-iris hover:bg-card hover:text-iris lg:hidden"
            >
              {menuOpen ? <X className="size-[17px]" /> : <Menu className="size-[17px]" />}
            </button>
          </div>
        </nav>
        <div aria-hidden className="read-progress absolute inset-x-0 -bottom-0.5 h-[3px] bg-iris" />
      </header>

      {menuOpen && (
        <div className="menu-in fixed inset-0 z-40 overflow-y-auto overscroll-contain bg-background lg:hidden">
          {/* min-h-full centres the list when it fits and lets it scroll when
              it doesn't (phones held sideways); pt clears the header. */}
          <div className="flex min-h-full flex-col justify-center px-8 pb-10 pt-24">
            <ul>
              {navLinks.map((link) => (
                <li key={link.id}>
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="block border-b border-foreground py-4 text-3xl font-semibold tracking-tight transition-colors hover:text-iris"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <a href={`mailto:${site.email}`} className="link-ink mt-8 w-fit">
              {site.email}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
