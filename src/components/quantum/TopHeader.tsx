export const TopHeader = ({
  activeAgents,
  learningCycles,
  runningSimulations,
  githubUrl,
}: {
  activeAgents: number;
  learningCycles: number;
  runningSimulations: number;
  githubUrl: string;
}) => (
  <header className="border-b border-zinc-800/80 bg-zinc-950/70 px-4 py-3 backdrop-blur lg:px-5">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex min-w-[220px] items-center gap-3">
        <div className="h-8 w-8 rounded-xl border border-cyan-400/40 bg-cyan-400/10 p-1.5 shadow-[0_0_24px_rgba(34,211,238,0.45)]">
          <div className="h-full w-full rounded-md bg-gradient-to-br from-cyan-300 to-violet-400" />
        </div>
        <div>
          <p className="text-sm font-semibold text-zinc-100">Quantum Agent</p>
          <p className="text-xs text-zinc-500">Live evolution interface</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-zinc-300">
          {activeAgents} agents active
        </span>
        <span className="rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-zinc-300">
          {learningCycles} learning cycles running
        </span>
        <span className="rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-zinc-300">
          {runningSimulations} simulations in progress
        </span>
        <a
          href={githubUrl}
          target="_blank"
          rel="noreferrer"
          className="rounded-full border border-cyan-400/35 bg-cyan-400/10 px-3 py-1.5 font-medium text-cyan-200 transition hover:border-cyan-300"
        >
          GitHub
        </a>
      </div>
    </div>
  </header>
);
