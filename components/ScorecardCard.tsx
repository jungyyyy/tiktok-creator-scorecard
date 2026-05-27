import { ScorecardDimension } from "@/lib/types";
import { getScoreColorClass, getScoreRingClass } from "@/lib/score-colors";

interface ScorecardCardProps {
  dimension: ScorecardDimension;
}

export default function ScorecardCard({ dimension }: ScorecardCardProps) {
  const colorClass = getScoreColorClass(dimension.score);
  const ringClass = getScoreRingClass(dimension.score);

  return (
    <article
      className={`relative overflow-hidden rounded-2xl border bg-surface-raised p-6 transition-all hover:border-white/10 ${colorClass.split(" ").slice(2).join(" ")}`}
    >
      <div
        className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${ringClass}`}
      />

      <div className="relative flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="mb-3 flex items-center gap-2">
            <span className="text-2xl" role="img" aria-hidden="true">
              {dimension.emoji}
            </span>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-300">
              {dimension.name}
            </h3>
          </div>
          <p className="text-sm leading-relaxed text-gray-400">
            {dimension.explanation}
          </p>
        </div>

        <div
          className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border text-2xl font-bold ${colorClass}`}
        >
          {dimension.score}
        </div>
      </div>
    </article>
  );
}
