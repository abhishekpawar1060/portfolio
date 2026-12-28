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

  /** The hero headline and the line under it. Keep the headline to one idea. */
  headline: "I build AI systems, from raw data to safe answers.",
  intro: "Data pipelines, tool servers, agents and guardrails for regulated clinical data.",

  /** The full positioning statement, used in search and link previews. */
  positioning:
    "I build multi-agent LLM systems for regulated clinical data, where a confidently wrong answer is a compliance problem rather than a bad demo. I led the teams behind a no-code agent builder on Google ADK and an MCP hub of 50+ servers and 700+ tools, and built the guardrails that decide what the system refuses to do.",

  /** One-line descriptor under the nav mark and in metadata. */
  tagline: "Multi-agent LLM systems for regulated clinical data.",

  location: "Pune, India",
  /** Shown in the hero and in the contact title block. Keep it short. */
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
