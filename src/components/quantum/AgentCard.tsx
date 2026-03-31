import { Agent } from "@/lib/quantum/types";
import { ProgressBar, StatusBadge, TrendSparkline } from "@/components/quantum/ui";
import { trendTone } from "@/components/quantum/format";

export const AgentCard = ({
  agent,
  selected,
  onSelect,
}: {
  agent: Agent;
  selected: boolean;
  onSelect: (id: string) => void;
}) => {
  const trendIcon = agent.improvementTrend >= 0 ? "▲" : "▼";

  return (
    <button
      type="button"
      onClick={() => onSelect(agent.id)}
      className={`group flex w-full flex-col rounded-2xl border bg-zinc-950/70 p-4 text-left transition duration-300 ${
        selected
          ? "border-cyan-400/45 shadow-[0_0_0_1px_rgba(56,189,248,0.22),0_18px_40px_-24px_rgba(34,197,94,0.7)]"
          : "border-zinc-800/90 hover:-translate-y-[1px] hover:border-zinc-700"
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-sm font-semibold text-zinc-100">{agent.name}</p>
          <p className="mt-0.5 text-xs text-zinc-400">{agent.role}</p>
        </div>
        <StatusBadge stage={agent.stage} />
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 px-2 py-2">
          <p className="text-[10px] uppercase tracking-[0.14em] text-zinc-500">Performance</p>
          <p className="mt-1 text-lg font-semibold text-zinc-200">{agent.performance.toFixed(1)}%</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 px-2 py-2">
          <p className="text-[10px] uppercase tracking-[0.14em] text-zinc-500">Trend</p>
          <p className={`mt-1 text-lg font-semibold ${trendTone(agent.improvementTrend)}`}>
            {trendIcon} {Math.abs(agent.improvementTrend).toFixed(1)}
          </p>
        </div>
      </div>

      <div className="mt-3 space-y-1.5">
        <div className="flex items-center justify-between text-[11px] text-zinc-500">
          <span>Learning stage progress</span>
          <span>{agent.learningProgress.toFixed(1)}%</span>
        </div>
        <ProgressBar value={agent.learningProgress} />
      </div>

      <div className="mt-3">
        <p className="text-[11px] text-zinc-500">Last action</p>
        <p className="mt-1 line-clamp-2 text-xs text-zinc-300">{agent.lastAction}</p>
      </div>

      <div className="mt-3 flex items-center justify-between">
        <div>
          <p className="text-[10px] uppercase tracking-[0.14em] text-zinc-500">Iterations</p>
          <p className="mt-1 text-xs font-medium text-zinc-200">{agent.iterations.toLocaleString()}</p>
        </div>
        <TrendSparkline values={agent.trendPoints} />
      </div>
    </button>
  );
};
