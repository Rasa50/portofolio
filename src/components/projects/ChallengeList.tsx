import { ArrowDown } from "lucide-react";

import { PendingInline } from "@/components/ui/Pending";
import type { Challenge } from "@/types/project";
import { isPlaceholder, padIndex } from "@/lib/utils";

interface ChallengeListProps {
  challenges: Challenge[];
}

function ChallengeStep({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
        {label}
      </p>
      <div className="mt-1.5">
        {isPlaceholder(value) ? (
          <PendingInline label={value} />
        ) : (
          <p className="text-sm leading-relaxed text-ink/90">{value}</p>
        )}
      </div>
    </div>
  );
}

export function ChallengeList({ challenges }: ChallengeListProps) {
  return (
    <div className="space-y-4">
      {challenges.map((challenge, index) => (
        <article
          key={`${challenge.title}-${index}`}
          className="overflow-hidden rounded-xl border border-line bg-surface"
        >
          <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3">
            <h3 className="text-sm font-semibold text-ink">
              {challenge.title}
            </h3>
            <span className="shrink-0 font-mono text-[10px] text-muted">
              C{padIndex(index + 1)}
            </span>
          </div>

          <div className="space-y-3 p-5">
            <ChallengeStep label="Challenge" value={challenge.challenge} />
            <div className="flex justify-center" aria-hidden="true">
              <ArrowDown className="h-3.5 w-3.5 text-muted" />
            </div>
            <ChallengeStep label="Approach" value={challenge.approach} />
            <div className="flex justify-center" aria-hidden="true">
              <ArrowDown className="h-3.5 w-3.5 text-muted" />
            </div>
            <ChallengeStep label="Solution" value={challenge.solution} />
          </div>
        </article>
      ))}
    </div>
  );
}
