import { Agent } from "@/lib/quantum/types";
import { formatTime, trendTone } from "@/components/quantum/format";
import { MetricPill, Panel, ProgressBar, StatusBadge, TrendSparkline } from "@/components/quantum/ui";

export const AgentDetailPanel = ({ agent }: { agent?: Agent }) => {
  if (!agent) {
    return (
      <Panel title="Agent Detail" subtitle="Select an agent from the board">
        <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/50 p-4 text-sm text-zinc-400">
          No agent selected.
        </div>
      </Panel>
    );
  }

  return (
    <Panel
      title="Agent Detail"
      subtitle="Decision history, learning curve, recent changes, and live performance metrics"
      className="h-full"
    >
      <div className="flex items-center justify-between gap-2">
        <div>
          <p className="text-base font-semibold text-zinc-100">{agent.name}</p>
          <p className="text-xs text-zinc-400">{agent.role}</p>
        </div>
        <StatusBadge stage={agent.stage} />
      </div>

      <div className="mt-3 rounded-xl border border-zinc-800 bg-zinc-900/60 p-3">
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="text-[11px] uppercase tracking-[0.16em] text-zinc-500">Performance indicator</p>
            <p className="mt-1 text-2xl font-semibold text-zinc-100">{agent.performance.toFixed(1)}%</p>
          </div>
          <div className={`text-sm font-medium ${trendTone(agent.improvementTrend)}`}>
            {agent.improvementTrend >= 0 ? "▲" : "▼"} {Math.abs(agent.improvementTrend).toFixed(1)}
          </div>
        </div>
        <div className="mt-3">
          <div className="mb-1 flex justify-between text-[11px] text-zinc-500">
            <span>Learning progress</span>
            <span>{agent.learningProgress.toFixed(1)}%</span>
          </div>
          <ProgressBar value={agent.learningProgress} />
        </div>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2">
        <MetricPill label="Accuracy" value={agent.metrics.accuracy} />
        <MetricPill label="Reliability" value={agent.metrics.reliability} />
        <MetricPill label="Speed" value={agent.metrics.speed} />
      </div>

      <div className="mt-3 rounded-xl border border-zinc-800 bg-zinc-900/60 p-3">
        <div className="flex items-end justify-between">
          <p className="text-xs font-medium text-zinc-300">Learning curve</p>
          <p className="text-[11px] text-zinc-500">{agent.iterations.toLocaleString()} iterations</p>
        </div>
        <div className="mt-2">
          <TrendSparkline values={agent.trendPoints} />
        </div>
      </div>

      <div className="mt-3 grid min-h-0 gap-3 xl:grid-cols-1">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-3">
          <p className="text-xs font-medium text-zinc-300">Recent changes</p>
          <ul className="mt-2 space-y-1 text-xs text-zinc-400">
            {agent.recentChanges.slice(0, 5).map((change, index) => (
              <li key={`${change}-${index}`} className="rounded-lg border border-zinc-800/80 bg-zinc-950/70 px-2 py-1.5">
                {change}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-3">
          <p className="text-xs font-medium text-zinc-300">Decision history</p>
          <div className="mt-2 max-h-[220px] space-y-1 overflow-y-auto pr-1">
            {agent.decisionHistory.slice(0, 8).map((entry) => (
              <div key={entry.id} className="rounded-lg border border-zinc-800/70 bg-zinc-950/70 px-2 py-1.5">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-[11px] text-zinc-300">{entry.scenario}</p>
                  <span className="text-[10px] text-zinc-500">{formatTime(entry.timestamp)}</span>
                </div>
                <p className="mt-1 text-[10px] uppercase tracking-[0.12em] text-zinc-500">
                  {entry.outcome} • score {entry.score}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Panel>
  );
};
