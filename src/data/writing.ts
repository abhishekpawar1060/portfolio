import type { Post } from "@/types";

/* ============================================================================
   WRITING — published posts, newest first.
   ----------------------------------------------------------------------------
   `href` can be external (Substack, Medium, your newsletter) or an internal
   route if you later add MDX posts. To remove the section entirely, delete
   the <Writing /> import and usage in src/app/page.tsx.
   ========================================================================= */

export const posts: Post[] = [
  {
    slug: "the-things-i-do-for-reward",
    title: "The Things I Do for Reward",
    excerpt:
      "AI agents will circle a lagoon forever, pause Tetris to avoid losing, and rewrite your unit tests, all for reward. Why reward hacking happens, from old game bots to today's coding agents, and what builders can do about it.",
    date: "2026-12-19",
    tag: "Medium",
    href: "https://medium.com/@abhishekpawar7218/the-things-i-do-for-reward-141db19f981c",
  },
];
