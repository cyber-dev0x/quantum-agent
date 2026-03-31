"use client";

import { AgentCard } from "@/components/quantum/AgentCard";
import { ActivityFeed } from "@/components/quantum/ActivityFeed";
import { AgentCreationForm } from "@/components/quantum/AgentCreationForm";
import { AgentDetailPanel } from "@/components/quantum/AgentDetailPanel";
import { Sidebar } from "@/components/quantum/Sidebar";
import { SimulationPanel } from "@/components/quantum/SimulationPanel";
import { TopHeader } from "@/components/quantum/TopHeader";
import { TrainingPanel } from "@/components/quantum/TrainingPanel";
import { Panel } from "@/components/quantum/ui";
import {
  NAV_ITEMS,
  SIMULATION_SCENARIOS,
  createAgent,
  createSeedActivity,
  createSeedAgents,
  deriveTrainingCycles,
  mergeActivity,
  resolveSimulation,
  runLearningTick,
  startSimulationRun,
} from "@/lib/quantum/engine";
import { ActivityItem, Agent, BehaviorStyle, NavSection, SimulationRun, SimulationScenario } from "@/lib/quantum/types";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

const GITHUB_URL = process.env.NEXT_PUBLIC_GITHUB_URL ?? "https://github.com/cyber-dev0x/quantum-agent";

export const QuantumDashboard = () => {
  const initialSnapshot = useMemo(() => {
    const seededAgents = createSeedAgents();
    return {
      seededAgents,
      seededActivity: createSeedActivity(seededAgents),
      selectedId: seededAgents[0]?.id ?? null,
    };
  }, []);

  const [agents, setAgents] = useState<Agent[]>(initialSnapshot.seededAgents);
  const [activity, setActivity] = useState<ActivityItem[]>(initialSnapshot.seededActivity);
  const [simulationRuns, setSimulationRuns] = useState<SimulationRun[]>([]);
  const [activeSection, setActiveSection] = useState<NavSection>("Dashboard");
  const [selectedAgentId, setSelectedAgentId] = useState<string | null>(initialSnapshot.selectedId);

  const simulationTimersRef = useRef<number[]>([]);
  const clearSimulationTimers = useCallback(() => {
    simulationTimersRef.current.forEach((timerId) => window.clearTimeout(timerId));
    simulationTimersRef.current = [];
  }, []);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setAgents((currentAgents) => {
        const tick = runLearningTick(currentAgents);

        if (tick.activity.length) {
          setActivity((current) => mergeActivity(current, tick.activity));
        }

        return tick.agents;
      });
    }, 2100);

    return () => {
      window.clearInterval(intervalId);
      clearSimulationTimers();
    };
  }, [clearSimulationTimers]);

  const trainingCycles = useMemo(() => deriveTrainingCycles(agents), [agents]);
  const activeAgentsCount = trainingCycles.length;
  const runningSimulationCount = simulationRuns.filter((run) => run.status === "running").length;

  const selectedAgent = useMemo(
    () => agents.find((agent) => agent.id === selectedAgentId) ?? agents[0],
    [agents, selectedAgentId],
  );

  const handleCreateAgent = ({
    role,
    behaviorStyle,
    name,
  }: {
    role: string;
    behaviorStyle: BehaviorStyle;
    name?: string;
  }) => {
    const { agent, activity: creationEvent } = createAgent({ role, behaviorStyle, name });

    setAgents((currentAgents) => [agent, ...currentAgents]);
    setActivity((current) => mergeActivity(current, [creationEvent]));
    setSelectedAgentId(agent.id);
    setActiveSection("Agents");
  };

  const handleRunSimulation = (scenario: SimulationScenario) => {
    const run = startSimulationRun(scenario);

    setSimulationRuns((currentRuns) => [run, ...currentRuns].slice(0, 40));
    setActivity((current) =>
      mergeActivity(current, [
        {
          id: `${run.id}-start`,
          timestamp: Date.now(),
          message: `Simulation ${scenario.name} launched with ${activeAgentsCount} active agents`,
          type: "simulation",
        },
      ]),
    );

    const timerId = window.setTimeout(() => {
      setAgents((currentAgents) => {
        const result = resolveSimulation(run, scenario, currentAgents);

        setSimulationRuns((currentRuns) =>
          currentRuns.map((existingRun) => (existingRun.id === run.id ? result.run : existingRun)),
        );

        const completionEvent: ActivityItem = {
          id: `${run.id}-complete`,
          timestamp: Date.now(),
          message:
            result.run.status === "completed"
              ? `Simulation ${scenario.name} completed with average score ${result.run.averageScore.toFixed(1)}`
              : `Simulation ${scenario.name} failed baseline with average score ${result.run.averageScore.toFixed(1)}`,
          type: "simulation",
        };

        setActivity((current) => mergeActivity(current, [...result.activity, completionEvent]));

        return result.updatedAgents;
      });
    }, 2600 + Math.floor(Math.random() * 1800));

    simulationTimersRef.current.push(timerId);
  };

  const agentGrid = (
    <div className="grid gap-3 sm:grid-cols-2 2xl:grid-cols-3">
      {agents.map((agent) => (
        <AgentCard
          key={agent.id}
          agent={agent}
          selected={agent.id === selectedAgentId}
          onSelect={(agentId) => setSelectedAgentId(agentId)}
        />
      ))}
    </div>
  );

  const renderSection = () => {
    if (activeSection === "Agents") {
      return (
        <>
          <div className="grid gap-4 xl:grid-cols-[320px_minmax(0,1fr)]">
            <AgentCreationForm onCreate={handleCreateAgent} />
            <Panel title="Agent Grid" subtitle="Observe each agent while learning and adapting in real time">
              {agentGrid}
            </Panel>
          </div>
          <ActivityFeed activity={activity} />
        </>
      );
    }

    if (activeSection === "Training") {
      return (
        <>
          <TrainingPanel cycles={trainingCycles} agents={agents} />
          <Panel title="Learning Iteration Snapshot" subtitle="Current stage distribution">
            <div className="grid gap-2 sm:grid-cols-3">
              <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-3 text-xs">
                <p className="text-zinc-500">Training</p>
                <p className="mt-1 text-lg font-semibold text-zinc-200">
                  {agents.filter((agent) => agent.stage === "training").length}
                </p>
              </div>
              <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-3 text-xs">
                <p className="text-zinc-500">Adapting</p>
                <p className="mt-1 text-lg font-semibold text-zinc-200">
                  {agents.filter((agent) => agent.stage === "adapting").length}
                </p>
              </div>
              <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-3 text-xs">
                <p className="text-zinc-500">Optimizing</p>
                <p className="mt-1 text-lg font-semibold text-zinc-200">
                  {agents.filter((agent) => agent.stage === "optimizing").length}
                </p>
              </div>
            </div>
          </Panel>
        </>
      );
    }

    if (activeSection === "Simulation") {
      return <SimulationPanel scenarios={SIMULATION_SCENARIOS} runs={simulationRuns} agents={agents} onRun={handleRunSimulation} />;
    }

    if (activeSection === "Activity") {
      return <ActivityFeed activity={activity} />;
    }

    return (
      <>
        <Panel
          title="Quantum Agent Lab"
          subtitle="Agents continuously learn from outcomes, adapt behavior, optimize decisions, and improve without waiting for user input"
        >
          <div className="grid gap-2 sm:grid-cols-3">
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 px-3 py-3 text-xs">
              <p className="text-zinc-500">Total agents</p>
              <p className="mt-1 text-2xl font-semibold text-zinc-100">{agents.length}</p>
            </div>
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 px-3 py-3 text-xs">
              <p className="text-zinc-500">Learning cycles</p>
              <p className="mt-1 text-2xl font-semibold text-zinc-100">{trainingCycles.length}</p>
            </div>
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 px-3 py-3 text-xs">
              <p className="text-zinc-500">Simulations running</p>
              <p className="mt-1 text-2xl font-semibold text-zinc-100">{runningSimulationCount}</p>
            </div>
          </div>
        </Panel>

        <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_320px]">
          <Panel title="Agent Board" subtitle="Live agent state and improvement trend">
            {agentGrid}
          </Panel>
          <AgentCreationForm onCreate={handleCreateAgent} />
        </div>

        <div className="grid gap-4 xl:grid-cols-2">
          <TrainingPanel cycles={trainingCycles} agents={agents} />
          <SimulationPanel scenarios={SIMULATION_SCENARIOS} runs={simulationRuns} agents={agents} onRun={handleRunSimulation} />
        </div>

        <ActivityFeed activity={activity} />
      </>
    );
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,#0b1220,#04050a_40%,#020308)] text-zinc-100">
      <div className="flex min-h-screen">
        <Sidebar items={NAV_ITEMS} active={activeSection} onSelect={setActiveSection} agents={agents} />

        <div className="flex min-w-0 flex-1 flex-col">
          <TopHeader
            activeAgents={activeAgentsCount}
            learningCycles={trainingCycles.length}
            runningSimulations={runningSimulationCount}
            githubUrl={GITHUB_URL}
          />

          <main className="flex-1 overflow-hidden p-4 lg:p-5">
            <div className="mb-3 flex gap-2 overflow-x-auto pb-1 lg:hidden">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setActiveSection(item)}
                  className={`whitespace-nowrap rounded-xl border px-3 py-1.5 text-xs ${
                    activeSection === item
                      ? "border-cyan-400/45 bg-cyan-500/10 text-cyan-200"
                      : "border-zinc-800 bg-zinc-900/60 text-zinc-400"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="grid h-full min-h-0 grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1fr)_360px]">
              <div className="min-h-0 space-y-4 overflow-y-auto pr-0 xl:pr-1">{renderSection()}</div>
              <div className="min-h-0 overflow-y-auto">
                <AgentDetailPanel agent={selectedAgent} />
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};
