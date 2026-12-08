import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";

import { GitHubIcon } from "@/components/ui/BrandIcons";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import type { Project } from "@/types/project";
import { isPlaceholder } from "@/lib/utils";

interface ProjectHeaderProps {
  project: Project;
}

export function ProjectHeader({ project }: ProjectHeaderProps) {
  const hasDemo = !isPlaceholder(project.links.demo);
  const hasGithub = !isPlaceholder(project.links.github);

  return (
    <header>
      <Link
        href="/#projects"
        className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted transition-colors hover:text-accent"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        All projects
      </Link>

      <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] font-semibold text-accent">
        {project.category}
      </p>

      <h1 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-5xl">
        {project.name}
      </h1>

      <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
        {project.description}
      </p>

      <div className="mt-6 flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (
          <Badge key={tag}>{tag}</Badge>
        ))}
      </div>

      {hasDemo || hasGithub ? (
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          {hasDemo ? (
            <ButtonLink
              href={project.links.demo}
              external
              size="md"
              ariaLabel="Live Demo"
            >
              Live Demo
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          ) : null}
          {hasGithub ? (
            <ButtonLink
              href={project.links.github}
              external
              variant="secondary"
              size="md"
              ariaLabel="GitHub repository"
            >
              <GitHubIcon className="h-4 w-4" />
              GitHub
            </ButtonLink>
          ) : null}
        </div>
      ) : null}
    </header>
  );
}
