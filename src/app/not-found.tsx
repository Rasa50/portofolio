import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";

import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
        404
      </p>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
        Page not found
      </h1>
      <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
        The page you are looking for does not exist or has moved.
      </p>
      <ButtonLink href="/" size="md" className="mt-8">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to home
      </ButtonLink>
    </Container>
  );
}
