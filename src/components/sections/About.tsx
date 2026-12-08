import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

const facts = [
  { label: "Focus", value: "Full-stack development" },
  { label: "Approach", value: "Practical, project-driven" },
  { label: "Interests", value: "APIs, databases, integrations" },
];

export function About() {
  return (
    <Section id="about" bordered>
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <SectionHeading
            eyebrow="About"
            title="Learning by building real systems."
          />

          <div>
            <p className="text-base leading-relaxed text-muted">
              I&apos;m a Computer Science student interested in software
              development and building practical applications. I enjoy turning
              ideas and real-world problems into working software, from
              frontend interfaces and backend services to database and system
              integrations.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Most of my learning comes from building projects end to end:
              shaping the data model, writing the API, connecting the interface,
              and working through the problems that appear along the way.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className="group rounded-lg border border-line bg-surface/90 backdrop-blur-sm p-4 transition-all duration-200 hover:border-accent/40 hover:shadow-glow"
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent font-medium">
                    {fact.label}
                  </p>
                  <p className="mt-2 text-sm leading-snug text-ink font-medium">
                    {fact.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
