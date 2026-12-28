/* ============================================================================
   NAVIGATION
   ----------------------------------------------------------------------------
   `id` must match the `id` attribute on the corresponding <section> in
   src/app/page.tsx — the navbar uses it for scroll-spy highlighting.
   ========================================================================= */

export const navLinks = [
  { id: "work", label: "Work", href: "/#work" },
  { id: "about", label: "About", href: "/#about" },
  { id: "skills", label: "Skills", href: "/#skills" },
  { id: "experience", label: "Experience", href: "/#experience" },
  { id: "writing", label: "Writing", href: "/#writing" },
  { id: "contact", label: "Contact", href: "/#contact" },
] as const;

export type NavLink = (typeof navLinks)[number];
