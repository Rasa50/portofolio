import Image from "next/image";
import { Smartphone } from "lucide-react";

import type { ProjectMedia } from "@/types/project";
import { cn, isPlaceholder } from "@/lib/utils";

interface PhoneMockupProps {
  media: ProjectMedia;
  size?: "card" | "detail";
}

export function PhoneMockup({ media, size = "card" }: PhoneMockupProps) {
  const pending = isPlaceholder(media.src);

  return (
    <div
      className={cn(
        "relative aspect-[9/19] rounded-[2.2rem] border border-ink/20 bg-ink p-[5px] shadow-sm",
        size === "card" ? "w-[132px] sm:w-[140px]" : "w-[220px] sm:w-[250px]",
      )}
    >
      <div className="relative h-full w-full overflow-hidden rounded-[1.95rem] bg-paper">
        <div
          className="absolute left-1/2 top-2 z-10 h-1.5 w-12 -translate-x-1/2 rounded-full bg-ink/20"
          aria-hidden="true"
        />

        {pending ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-grid-sm px-3 text-center">
            <Smartphone
              className="h-5 w-5 text-accent"
              aria-hidden="true"
            />
            <span className="font-mono text-[10px] leading-relaxed text-muted">
              {media.src}
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-muted/70">
              mobile app
            </span>
          </div>
        ) : (
          <Image
            src={media.src}
            alt={media.alt}
            fill
            priority={size === "detail"}
            className="object-cover object-top"
            sizes={size === "card" ? "140px" : "250px"}
          />
        )}

        <div
          className="absolute bottom-1.5 left-1/2 h-1 w-10 -translate-x-1/2 rounded-full bg-ink/20"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
