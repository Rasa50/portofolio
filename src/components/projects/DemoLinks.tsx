import type { ComponentType } from "react";
import { ExternalLink, Video } from "lucide-react";

import { ProjectMedia } from "@/components/projects/ProjectMedia";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import type { Project } from "@/types/project";
import { isPlaceholder } from "@/lib/utils";

interface DemoLinksProps {
  project: Project;
}

interface DemoRow {
  label: string;
  href?: string;
  placeholder: string;
  icon: ComponentType<{ className?: string }>;
}

export function DemoLinks({ project }: DemoLinksProps) {
  const rows: DemoRow[] = [
    {
      label: "Live Demo",
      href: project.links.demo,
      placeholder: "[Add Live Demo URL]",
      icon: ExternalLink,
    },
  ];

  if (project.showVideo) {
    rows.push({
      label: "Video Demo",
      href: project.links.video,
      placeholder: "[Add Video URL]",
      icon: Video,
    });
  }

  rows.push({
    label: "Repository",
    href: project.links.github,
    placeholder: "[Add GitHub URL]",
    icon: GitHubIcon,
  });

  return (
    <div className="space-y-4">
      <div className="divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface">
        {rows.map((row) => {
          const Icon = row.icon;

          return (
            <div
              key={row.label}
              className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <span className="flex items-center gap-2 text-sm font-medium text-ink">
                <Icon className="h-4 w-4 text-muted" aria-hidden="true" />
                {row.label}
              </span>

              {isPlaceholder(row.href) ? (
                <span className="font-mono text-[11px] text-muted">
                  {row.placeholder}
                </span>
              ) : (
                <a
                  href={row.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] text-accent transition-colors hover:text-accent-dark"
                >
                  Open
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          );
        })}
      </div>

      {project.screenshots.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {project.screenshots.map((media) => (
            <div
              key={`${media.src}-${media.alt}`}
              className="overflow-hidden rounded-xl border border-line bg-surface"
            >
              <ProjectMedia media={media} />
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-line bg-paper p-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
            Screenshots
          </p>
          <p className="mt-2 font-mono text-sm text-muted">[Add screenshot]</p>
          <p className="mt-1 text-xs leading-relaxed text-muted">
            Screens from the actual application will be added here.
          </p>
        </div>
      )}
    </div>
  );
}
