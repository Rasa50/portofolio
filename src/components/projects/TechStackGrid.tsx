import { Badge } from "@/components/ui/Badge";
import type { TechGroup } from "@/types/project";

interface TechStackGridProps {
  groups: TechGroup[];
}

export function TechStackGrid({ groups }: TechStackGridProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {groups.map((group) => (
        <div
          key={group.label}
          className="rounded-xl border border-line bg-surface p-4"
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
            {group.label}
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {group.items.map((item) => (
              <Badge key={item}>{item}</Badge>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
