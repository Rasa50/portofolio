import Link from "next/link";
import type { ReactNode } from "react";

import { cn, isPlaceholder } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "sm" | "md";

interface ButtonStyleOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

const baseStyles =
  "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-200 disabled:pointer-events-none";

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-white shadow-sm hover:bg-accent-dark hover:shadow-[0_4px_20px_-4px_rgba(32,164,243,0.45)] active:translate-y-0.5",
  secondary:
    "border border-line bg-surface text-ink hover:border-accent/40 hover:bg-accent-soft/30 hover:text-accent-dark active:translate-y-0.5",
  ghost: "text-muted hover:text-accent hover:bg-accent-soft/40",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-9 px-3 text-sm",
  md: "h-11 px-5 text-sm",
};

export function buttonStyles({
  variant = "primary",
  size = "md",
  className,
}: ButtonStyleOptions = {}) {
  return cn(baseStyles, variantStyles[variant], sizeStyles[size], className);
}

interface ButtonLinkProps {
  href?: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  external?: boolean;
  ariaLabel?: string;
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  external,
  ariaLabel,
}: ButtonLinkProps) {
  if (isPlaceholder(href)) {
    return (
      <span
        className={buttonStyles({
          variant: "secondary",
          size,
          className: cn("cursor-not-allowed border-dashed text-muted", className),
        })}
        aria-disabled="true"
        aria-label={ariaLabel}
        title={href}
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
        className={buttonStyles({ variant, size, className })}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      href={resolvedHref}
      className={buttonStyles({ variant, size, className })}
      aria-label={ariaLabel}
    >
      {children}
    </Link>
  );
}
