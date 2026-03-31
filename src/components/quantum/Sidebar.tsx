import { NavSection, Agent } from "@/lib/quantum/types";
import { StatusBadge } from "@/components/quantum/ui";

export const Sidebar = ({
  items,
  active,
  onSelect,
  agents,
}: {
  items: NavSection[];
  active: NavSection;
  onSelect: (item: NavSection) => void;
  agents: Agent[];
}) => {
  const orderedAgents = [...agents].sort((a, b) => {
    const scoreA = a.stage === "idle" ? -1 : 1;
    const scoreB = b.stage === "idle" ? -1 : 1;
    return scoreB - scoreA || b.performance - a.performance;
  });

  return (
    <aside className="hidden w-72 flex-col border-r border-zinc-800/80 bg-zinc-950/95 p-4 lg:flex">
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/80 px-3 py-2">
        <p className="text-[11px] uppercase tracking-[0.18em] text-cyan-300">Quantum Agent</p>
        <p className="mt-1 text-xs text-zinc-400">Agents that learn, adapt, and improve in real time.</p>
      </div>

      <nav className="mt-4 space-y-1">
        {items.map((item) => {
          const isActive = item === active;
          return (
            <button
              key={item}
              type="button"
              onClick={() => onSelect(item)}
              className={`w-full rounded-xl border px-3 py-2 text-left text-sm transition ${
                isActive
                  ? "border-cyan-400/40 bg-cyan-500/10 text-cyan-100"
                  : "border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200"
              }`}
            >
              {item}
            </button>
          );
        })}
      </nav>

      <div className="mt-5 min-h-0 flex-1 overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/60">
        <div className="border-b border-zinc-800 px-3 py-2">
          <p className="text-xs font-medium text-zinc-200">Active Agents</p>
          <p className="text-[11px] text-zinc-500">Live learning status</p>
        </div>

        <div className="h-full overflow-y-auto px-2 pb-2 pt-1">
          {orderedAgents.map((agent) => (
            <div key={agent.id} className="mt-1 rounded-xl border border-zinc-800 bg-zinc-950/70 px-2 py-2">
              <div className="flex items-center justify-between gap-2">
                <p className="truncate text-xs font-semibold text-zinc-200">{agent.name}</p>
                <span className="text-[10px] text-zinc-500">{agent.performance.toFixed(1)}%</span>
              </div>
              <p className="mt-0.5 truncate text-[11px] text-zinc-400">{agent.role}</p>
              <div className="mt-2">
                <StatusBadge stage={agent.stage} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
};
