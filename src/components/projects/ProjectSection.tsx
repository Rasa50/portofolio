import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface ProjectSectionProps {
  index: string;
  title: string;
  children: ReactNode;
  className?: string;
}

export function ProjectSection({
  index,
  title,
  children,
  className,
}: ProjectSectionProps) {
  return (
    <section
      className={cn(
        "border-t border-line py-10 first:border-t-0 first:pt-0 sm:py-12",
        className,
      )}
    >
      <div className="flex items-baseline gap-3">
        <span className="font-mono text-[11px] text-accent">{index}</span>
        <h2 className="text-lg font-semibold tracking-tight text-ink sm:text-xl">
          {title}
        </h2>
      </div>
      <div className="mt-5 min-w-0">{children}</div>
    </section>
  );
}
