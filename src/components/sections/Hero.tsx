import { ArrowRight } from "lucide-react";

import { GitHubIcon } from "@/components/ui/BrandIcons";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { site } from "@/data/site";
import { isPlaceholder } from "@/lib/utils";

const heroStack = ["TypeScript", "Node.js", "PostgreSQL", "React Native"];

export function Hero() {
  return (
    <Section
      id="home"
      className="relative overflow-hidden border-b border-line py-20 sm:py-24 lg:py-28"
    >
      {/* Hero Ambient Background Art */}
      <div
        className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_75%_65%_at_50%_0%,black,transparent)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-24 right-1/4 h-96 w-96 rounded-full bg-accent/15 blur-[100px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-10 h-72 w-72 rounded-full bg-accent/10 blur-[90px]"
        aria-hidden="true"
      />

      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="min-w-0 animate-in-up">
            <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
              <span className="h-px w-6 bg-accent shadow-[0_0_8px_#20A4F3]" aria-hidden="true" />
              <span className="font-semibold text-accent">{site.role}</span>
            </p>

            <h1 className="mt-5 text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl">
              {site.name}
            </h1>

            <p className="mt-6 max-w-xl text-balance text-lg font-medium leading-snug text-ink sm:text-xl">
              {site.tagline}
            </p>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
              I build applications from frontend to backend, working with APIs,
              databases, and the supporting technologies that connect them.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <ButtonLink href="/#projects" size="md">
                View Projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink
                href={site.github}
                variant="secondary"
                size="md"
                external
                ariaLabel="GitHub"
              >
                <GitHubIcon className="h-4 w-4" />
                GitHub
              </ButtonLink>
            </div>

            {isPlaceholder(site.github) ? (
              <p className="mt-3 font-mono text-[11px] text-muted">
                {site.github}
              </p>
            ) : null}

            <p className="mt-8 font-mono text-[11px] text-muted">
              <span className="font-bold text-accent">//</span> frontend · backend ·
              database · real-time · IoT
            </p>
          </div>

          <div className="min-w-0 animate-in-up [animation-delay:120ms]">
            <div className="group min-w-0 overflow-hidden rounded-xl border border-line bg-surface/90 shadow-sm backdrop-blur-sm transition-all duration-300 hover:border-accent/40 hover:shadow-glow">
              <div className="flex items-center justify-between border-b border-line px-4 py-3 bg-paper/60">
                <div className="flex items-center gap-1.5">
                  <span
                    className="h-2.5 w-2.5 rounded-full bg-red-400/80"
                    aria-hidden="true"
                  />
                  <span
                    className="h-2.5 w-2.5 rounded-full bg-amber-400/80"
                    aria-hidden="true"
                  />
                  <span
                    className="h-2.5 w-2.5 rounded-full bg-accent animate-pulse shadow-[0_0_6px_#20A4F3]"
                    aria-hidden="true"
                  />
                </div>
                <span className="font-mono text-[11px] font-medium text-accent">
                  rafi.ts
                </span>
              </div>

              <pre className="overflow-x-auto p-5 font-mono text-[12px] leading-6 text-ink sm:text-[13px]">
                <code className="block">
                  <span className="text-muted">const</span> rafi = {"{"}
                  {"\n"}
                  {"  "}
                  <span className="text-muted">role:</span>{" "}
                  <span className="text-accent">
                    &quot;Full-Stack Developer&quot;
                  </span>
                  ,{"\n"}
                  {"  "}
                  <span className="text-muted">focus:</span> [
                  <span className="text-accent">&quot;web apps&quot;</span>,{" "}
                  <span className="text-accent">&quot;backend systems&quot;</span>
                  ,{" "}
                  <span className="text-accent">&quot;connected solutions&quot;</span>
                  ],{"\n"}
                  {"  "}
                  <span className="text-muted">stack:</span> {"{"}
                  {"\n"}
                  {"    "}
                  <span className="text-muted">frontend:</span>{" "}
                  <span className="text-accent">React / Next.js / Vue</span>,
                  {"\n"}
                  {"    "}
                  <span className="text-muted">backend:</span>{" "}
                  <span className="text-accent">Node.js / Express</span>,{"\n"}
                  {"    "}
                  <span className="text-muted">data:</span>{" "}
                  <span className="text-accent">PostgreSQL / Prisma</span>,
                  {"\n"}
                  {"  "}
                  {"}"},{"\n"}
                  {"}"};
                </code>
              </pre>

              <div className="flex items-center justify-between border-t border-line px-4 py-2.5 font-mono text-[10px] text-muted">
                <span>typescript</span>
                <span>utf-8</span>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {heroStack.map((item) => (
                <div
                  key={item}
                  className="rounded-md border border-line bg-surface/90 px-2 py-1.5 text-center font-mono text-[10px] text-muted transition-colors hover:border-accent/40 hover:bg-accent-soft/40 hover:text-ink"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
