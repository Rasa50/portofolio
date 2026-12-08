"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FileText, Menu, X } from "lucide-react";

import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Home", href: "/#home", section: "home" },
  { label: "Projects", href: "/#projects", section: "projects" },
  { label: "About", href: "/#about", section: "about" },
  { label: "Skills", href: "/#skills", section: "skills" },
  { label: "Contact", href: "/#contact", section: "contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const navClickLock = useRef(false);
  const navClickTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    return () => {
      if (navClickTimer.current) clearTimeout(navClickTimer.current);
    };
  }, []);

  useEffect(() => {
    if (pathname !== "/") {
      setActiveSection("");
      return;
    }

    const onScroll = () => {
      if (navClickLock.current) return;

      const probe = window.scrollY + window.innerHeight * 0.35;
      let current = "home";
      let closestTop = Number.NEGATIVE_INFINITY;
      let isInsideSection = false;

      for (const item of navItems) {
        const element = document.getElementById(item.section);
        if (!element) continue;

        const top = element.getBoundingClientRect().top + window.scrollY;
        const bottom = top + element.offsetHeight;

        if (top <= probe && probe < bottom) {
          current = item.section;
          isInsideSection = true;
          break;
        }

        if (!isInsideSection && top <= probe && top > closestTop) {
          closestTop = top;
          current = item.section;
        }
      }

      setActiveSection(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  const currentSection = pathname.startsWith("/projects")
    ? "projects"
    : activeSection;

  const handleNavClick = (section: string) => {
    setOpen(false);
    setActiveSection(section);
    navClickLock.current = true;

    if (navClickTimer.current) clearTimeout(navClickTimer.current);
    navClickTimer.current = setTimeout(() => {
      navClickLock.current = false;
    }, 1800);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-paper/80 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link
          href="/#home"
          className="group flex min-w-0 items-center gap-3"
          aria-label={`${site.name} — home`}
        >
          <span className="hidden truncate text-sm font-semibold tracking-tight text-ink sm:block">
            {site.name}
          </span>
        </Link>

        <nav
          className="hidden items-center gap-7 md:flex"
          aria-label="Main navigation"
        >
          {navItems.map((item) => {
            const isActive = currentSection === item.section;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => handleNavClick(item.section)}
                className={cn(
                  "border-b-2 py-1 text-sm font-medium transition-colors",
                  isActive
                    ? "border-accent text-accent"
                    : "border-transparent text-muted hover:border-accent/40 hover:text-ink",
                )}
                aria-current={isActive ? "true" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:block">
          <ButtonLink
            href={site.resume}
            variant="secondary"
            size="sm"
            ariaLabel="Resume"
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            CV
          </ButtonLink>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line bg-surface text-ink transition-colors hover:bg-paper md:hidden"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </Container>

      {open ? (
        <div
          id="mobile-navigation"
          className="border-t border-line bg-paper md:hidden"
        >
          <Container className="flex flex-col py-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => handleNavClick(item.section)}
                className={cn(
                  "border-b-2 py-3 text-sm transition-colors hover:text-ink",
                  currentSection === item.section
                    ? "border-accent text-ink"
                    : "border-line/70 text-muted",
                )}
                aria-current={
                  currentSection === item.section ? "true" : undefined
                }
              >
                {item.label}
              </Link>
            ))}
            <ButtonLink
              href={site.resume}
              variant="secondary"
              size="md"
              className="my-3 w-full"
              ariaLabel="Resume"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              Resume
            </ButtonLink>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
