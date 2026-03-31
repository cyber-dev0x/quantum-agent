import { behaviorStyles } from "@/lib/quantum/engine";
import { BehaviorStyle } from "@/lib/quantum/types";
import { FormEvent, useState } from "react";

export const AgentCreationForm = ({
  onCreate,
}: {
  onCreate: (payload: { role: string; behaviorStyle: BehaviorStyle; name?: string }) => void;
}) => {
  const [role, setRole] = useState("");
  const [name, setName] = useState("");
  const [behaviorStyle, setBehaviorStyle] = useState<BehaviorStyle>("analytical");

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!role.trim()) return;

    onCreate({ role, behaviorStyle, name });
    setRole("");
    setName("");
    setBehaviorStyle("analytical");
  };

  return (
    <form onSubmit={submit} className="space-y-3 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-4">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500">Agent creation</p>
        <p className="mt-1 text-xs text-zinc-400">Define role, define behavior style, and launch agent.</p>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="agent-name" className="text-[11px] text-zinc-500">
          Name (optional)
        </label>
        <input
          id="agent-name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 outline-none transition focus:border-cyan-400/60"
          placeholder="Q-Nexus"
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="agent-role" className="text-[11px] text-zinc-500">
          Role
        </label>
        <input
          id="agent-role"
          value={role}
          required
          onChange={(event) => setRole(event.target.value)}
          className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 outline-none transition focus:border-cyan-400/60"
          placeholder="Decision arbitrator"
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="behavior-style" className="text-[11px] text-zinc-500">
          Behavior style
        </label>
        <select
          id="behavior-style"
          value={behaviorStyle}
          onChange={(event) => setBehaviorStyle(event.target.value as BehaviorStyle)}
          className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 outline-none transition focus:border-cyan-400/60"
        >
          {behaviorStyles.map((style) => (
            <option key={style} value={style}>
              {style}
            </option>
          ))}
        </select>
      </div>

      <button
        type="submit"
        className="w-full rounded-xl border border-cyan-400/40 bg-cyan-500/10 px-3 py-2 text-sm font-medium text-cyan-200 transition hover:border-cyan-300"
      >
        Launch Agent
      </button>
    </form>
  );
};
