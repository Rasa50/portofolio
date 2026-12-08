import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { processSteps } from "@/data/process";
import { padIndex } from "@/lib/utils";

export function HowIBuild() {
  return (
    <Section bordered>
      <Container>
        <SectionHeading
          eyebrow="How I Build"
          title="From problem to deployment."
          description="A repeatable process for turning requirements into working software."
        />

        <div className="mt-10 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <ol className="relative max-w-3xl">
              {processSteps.map((step, index) => {
                const isLast = index === processSteps.length - 1;

                return (
                  <li
                    key={step.title}
                    className="relative flex gap-5 pb-8 last:pb-0"
                  >
                    {!isLast ? (
                      <span
                        className="absolute left-[15px] top-8 h-[calc(100%-1.75rem)] w-px bg-gradient-to-b from-accent/40 to-line"
                        aria-hidden="true"
                      />
                    ) : null}

                    <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-accent/40 bg-accent-soft font-mono text-[11px] font-semibold text-accent shadow-[0_0_8px_-2px_rgba(32,164,243,0.3)]">
                      {padIndex(index + 1)}
                    </span>

                    <div className="pt-0.5">
                      <h3 className="text-base font-semibold text-ink">
                        {step.title}
                      </h3>
                      <p className="mt-1 max-w-md text-sm leading-relaxed text-muted">
                        {step.description}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="flex flex-col justify-between gap-6 rounded-xl border border-line bg-surface/90 backdrop-blur-sm p-6 shadow-sm transition-all duration-300 hover:border-accent/40 hover:shadow-glow sm:p-8">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent font-medium">
                engineering flow
              </p>
              <p className="mt-4 font-mono text-sm leading-8 text-ink">
                Understand
                <span className="text-accent font-bold"> → </span>
                Design
                <span className="text-accent font-bold"> → </span>
                Build
                <span className="text-accent font-bold"> → </span>
                Integrate
                <span className="text-accent font-bold"> → </span>
                Test
                <span className="text-accent font-bold"> → </span>
                Deploy
              </p>
            </div>

            <div className="rounded-lg border border-accent/25 bg-accent-soft/30 p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent font-medium">
                focus
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                The goal is not just a working interface, but a system that
                handles data, integrates with other parts, and can be shipped.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
