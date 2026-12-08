import { Mail } from "lucide-react";

import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { Container } from "@/components/ui/Container";
import { SmartLink } from "@/components/ui/SmartLink";
import { site } from "@/data/site";
import { isPlaceholder } from "@/lib/utils";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line">
      <Container className="flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium text-ink">{site.name}</p>
          <p className="mt-1 text-xs leading-relaxed text-muted">
            © {year} · Built with Next.js, TypeScript, and Tailwind CSS.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
          <SmartLink
            href={site.github}
            external
            title="GitHub"
            className="inline-flex items-center gap-2 text-muted transition-colors hover:text-accent"
          >
            <GitHubIcon className="h-4 w-4" />
            <span>GitHub</span>
          </SmartLink>
          <SmartLink
            href={site.linkedin}
            external
            title="LinkedIn"
            className="inline-flex items-center gap-2 text-muted transition-colors hover:text-accent"
          >
            <LinkedInIcon className="h-4 w-4" />
            <span>LinkedIn</span>
          </SmartLink>
          <SmartLink
            href={isPlaceholder(site.email) ? undefined : `mailto:${site.email}`}
            external
            title="Email"
            className="inline-flex items-center gap-2 text-muted transition-colors hover:text-accent"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Email</span>
          </SmartLink>
        </div>
      </Container>
    </footer>
  );
}
