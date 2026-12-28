import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import Container from "@/components/ui/Container";

export default function NotFound() {
  return (
    <section className="flex min-h-[70svh] items-center py-32">
      <Container size="wide">
        <h1 className="text-[clamp(2.5rem,7vw,4.5rem)] leading-none">Nothing indexed here.</h1>
        <p className="mt-5 max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
          Error 404. The retrieval came back empty: either the page moved, or the link was never grounded in the first place.
        </p>
        <Link href="/" className="btn-line mt-8">
          <ArrowLeft className="size-4" /> Back home
        </Link>
      </Container>
    </section>
  );
}
