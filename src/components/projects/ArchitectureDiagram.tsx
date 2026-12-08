import { ArrowDown } from "lucide-react";

import type { Architecture, ArchitectureStep } from "@/types/project";

interface ArchitectureDiagramProps {
  architecture: Architecture;
}

function Flow({ steps }: { steps: ArchitectureStep[] }) {
  return (
    <ol className="mx-auto flex w-full max-w-md flex-col items-stretch">
      {steps.map((step, index) => {
        const isLast = index === steps.length - 1;

        return (
          <li
            key={`${step.label}-${index}`}
            className="flex flex-col items-center"
          >
            <div className="w-full break-words rounded-lg border border-line bg-surface px-4 py-3 text-center shadow-sm transition-all hover:border-accent/40 hover:bg-accent-soft/20">
              <p className="font-mono text-xs font-semibold text-ink sm:text-[13px]">
                {step.label}
              </p>
              {step.detail ? (
                <p className="mt-1 font-mono text-[10px] leading-relaxed text-muted sm:text-[11px]">
                  {step.detail}
                </p>
              ) : null}
            </div>

            {!isLast ? (
              <span
                className="flex h-8 items-center justify-center text-accent"
                aria-hidden="true"
              >
                <ArrowDown className="h-4 w-4" />
              </span>
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}

export function ArchitectureDiagram({
  architecture,
}: ArchitectureDiagramProps) {
  return (
    <div className="min-w-0 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
          System flow
        </span>
        <span className="font-mono text-[10px] text-muted">top → bottom</span>
      </div>

      <div className="bg-grid-sm p-5 sm:p-8">
        <Flow steps={architecture.flow} />
      </div>

      {architecture.realtime ? (
        <div className="border-t border-line p-5 sm:p-8">
          <p className="mb-4 text-center font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
            {architecture.realtime.title}
          </p>
          <Flow steps={architecture.realtime.flow} />
        </div>
      ) : null}

      <p className="border-t border-line px-4 py-3 text-sm leading-relaxed text-muted">
        {architecture.summary}
      </p>

      {architecture.notes && architecture.notes.length > 0 ? (
        <ul className="space-y-1.5 border-t border-line px-4 py-3">
          {architecture.notes.map((note) => (
            <li key={note} className="text-xs leading-relaxed text-muted">
              {note}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
