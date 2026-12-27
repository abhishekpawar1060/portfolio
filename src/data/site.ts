/* ============================================================================
   SITE CONFIG
   ----------------------------------------------------------------------------
   This single object feeds the nav, hero, footer, contact section and all
   page metadata. Change it once and it propagates everywhere.
   ========================================================================= */

export const site = {
  name: "Abhishek Pawar",
  shortName: "AP",
  role: "AI/ML Engineer",

  /** Rotating phrases in the hero. 3–5 works best. */
  roles: [
    "multi-agent systems",
    "MCP tool servers",
    "clinical data platforms",
    "LLM guardrails",
  ],

  /** The positioning statement — the most important sentence on the site. */
  positioning:
    "I build multi-agent LLM systems for regulated clinical data, where a confidently wrong answer is a compliance problem rather than a bad demo. I led the teams behind a no-code agent builder on Google ADK and an MCP hub of 50+ servers and 700+ tools, and built the guardrails that decide what the system refuses to do.",

  /** One-line descriptor under the nav mark and in metadata. */
  tagline: "Multi-agent LLM systems for regulated clinical data.",

  location: "Pune, India",
  /** Shown in the hero pill and beside the contact section's status dot.
   *  Keep it short — long text crowds the pill on narrow screens. */
  availability: "Open to AI/ML engineering roles",

  email: "abhishekpawar7218@gmail.com",
  resume: "/Abhishek_Pawar_Resume.pdf",

  socials: {
    github: "https://github.com/abhishekpawar1060",
    linkedin: "https://www.linkedin.com/in/abhishekpawar7218",
    leetcode: "https://leetcode.com/u/abhishekpawar7218",
    medium: "https://medium.com/@abhishekpawar7218",
  },

  /** Canonical URL — used for metadata + Open Graph. No trailing slash. */
  url: "https://portfolio-indol-rho-94.vercel.app",
} as const;

/** Headline stats in the hero. Every one of these is verifiable from work
 *  you've actually shipped — keep it that way. */
export const heroStats = [
  { value: "50+", label: "MCP servers in the hub I led" },
  { value: "700+", label: "Tools exposed to agents" },
  { value: "15+", label: "Applications kept in sync" },
] as const;
