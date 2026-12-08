import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";

import { ProjectMedia } from "@/components/projects/ProjectMedia";
import { Badge } from "@/components/ui/Badge";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import type { Project } from "@/types/project";
import { isPlaceholder } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const caseStudyHref = `/projects/${project.slug}`;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface/90 backdrop-blur-sm transition-all duration-300 hover:border-accent/40 hover:shadow-glow">
      <ProjectMedia
        media={project.preview}
        className="border-b border-line"
      />

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent font-medium">
          {project.category}
        </p>

        <h3 className="mt-2 text-xl font-semibold tracking-tight text-ink transition-colors group-hover:text-accent-dark">
          <Link href={caseStudyHref} className="rounded-sm">
            {project.name}
          </Link>
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-muted">
          {project.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <Badge key={tag}>{tag}</Badge>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-4">
          <Link
            href={caseStudyHref}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent-dark"
          >
            View Case Study
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>

          <div className="ml-auto flex items-center gap-3">
            {isPlaceholder(project.links.demo) ? null : (
              <a
                href={project.links.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-muted transition-colors hover:text-ink"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                Live Demo
              </a>
            )}
            {isPlaceholder(project.links.github) ? null : (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-muted transition-colors hover:text-ink"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                GitHub
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
