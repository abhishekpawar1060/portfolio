import { site } from "@/data/site";
import { GitHubIcon, LinkedInIcon, LeetCodeIcon, MediumIcon } from "@/components/ui/icons";

/* Remove any entry you don't want shown. The URLs live in data/site.ts */
const links = [
  { label: "GitHub", href: site.socials.github, Icon: GitHubIcon },
  { label: "LinkedIn", href: site.socials.linkedin, Icon: LinkedInIcon },
  { label: "LeetCode", href: site.socials.leetcode, Icon: LeetCodeIcon },
  { label: "Medium", href: site.socials.medium, Icon: MediumIcon },
];

export default function SocialLinks() {
  return (
    <ul className="flex flex-wrap gap-x-6">
      {links.map(({ label, href, Icon }) => (
        <li key={label}>
          <a href={href} target="_blank" rel="noreferrer noopener" className="link-ink inline-flex min-h-10 items-center gap-2 font-semibold">
            <Icon className="size-[18px]" />
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}
