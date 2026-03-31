import { formatRelative, formatTime } from "@/components/quantum/format";
import { Panel } from "@/components/quantum/ui";
import { ActivityItem } from "@/lib/quantum/types";

const toneByType: Record<ActivityItem["type"], string> = {
  improvement: "text-emerald-300 border-emerald-400/30 bg-emerald-400/10",
  adaptation: "text-violet-300 border-violet-400/30 bg-violet-400/10",
  simulation: "text-rose-300 border-rose-400/30 bg-rose-400/10",
  optimization: "text-cyan-300 border-cyan-400/30 bg-cyan-400/10",
  training: "text-sky-300 border-sky-400/30 bg-sky-400/10",
  creation: "text-amber-300 border-amber-400/30 bg-amber-400/10",
  system: "text-zinc-300 border-zinc-400/30 bg-zinc-400/10",
};

export const ActivityFeed = ({ activity }: { activity: ActivityItem[] }) => (
  <Panel title="Activity Feed" subtitle="Live system events are generated continuously">
    <div className="max-h-[420px] space-y-1.5 overflow-y-auto pr-1">
      {activity.slice(0, 45).map((event) => (
        <div
          key={event.id}
          className="activity-item rounded-xl border border-zinc-800/80 bg-zinc-950/75 px-3 py-2 text-xs"
        >
          <div className="flex items-center justify-between gap-2">
            <span className={`rounded-full border px-2 py-0.5 text-[10px] uppercase tracking-[0.1em] ${toneByType[event.type]}`}>
              {event.type}
            </span>
            <span className="text-[10px] text-zinc-500">{formatRelative(event.timestamp)}</span>
          </div>
          <p className="mt-1.5 text-zinc-200">{event.message}</p>
          <p className="mt-0.5 text-[10px] text-zinc-500">{formatTime(event.timestamp)}</p>
        </div>
      ))}

      {activity.length === 0 ? <p className="text-xs text-zinc-500">No activity yet.</p> : null}
    </div>
  </Panel>
);
