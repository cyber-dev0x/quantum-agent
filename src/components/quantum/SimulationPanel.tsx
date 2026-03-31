import { formatRelative, formatTime } from "@/components/quantum/format";
import { Panel } from "@/components/quantum/ui";
import { Agent, SimulationRun, SimulationScenario } from "@/lib/quantum/types";

export const SimulationPanel = ({
  scenarios,
  runs,
  agents,
  onRun,
}: {
  scenarios: SimulationScenario[];
  runs: SimulationRun[];
  agents: Agent[];
  onRun: (scenario: SimulationScenario) => void;
}) => {
  const agentMap = new Map(agents.map((agent) => [agent.id, agent]));
  const runningScenarioIds = new Set(runs.filter((run) => run.status === "running").map((run) => run.scenarioId));

  return (
    <Panel title="Simulation Mode" subtitle="Run test scenarios, observe behavior, and compare outcomes">
      <div className="grid gap-2 sm:grid-cols-2">
        {scenarios.map((scenario) => {
          const isRunning = runningScenarioIds.has(scenario.id);

          return (
            <div key={scenario.id} className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold text-zinc-200">{scenario.name}</p>
                  <p className="text-[11px] text-zinc-500">
                    {scenario.domain} • complexity {scenario.complexity}
                  </p>
                </div>
                <button
                  type="button"
                  disabled={isRunning}
                  onClick={() => onRun(scenario)}
                  className="rounded-lg border border-violet-400/35 bg-violet-500/10 px-2 py-1 text-[11px] font-medium text-violet-200 transition disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isRunning ? "Running" : "Run"}
                </button>
              </div>
              <p className="mt-2 text-[11px] text-zinc-400">{scenario.description}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-3 rounded-xl border border-zinc-800 bg-zinc-900/50 p-3">
        <div className="mb-2 flex items-center justify-between">
          <p className="text-xs font-medium text-zinc-300">Recent simulation outcomes</p>
          <p className="text-[11px] text-zinc-500">{runs.length} total runs</p>
        </div>

        <div className="max-h-[240px] space-y-1 overflow-y-auto pr-1">
          {runs.slice(0, 8).map((run) => {
            const winnerName = run.winnerAgentId ? agentMap.get(run.winnerAgentId)?.name : "-";
            return (
              <div key={run.id} className="rounded-lg border border-zinc-800/80 bg-zinc-950/70 px-2 py-2 text-[11px]">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate font-medium text-zinc-200">{run.scenarioName}</p>
                  <span
                    className={`rounded-full px-2 py-0.5 uppercase tracking-[0.1em] ${
                      run.status === "running"
                        ? "bg-cyan-400/15 text-cyan-300"
                        : run.status === "completed"
                          ? "bg-emerald-400/15 text-emerald-300"
                          : "bg-rose-400/15 text-rose-300"
                    }`}
                  >
                    {run.status}
                  </span>
                </div>
                <p className="mt-1 text-zinc-400">
                  Winner: <span className="text-zinc-200">{winnerName ?? "-"}</span> • Avg score {run.averageScore.toFixed(1)}
                </p>
                <p className="mt-1 text-zinc-500">
                  Started {formatRelative(run.startedAt)} ({formatTime(run.startedAt)})
                </p>
              </div>
            );
          })}

          {runs.length === 0 ? <p className="text-xs text-zinc-500">No simulations yet.</p> : null}
        </div>
      </div>
    </Panel>
  );
};
