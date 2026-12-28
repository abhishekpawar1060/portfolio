import type { Metadata } from "next";

import ProjectIndex from "@/components/sections/ProjectIndex";
import Container from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Projects",
  description: "Full index of case studies — retrieval, agents, ML systems and platform work.",
};

export default function ProjectsPage() {
  return (
    <Container size="wide" className="pb-24 pt-32">
      <h1 className="text-4xl sm:text-5xl">Everything, in order.</h1>
      <p className="mb-12 mt-4 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
        The full archive. Expand a row for the summary, or open the case study for the architecture and the numbers.
      </p>
      <ProjectIndex />
    </Container>
  );
}
