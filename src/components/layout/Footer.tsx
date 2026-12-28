import Link from "next/link";
import { ArrowUp } from "lucide-react";

import Container from "@/components/ui/Container";
import { navLinks } from "@/data/navigation";
import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="border-t border-foreground py-10">
      <Container size="wide">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="font-semibold">{site.name}</p>
            <p className="mt-1 max-w-xs text-sm text-muted-foreground">{site.tagline}</p>
            <p className="mt-3 text-sm text-muted-foreground">© {new Date().getFullYear()} {site.name}</p>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-x-6">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <Link href={link.href} className="inline-flex min-h-10 items-center text-sm underline-offset-4 transition-colors hover:text-iris hover:underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <a href="#top" className="btn-line w-fit">
            Back to top <ArrowUp className="size-4" />
          </a>
        </div>
      </Container>
    </footer>
  );
}
