import { cn, isPlaceholder } from "@/lib/utils";

interface PendingInlineProps {
  label: string;
  className?: string;
}

export function PendingInline({ label, className }: PendingInlineProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border border-dashed border-line bg-paper px-2 py-1 font-mono text-[11px] leading-relaxed text-muted",
        className,
      )}
    >
      <span
        className="h-1 w-1 shrink-0 rounded-full bg-muted/70"
        aria-hidden="true"
      />
      {label}
    </span>
  );
}

interface TextOrPendingProps {
  value: string;
  className?: string;
}

export function TextOrPending({ value, className }: TextOrPendingProps) {
  if (isPlaceholder(value)) {
    return <PendingInline label={value} />;
  }

  return (
    <p className={cn("text-sm leading-relaxed text-muted", className)}>
      {value}
    </p>
  );
}

interface ParagraphsProps {
  items: string[];
  className?: string;
}

export function Paragraphs({ items, className }: ParagraphsProps) {
  return (
    <div className={cn("space-y-4", className)}>
      {items.map((item, index) => {
        if (isPlaceholder(item)) {
          return (
            <div
              key={`${item}-${index}`}
              className="rounded-lg border border-dashed border-line bg-paper px-4 py-3"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                TODO
              </p>
              <p className="mt-1.5 font-mono text-sm text-muted">{item}</p>
            </div>
          );
        }

        return (
          <p
            key={`${item}-${index}`}
            className="text-base leading-relaxed text-muted"
          >
            {item}
          </p>
        );
      })}
    </div>
  );
}
