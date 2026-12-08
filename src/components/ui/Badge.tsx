import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface BadgeProps {
  children: ReactNode;
  className?: string;
}

export function Badge({ children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border border-line bg-surface/90 px-2 py-1 font-mono text-[11px] leading-none text-muted transition-colors hover:border-accent/40 hover:text-ink hover:bg-accent-soft/40",
        className,
      )}
    >
      {children}
    </span>
  );
}
