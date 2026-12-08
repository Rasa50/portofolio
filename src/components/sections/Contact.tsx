import { ArrowRight, Mail } from "lucide-react";

import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SmartLink } from "@/components/ui/SmartLink";
import { site } from "@/data/site";
import { isPlaceholder } from "@/lib/utils";

const contactItems = [
  {
    label: "Email",
    value: site.email,
    href: isPlaceholder(site.email) ? undefined : `mailto:${site.email}`,
    icon: Mail,
  },
  {
    label: "GitHub",
    value: site.github,
    href: site.github,
    icon: GitHubIcon,
  },
  {
    label: "LinkedIn",
    value: site.linkedin,
    href: site.linkedin,
    icon: LinkedInIcon,
  },
];

export function Contact() {
  const emailHref = isPlaceholder(site.email)
    ? undefined
    : `mailto:${site.email}`;

  return (
    <Section id="contact" bordered>
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1fr_0.95fr] lg:gap-16">
          <div>
            <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
              <span className="h-px w-5 bg-accent shadow-[0_0_6px_#20A4F3]" aria-hidden="true" />
              <span className="font-semibold text-accent">Contact</span>
            </p>
            <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-5xl">
              Let&apos;s build something useful.
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
              Have a project, a role, or an idea worth building? Reach out by
              email or connect on GitHub and LinkedIn.
            </p>

            <div className="mt-8">
              <ButtonLink
                href={emailHref}
                size="md"
                ariaLabel="Get in Touch"
              >
                Get in Touch
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>

              {isPlaceholder(site.email) ? (
                <p className="mt-3 font-mono text-[11px] text-muted">
                  {site.email}
                </p>
              ) : null}
            </div>
          </div>

          <div className="divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface/90 backdrop-blur-sm shadow-sm">
            {contactItems.map((item) => {
              const Icon = item.icon;

              return (
                <SmartLink
                  key={item.label}
                  href={item.href}
                  external
                  title={item.label}
                  className="group flex items-center justify-between gap-4 px-5 py-4 transition-all hover:bg-accent-soft/30 hover:pl-6"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <Icon
                      className="h-4 w-4 shrink-0 text-muted transition-colors group-hover:text-accent"
                      aria-hidden="true"
                    />
                    <span className="text-sm font-medium text-ink transition-colors group-hover:text-accent-dark">
                      {item.label}
                    </span>
                  </span>
                  <span className="truncate font-mono text-[11px] text-muted transition-colors group-hover:text-ink">
                    {item.value}
                  </span>
                </SmartLink>
              );
            })}
          </div>
        </div>
      </Container>
    </Section>
  );
}
