import { ProjectCard } from "@/components/projects/ProjectCard";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { featuredProjects } from "@/data/projects";
import { padIndex } from "@/lib/utils";

export function SelectedProjects() {
  return (
    <Section id="projects" bordered>
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Selected Projects"
            title="Selected Projects"
            description="Real applications across mobile, web, backend, and connected devices. Open a case study for the architecture and technical decisions."
          />
          <p className="shrink-0 font-mono text-[11px] text-muted">
            [{padIndex(featuredProjects.length)}] projects
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
