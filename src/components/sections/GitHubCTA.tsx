import { ArrowUpRight } from "lucide-react";

import { GitHubIcon } from "@/components/ui/BrandIcons";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { site } from "@/data/site";
import { isPlaceholder } from "@/lib/utils";

export function GitHubCTA() {
  return (
    <Section bordered className="py-16 sm:py-20">
      <Container>
        <div className="relative overflow-hidden rounded-xl border border-accent/30 bg-surface/90 backdrop-blur-sm p-6 shadow-sm transition-all duration-300 hover:border-accent/50 hover:shadow-glow sm:p-10">
          <div
            className="pointer-events-none absolute inset-0 bg-grid-accent [mask-image:linear-gradient(to_right,black,transparent_75%)]"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -right-12 -top-12 h-64 w-64 rounded-full bg-accent/20 blur-[80px]"
            aria-hidden="true"
          />

          <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] font-semibold text-accent">
                GitHub
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                More Code, Less Talk.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Explore more of my experiments, applications, and development
                work on GitHub.
              </p>
              {isPlaceholder(site.github) ? (
                <p className="mt-3 font-mono text-[11px] text-muted">
                  {site.github}
                </p>
              ) : null}
            </div>

            <div className="shrink-0">
              <ButtonLink
                href={site.github}
                external
                variant="primary"
                size="md"
                ariaLabel="Visit GitHub"
              >
                <GitHubIcon className="h-4 w-4" />
                Visit GitHub
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
