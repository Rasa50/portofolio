import { BrowserMockup } from "@/components/projects/BrowserMockup";
import { PhoneMockup } from "@/components/projects/PhoneMockup";
import type { ProjectMedia as ProjectMediaType } from "@/types/project";
import { cn } from "@/lib/utils";

interface ProjectMediaProps {
  media: ProjectMediaType;
  size?: "card" | "detail";
  className?: string;
}

export function ProjectMedia({
  media,
  size = "card",
  className,
}: ProjectMediaProps) {
  return (
    <div
      className={cn(
        "flex w-full items-center justify-center overflow-hidden bg-grid-sm",
        size === "card"
          ? "h-[360px] px-6 py-7"
          : "min-h-[420px] px-3 py-10 sm:px-6 sm:py-14",
        className,
      )}
    >
      {media.kind === "mobile" ? (
        <PhoneMockup media={media} size={size} />
      ) : (
        <BrowserMockup media={media} size={size} />
      )}
    </div>
  );
}
