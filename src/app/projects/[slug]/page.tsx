import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, CircleDot } from "lucide-react";

import { ArchitectureDiagram } from "@/components/projects/ArchitectureDiagram";
import { ChallengeList } from "@/components/projects/ChallengeList";
import { DemoLinks } from "@/components/projects/DemoLinks";
import { ProjectHeader } from "@/components/projects/ProjectHeader";
import { ProjectMedia } from "@/components/projects/ProjectMedia";
import { ProjectSection } from "@/components/projects/ProjectSection";
import { TechStackGrid } from "@/components/projects/TechStackGrid";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PendingInline } from "@/components/ui/Pending";
import { Paragraphs } from "@/components/ui/Pending";
import {
  getAdjacentProject,
  getProjectBySlug,
  orderedProjects,
} from "@/data/projects";
import { isPlaceholder } from "@/lib/utils";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return orderedProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project not found" };
  }

  return {
    title: project.name,
    description: project.description,
    openGraph: {
      type: "article",
      title: project.name,
      description: project.description,
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const nextProject = getAdjacentProject(project.slug);
  const hasGithub = !isPlaceholder(project.links.github);

  return (
    <Container className="max-w-4xl py-10 sm:py-14">
      <ProjectHeader project={project} />

      <div className="mt-8">
        <div className="overflow-hidden rounded-xl border border-line bg-surface">
          <ProjectMedia media={project.preview} size="detail" />
        </div>
        {isPlaceholder(project.preview.src) ? (
          <p className="mt-2 font-mono text-[11px] leading-relaxed text-muted">
            Screenshot pending — a labeled placeholder is shown until the real
            application capture is added.
          </p>
        ) : project.preview.caption ? (
          <p className="mt-2 font-mono text-[11px] leading-relaxed text-muted">
            {project.preview.caption}
          </p>
        ) : null}
      </div>

      <div className="mt-10">
        <ProjectSection index="01" title="Overview">
          <Paragraphs items={project.overview} />
        </ProjectSection>

        <ProjectSection index="02" title="Problem">
          <Paragraphs items={project.problem} />
        </ProjectSection>

        <ProjectSection index="03" title="What I Built">
          <div className="grid gap-3 sm:grid-cols-2">
            {project.build.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-line bg-surface p-4"
              >
                <h3 className="text-sm font-semibold text-ink">
                  {item.title}
                </h3>
                <div className="mt-1.5">
                  {isPlaceholder(item.detail) ? (
                    <PendingInline label={item.detail} />
                  ) : (
                    <p className="text-sm leading-relaxed text-muted">
                      {item.detail}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </ProjectSection>

        <ProjectSection index="04" title="Architecture">
          <ArchitectureDiagram architecture={project.architecture} />
        </ProjectSection>

        <ProjectSection index="05" title="Technical Challenges">
          <ChallengeList challenges={project.challenges} />
        </ProjectSection>

        <ProjectSection index="06" title="Solution">
          <Paragraphs items={project.solutions} />
        </ProjectSection>

        <ProjectSection index="07" title="Tech Stack">
          <TechStackGrid groups={project.techStack} />
        </ProjectSection>

        <ProjectSection index="08" title="My Contribution">
          <ul className="space-y-3">
            {project.contribution.map((item, index) => (
              <li key={`${item}-${index}`} className="flex gap-3">
                <CircleDot
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                  aria-hidden="true"
                />
                {isPlaceholder(item) ? (
                  <PendingInline label={item} />
                ) : (
                  <span className="text-sm leading-relaxed text-muted">
                    {item}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </ProjectSection>

        <ProjectSection index="09" title="Demo">
          <DemoLinks project={project} />
        </ProjectSection>

        <ProjectSection index="10" title="GitHub">
          {hasGithub ? (
            <ButtonLink
              href={project.links.github}
              external
              variant="secondary"
              size="md"
              ariaLabel="Open repository"
            >
              Open Repository
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          ) : (
            <div className="rounded-xl border border-dashed border-line bg-paper p-5">
              <p className="font-mono text-sm text-muted">[Add GitHub URL]</p>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                Repository link will be added when available.
              </p>
            </div>
          )}
        </ProjectSection>
      </div>

      <nav
        className="mt-10 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between"
        aria-label="Project navigation"
      >
        <Link
          href="/#projects"
          className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          All projects
        </Link>

        {nextProject ? (
          <Link
            href={`/projects/${nextProject.slug}`}
            className="group inline-flex flex-wrap items-center gap-2 text-sm text-ink"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              Next project
            </span>
            <span className="font-medium">{nextProject.name}</span>
            <ArrowRight
              className="h-4 w-4 text-muted transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        ) : null}
      </nav>
    </Container>
  );
}
