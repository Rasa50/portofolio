import {
  Database,
  Monitor,
  Radio,
  Server,
  Smartphone,
  Wrench,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { skillGroups } from "@/data/skills";

const groupIcons: Record<string, LucideIcon> = {
  Frontend: Monitor,
  Backend: Server,
  Database,
  Mobile: Smartphone,
  "Real-time & IoT": Radio,
  Tools: Wrench,
};

export function CoreStack() {
  return (
    <Section id="skills" bordered>
      <Container>
        <SectionHeading
          eyebrow="Core Stack"
          title="Technologies I build with."
          description="The tools I use across frontend, backend, data, mobile, and connected systems. Each project page lists the specific stack it uses."
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => {
            const Icon = groupIcons[group.title] ?? Monitor;

            return (
              <div
                key={group.title}
                className="group rounded-xl border border-line bg-surface/90 backdrop-blur-sm p-5 transition-all duration-300 hover:border-accent/40 hover:shadow-glow"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-line bg-paper text-ink transition-colors group-hover:border-accent/40 group-hover:bg-accent-soft group-hover:text-accent">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="text-sm font-semibold text-ink group-hover:text-accent-dark transition-colors">
                    {group.title}
                  </h3>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-muted">
                  {group.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <Badge key={item}>{item}</Badge>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
