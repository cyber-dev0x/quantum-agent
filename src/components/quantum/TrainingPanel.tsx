import { Agent, TrainingCycle } from "@/lib/quantum/types";
import { Panel, ProgressBar, StatusBadge } from "@/components/quantum/ui";

export const TrainingPanel = ({
  cycles,
  agents,
}: {
  cycles: TrainingCycle[];
  agents: Agent[];
}) => {
  const agentMap = new Map(agents.map((agent) => [agent.id, agent]));

  return (
    <Panel title="Learning System" subtitle="Feedback loops, adaptation stage, and iteration velocity">
      <div className="mb-3 grid grid-cols-2 gap-2 text-xs">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 px-3 py-2">
          <p className="text-zinc-500">Cycles running</p>
          <p className="mt-1 text-lg font-semibold text-zinc-200">{cycles.length}</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 px-3 py-2">
          <p className="text-zinc-500">Avg progress</p>
          <p className="mt-1 text-lg font-semibold text-zinc-200">
            {cycles.length
              ? (cycles.reduce((sum, cycle) => sum + cycle.progress, 0) / cycles.length).toFixed(1)
              : "0.0"}
            %
          </p>
        </div>
      </div>

      <div className="max-h-[280px] space-y-2 overflow-y-auto pr-1">
        {cycles.map((cycle) => {
          const agent = agentMap.get(cycle.agentId);
          if (!agent) return null;

          return (
            <div key={cycle.id} className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold text-zinc-200">{agent.name}</p>
                  <p className="text-[11px] text-zinc-500">{agent.role}</p>
                </div>
                <StatusBadge stage={agent.stage} />
              </div>

              <div className="mt-2">
                <div className="mb-1 flex justify-between text-[11px] text-zinc-500">
                  <span>Cycle progress</span>
                  <span>{cycle.progress.toFixed(1)}%</span>
                </div>
                <ProgressBar value={cycle.progress} />
              </div>

              <p className="mt-2 text-[11px] text-zinc-400">
                Iteration count: <span className="text-zinc-200">{agent.iterations.toLocaleString()}</span>
              </p>
            </div>
          );
        })}
      </div>
    </Panel>
  );
};
