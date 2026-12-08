import Link from "next/link";
import type { ReactNode } from "react";

import { cn, isPlaceholder } from "@/lib/utils";

interface SmartLinkProps {
  href?: string;
  children: ReactNode;
  className?: string;
  pendingClassName?: string;
  external?: boolean;
  title?: string;
  ariaLabel?: string;
}

export function SmartLink({
  href,
  children,
  className,
  pendingClassName,
  external,
  title,
  ariaLabel,
}: SmartLinkProps) {
  if (isPlaceholder(href)) {
    return (
      <span
        className={cn(
          "cursor-not-allowed border-dashed text-muted",
          className,
          pendingClassName,
        )}
        aria-disabled="true"
        aria-label={ariaLabel}
        title={title ?? href}
      >
        {children}
      </span>
    );
  }

  const resolvedHref = href as string;
  const isExternal =
    external ??
    (resolvedHref.startsWith("http") || resolvedHref.startsWith("mailto:"));

  if (isExternal) {
    return (
      <a
        href={resolvedHref}
        className={className}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
        title={title}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      href={resolvedHref}
      className={className}
      aria-label={ariaLabel}
      title={title}
    >
      {children}
    </Link>
  );
}
