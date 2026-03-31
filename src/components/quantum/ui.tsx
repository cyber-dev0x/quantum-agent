import { stageAccentClass, stageLabel } from "@/lib/quantum/engine";
import { LearningStage } from "@/lib/quantum/types";
import { ReactNode } from "react";

const cn = (...values: Array<string | false | null | undefined>) => values.filter(Boolean).join(" ");

export const Panel = ({
  title,
  subtitle,
  actions,
  className,
  children,
}: {
  title?: string;
  subtitle?: string;
  actions?: ReactNode;
  className?: string;
  children: ReactNode;
}) => (
  <section
    className={cn(
      "rounded-2xl border border-zinc-800/80 bg-zinc-950/65 p-4 shadow-[0_0_0_1px_rgba(45,212,191,0.05),0_18px_44px_-22px_rgba(16,185,129,0.42)] backdrop-blur-md",
      className,
    )}
  >
    {(title || subtitle || actions) && (
      <header className="mb-3 flex items-start justify-between gap-3">
        <div>
          {title ? <h3 className="text-sm font-semibold tracking-wide text-zinc-100">{title}</h3> : null}
          {subtitle ? <p className="mt-1 text-xs text-zinc-400">{subtitle}</p> : null}
        </div>
        {actions ? <div>{actions}</div> : null}
      </header>
    )}
    {children}
  </section>
);

export const StatusBadge = ({ stage }: { stage: LearningStage }) => (
  <span
    className={cn(
      "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider",
      stageAccentClass[stage],
    )}
  >
    <span className={cn("h-1.5 w-1.5 rounded-full", stage !== "idle" && "animate-pulse bg-current")} />
    {stageLabel[stage]}
  </span>
);

export const ProgressBar = ({ value }: { value: number }) => {
  const safeValue = Math.min(100, Math.max(0, value));

  return (
    <div className="h-2 overflow-hidden rounded-full bg-zinc-800">
      <div
        className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-violet-400 to-emerald-400 transition-all duration-700"
        style={{ width: `${safeValue}%` }}
      />
    </div>
  );
};

export const MetricPill = ({ label, value }: { label: string; value: number }) => (
  <div className="rounded-xl border border-zinc-800 bg-zinc-900/80 px-2.5 py-2">
    <p className="text-[10px] uppercase tracking-[0.14em] text-zinc-500">{label}</p>
    <p className="mt-1 text-sm font-semibold text-zinc-200">{value.toFixed(1)}%</p>
  </div>
);

export const TrendSparkline = ({ values }: { values: number[] }) => {
  const segment = values.slice(-10);
  const max = Math.max(...segment, 1);

  return (
    <div className="flex h-8 items-end gap-1">
      {segment.map((value, index) => (
        <span
          key={`${value}-${index}`}
          className="w-1.5 rounded-t-md bg-gradient-to-t from-cyan-500/60 to-emerald-300/90"
          style={{ height: `${Math.max(16, Math.round((value / max) * 100))}%` }}
        />
      ))}
    </div>
  );
};
