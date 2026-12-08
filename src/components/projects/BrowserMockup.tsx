import Image from "next/image";
import { Monitor } from "lucide-react";

import type { ProjectMedia } from "@/types/project";
import { cn, isPlaceholder } from "@/lib/utils";

interface BrowserMockupProps {
  media: ProjectMedia;
  size?: "card" | "detail";
}

export function BrowserMockup({ media, size = "card" }: BrowserMockupProps) {
  const pending = isPlaceholder(media.src);

  return (
    <div
      className={cn(
        "w-full overflow-hidden rounded-lg border border-line bg-surface shadow-sm",
        size === "card" ? "max-w-[420px]" : "max-w-3xl",
      )}
    >
      <div className="flex items-center gap-1.5 border-b border-line bg-paper px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-line" aria-hidden="true" />
        <span className="h-2 w-2 rounded-full bg-line" aria-hidden="true" />
        <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
        <span className="ml-2 truncate rounded border border-accent/25 bg-accent-soft/40 px-2 py-0.5 font-mono text-[10px] text-accent font-medium">
          app preview
        </span>
      </div>

      <div className="relative aspect-[11/5] bg-grid-sm">
        {pending ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 px-4 text-center">
            <Monitor className="h-5 w-5 text-muted" aria-hidden="true" />
            <span className="font-mono text-[11px] leading-relaxed text-muted">
              {media.src}
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-muted/70">
              web application
            </span>
          </div>
        ) : (
          <Image
            src={media.src}
            alt={media.alt}
            fill
            priority={size === "detail"}
            className="object-cover object-top"
            sizes={
              size === "card"
                ? "(min-width: 1024px) 420px, (min-width: 640px) 50vw, 100vw"
                : "(min-width: 768px) 768px, 100vw"
            }
          />
        )}
      </div>
    </div>
  );
}
