import {
  Agent,
  BehaviorStyle,
  DecisionOutcome,
  NavSection,
  LearningStage,
  ActivityItem,
  SimulationRun,
  SimulationScenario,
  SimulationResult,
  TrainingCycle,
} from "@/lib/quantum/types";

const MAX_ACTIVITY_ITEMS = 120;
const MAX_DECISION_HISTORY = 14;
const MAX_TREND_POINTS = 18;
const MAX_RECENT_CHANGES = 8;

const AGENT_BLUEPRINTS: Array<{ name: string; role: string; style: BehaviorStyle; stage: LearningStage }> = [
  { name: "Q-Atlas", role: "Resource Orchestrator", style: "analytical", stage: "training" },
  { name: "Q-Vega", role: "Signal Analyst", style: "exploratory", stage: "adapting" },
  { name: "Q-Nova", role: "Workflow Optimizer", style: "collaborative", stage: "optimizing" },
  { name: "Q-Lyra", role: "Anomaly Hunter", style: "aggressive", stage: "adapting" },
  { name: "Q-Orion", role: "Decision Validator", style: "conservative", stage: "training" },
  { name: "Q-Helix", role: "Autonomy Supervisor", style: "analytical", stage: "optimizing" },
  { name: "Q-Sigma", role: "Policy Adapter", style: "collaborative", stage: "training" },
  { name: "Q-Drift", role: "Pattern Mapper", style: "exploratory", stage: "adapting" },
  { name: "Q-Rho", role: "Scenario Planner", style: "conservative", stage: "idle" },
  { name: "Q-Pulse", role: "Latency Reducer", style: "aggressive", stage: "optimizing" },
  { name: "Q-Ion", role: "Inference Router", style: "analytical", stage: "adapting" },
  { name: "Q-Astra", role: "Learning Strategist", style: "collaborative", stage: "training" },
];

const STAGE_ACTIONS: Record<LearningStage, string[]> = {
  training: [
    "Processed reinforcement feedback from latest tasks.",
    "Generated policy candidates for evaluation.",
    "Expanded memory graph with new outcomes.",
  ],
  adapting: [
    "Adapted strategy after detecting edge-case drift.",
    "Re-weighted decision branches from reward variance.",
    "Adjusted exploration rate for unstable scenarios.",
  ],
  optimizing: [
    "Optimized workflow latency under target threshold.",
    "Compressed decision tree while preserving accuracy.",
    "Merged top-performing policy fragments.",
  ],
  idle: ["Monitoring queues for new objectives."],
};

const DECISION_SCENARIOS = [
  "traffic-routing conflict",
  "inventory allocation",
  "fraud signal escalation",
  "multi-agent negotiation",
  "adaptive pricing response",
  "risk-aware scheduling",
  "support triage queue",
];

const CREATION_PREFIXES = ["Q-Flux", "Q-Prime", "Q-Core", "Q-Neon", "Q-Grid", "Q-Void"];

const IMPROVEMENT_NOTES = [
  "Improved confidence calibration after feedback.",
  "Reduced policy variance in repeated simulations.",
  "Recovered from a failed branch with revised scoring.",
  "Increased throughput without reliability loss.",
  "Aligned exploration strategy with reward baseline.",
];

export const NAV_ITEMS: NavSection[] = ["Dashboard", "Agents", "Training", "Simulation", "Activity"];

export const SIMULATION_SCENARIOS: SimulationScenario[] = [
  {
    id: "sim-market-shock",
    name: "Market Shock Response",
    domain: "Finance",
    complexity: 83,
    description: "Stress-test policy switching when demand collapses and rebounds in short bursts.",
  },
  {
    id: "sim-logistics-gridlock",
    name: "Logistics Gridlock",
    domain: "Operations",
    complexity: 76,
    description: "Re-route resources across constrained paths while minimizing lateness and energy cost.",
  },
  {
    id: "sim-cyber-defense",
    name: "Cyber Defense Cascade",
    domain: "Security",
    complexity: 88,
    description: "Coordinate containment and recovery when multiple intrusion vectors trigger together.",
  },
  {
    id: "sim-support-flood",
    name: "Support Flood Handling",
    domain: "Customer Ops",
    complexity: 69,
    description: "Prioritize and resolve high-volume, mixed-severity requests without queue collapse.",
  },
];

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

const uid = () => {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return Math.random().toString(36).slice(2);
};

const randomBetween = (min: number, max: number) => Math.random() * (max - min) + min;
const randomInt = (min: number, max: number) => Math.floor(randomBetween(min, max + 1));

const pickOne = <T,>(items: T[]): T => items[randomInt(0, items.length - 1)];

const stageProgressSeed: Record<LearningStage, [number, number]> = {
  training: [14, 52],
  adapting: [40, 78],
  optimizing: [68, 96],
  idle: [100, 100],
};

const stagePerformanceSeed: Record<LearningStage, [number, number]> = {
  training: [45, 66],
  adapting: [58, 80],
  optimizing: [72, 92],
  idle: [74, 95],
};

const stageStyleBonus: Record<BehaviorStyle, number> = {
  analytical: 3,
  exploratory: 2,
  conservative: 1,
  aggressive: 0,
  collaborative: 2,
};

const outcomeFromScore = (score: number): DecisionOutcome => {
  if (score >= 72) return "success";
  if (score >= 48) return "partial";
  return "failure";
};

const toFixed = (value: number) => Number(value.toFixed(1));

const buildTrendPoints = (start: number) => {
  const points: number[] = [];
  let current = start;
  for (let i = 0; i < 10; i += 1) {
    current = clamp(current + randomBetween(-3.2, 3.8), 30, 99);
    points.push(toFixed(current));
  }
  return points;
};

const buildDecision = (score: number, timestamp: number) => ({
  id: uid(),
  timestamp,
  scenario: pickOne(DECISION_SCENARIOS),
  outcome: outcomeFromScore(score),
  score,
  notes: pickOne(IMPROVEMENT_NOTES),
});

const buildSeedAgent = (blueprint: (typeof AGENT_BLUEPRINTS)[number]): Agent => {
  const [minProgress, maxProgress] = stageProgressSeed[blueprint.stage];
  const [minPerformance, maxPerformance] = stagePerformanceSeed[blueprint.stage];
  const performance = toFixed(randomBetween(minPerformance, maxPerformance));
  const progress = toFixed(randomBetween(minProgress, maxProgress));

  const metrics = {
    accuracy: toFixed(clamp(performance + randomBetween(-4.5, 3.5), 35, 99)),
    reliability: toFixed(clamp(performance + randomBetween(-6.5, 4), 35, 99)),
    speed: toFixed(clamp(performance + randomBetween(-8, 7), 25, 99)),
  };

  const now = Date.now();
  const seedDecisionHistory = Array.from({ length: 5 }, (_, index) => {
    const timestamp = now - (5 - index) * randomInt(55_000, 180_000);
    const score = clamp(Math.round(performance + randomBetween(-12, 8)), 22, 99);
    return buildDecision(score, timestamp);
  });

  return {
    id: uid(),
    name: blueprint.name,
    role: blueprint.role,
    behaviorStyle: blueprint.style,
    stage: blueprint.stage,
    performance,
    learningProgress: progress,
    iterations: randomInt(20, 360),
    improvementTrend: toFixed(randomBetween(-1.6, 3.3)),
    lastAction: pickOne(STAGE_ACTIONS[blueprint.stage]),
    trendPoints: buildTrendPoints(performance),
    decisionHistory: seedDecisionHistory,
    recentChanges: [
      "Synchronized baseline parameters with latest reward model.",
      pickOne(IMPROVEMENT_NOTES),
      `Operating in ${blueprint.stage} stage.`,
    ],
    metrics,
  };
};

export const createSeedAgents = (): Agent[] => AGENT_BLUEPRINTS.map(buildSeedAgent);

export const createSeedActivity = (agents: Agent[]): ActivityItem[] => {
  const base = Date.now();
  const templateMessages = [
    "System warm-up complete. Agent fabric initialized.",
    `${agents[0]?.name ?? "Agent"} improved decision accuracy by 12%`,
    `${agents[1]?.name ?? "Agent"} adapted strategy`,
    `${agents[2]?.name ?? "Agent"} failed simulation and retried`,
    `${agents[3]?.name ?? "Agent"} optimized workflow`,
  ];

  return templateMessages.map((message, index) => ({
    id: uid(),
    timestamp: base - index * 65_000,
    message,
    type: index === 0 ? "system" : "improvement",
  }));
};

const getDeltaForStage = (stage: LearningStage) => {
  switch (stage) {
    case "training":
      return randomBetween(-0.9, 2.8);
    case "adapting":
      return randomBetween(-1.1, 3.2);
    case "optimizing":
      return randomBetween(-0.6, 3.7);
    default:
      return randomBetween(-0.3, 1.2);
  }
};

const getProgressGainForStage = (stage: LearningStage) => {
  switch (stage) {
    case "training":
      return randomBetween(4, 11);
    case "adapting":
      return randomBetween(3, 9);
    case "optimizing":
      return randomBetween(2, 7);
    default:
      return randomBetween(0.2, 1.5);
  }
};

const stageTransitionMessage = (agentName: string, stage: LearningStage): ActivityItem => {
  const timestamp = Date.now();

  if (stage === "adapting") {
    return {
      id: uid(),
      timestamp,
      message: `${agentName} adapted strategy after completing training cycle`,
      type: "adaptation",
    };
  }

  if (stage === "optimizing") {
    return {
      id: uid(),
      timestamp,
      message: `${agentName} entered optimization phase after stable adaptation`,
      type: "optimization",
    };
  }

  if (stage === "idle") {
    return {
      id: uid(),
      timestamp,
      message: `${agentName} optimized workflow and moved to standby`,
      type: "optimization",
    };
  }

  return {
    id: uid(),
    timestamp,
    message: `${agentName} restarted a learning cycle`,
    type: "training",
  };
};

export const runLearningTick = (agents: Agent[]): { agents: Agent[]; activity: ActivityItem[] } => {
  const activity: ActivityItem[] = [];

  const updatedAgents = agents.map((agent) => {
    const previousStage = agent.stage;
    const wasIdle = previousStage === "idle";

    let stage = agent.stage;
    let performance = agent.performance;
    let learningProgress = agent.learningProgress;
    let iterations = agent.iterations;
    let lastAction = agent.lastAction;
    let improvementTrend = 0;

    const metrics = { ...agent.metrics };

    if (stage !== "idle") {
      const progressGain = getProgressGainForStage(stage);
      learningProgress = clamp(learningProgress + progressGain, 0, 100);
      iterations += 1;

      const delta = getDeltaForStage(stage);
      performance = clamp(performance + delta, 30, 99.8);
      improvementTrend = toFixed(delta);
      lastAction = pickOne(STAGE_ACTIONS[stage]);

      metrics.accuracy = toFixed(clamp(metrics.accuracy + delta * 0.8 + randomBetween(-0.8, 1.1), 28, 99));
      metrics.reliability = toFixed(clamp(metrics.reliability + delta * 0.7 + randomBetween(-0.9, 1), 28, 99));
      metrics.speed = toFixed(clamp(metrics.speed + delta * 0.9 + randomBetween(-1.2, 1.4), 22, 99));

      if (learningProgress >= 99.7) {
        if (stage === "training") {
          stage = "adapting";
          learningProgress = randomBetween(34, 48);
        } else if (stage === "adapting") {
          stage = "optimizing";
          learningProgress = randomBetween(56, 72);
        } else {
          stage = "idle";
          learningProgress = 100;
          lastAction = "Monitoring live tasks while waiting for new objectives.";
        }

        activity.push(stageTransitionMessage(agent.name, stage));
      }
    }

    if (stage === "idle" && Math.random() < 0.14) {
      stage = Math.random() < 0.4 ? "training" : "adapting";
      learningProgress = randomBetween(22, 43);
      lastAction = "Accepted a new objective and reopened learning cycle.";
      activity.push({
        id: uid(),
        timestamp: Date.now(),
        message: `${agent.name} resumed active learning from standby`,
        type: "training",
      });
    }

    const score = clamp(Math.round(performance + randomBetween(-11, 9)), 12, 99);
    const shouldWriteDecision = Math.random() < (stage === "idle" ? 0.25 : 0.7);

    const decisionHistory = shouldWriteDecision
      ? [buildDecision(score, Date.now()), ...agent.decisionHistory].slice(0, MAX_DECISION_HISTORY)
      : agent.decisionHistory;

    if (!wasIdle && stage !== "idle" && improvementTrend >= 1.8 && Math.random() < 0.4) {
      activity.push({
        id: uid(),
        timestamp: Date.now(),
        message: `${agent.name} improved decision accuracy by ${Math.round(improvementTrend * 4)}%`,
        type: "improvement",
      });
    }

    if (!wasIdle && stage !== "idle" && score <= 42 && Math.random() < 0.25) {
      activity.push({
        id: uid(),
        timestamp: Date.now(),
        message: `${agent.name} failed simulation and retried`,
        type: "simulation",
      });
    }

    const trendPoints = [...agent.trendPoints, toFixed(performance)].slice(-MAX_TREND_POINTS);

    const recentChanges = [
      previousStage !== stage
        ? `Stage changed from ${previousStage} to ${stage}.`
        : shouldWriteDecision
          ? `Decision outcome ${outcomeFromScore(score)} with score ${score}.`
          : lastAction,
      ...agent.recentChanges,
    ].slice(0, MAX_RECENT_CHANGES);

    return {
      ...agent,
      stage,
      performance: toFixed(performance),
      learningProgress: toFixed(learningProgress),
      iterations,
      lastAction,
      improvementTrend,
      decisionHistory,
      trendPoints,
      recentChanges,
      metrics,
    };
  });

  if (Math.random() < 0.7) {
    const candidate = pickOne(updatedAgents.filter((agent) => agent.stage !== "idle"));

    if (candidate) {
      const eventType = Math.random();
      if (eventType < 0.35) {
        activity.unshift({
          id: uid(),
          timestamp: Date.now(),
          message: `${candidate.name} adapted strategy`,
          type: "adaptation",
        });
      } else if (eventType < 0.65) {
        activity.unshift({
          id: uid(),
          timestamp: Date.now(),
          message: `${candidate.name} optimized workflow`,
          type: "optimization",
        });
      } else {
        activity.unshift({
          id: uid(),
          timestamp: Date.now(),
          message: `${candidate.name} completed learning iteration ${candidate.iterations}`,
          type: "training",
        });
      }
    }
  }

  return {
    agents: updatedAgents,
    activity,
  };
};

export const createAgent = ({
  role,
  behaviorStyle,
  name,
}: {
  role: string;
  behaviorStyle: BehaviorStyle;
  name?: string;
}): { agent: Agent; activity: ActivityItem } => {
  const performance = toFixed(randomBetween(42, 61));
  const stage: LearningStage = "training";
  const generatedName = name?.trim().length
    ? name.trim()
    : `${pickOne(CREATION_PREFIXES)}-${randomInt(100, 999)}`;

  const agent: Agent = {
    id: uid(),
    name: generatedName,
    role: role.trim(),
    behaviorStyle,
    stage,
    performance,
    learningProgress: toFixed(randomBetween(12, 32)),
    iterations: 0,
    improvementTrend: 0,
    lastAction: "Initialized with base policy and waiting for first feedback cycle.",
    trendPoints: buildTrendPoints(performance),
    decisionHistory: [],
    recentChanges: ["Agent launched and attached to learning fabric."],
    metrics: {
      accuracy: toFixed(clamp(performance + randomBetween(-3, 2), 30, 96)),
      reliability: toFixed(clamp(performance + randomBetween(-4, 2), 30, 96)),
      speed: toFixed(clamp(performance + randomBetween(-6, 4), 25, 96)),
    },
  };

  return {
    agent,
    activity: {
      id: uid(),
      timestamp: Date.now(),
      message: `${agent.name} launched as ${agent.role} (${agent.behaviorStyle})`,
      type: "creation",
    },
  };
};

export const startSimulationRun = (scenario: SimulationScenario): SimulationRun => ({
  id: uid(),
  scenarioId: scenario.id,
  scenarioName: scenario.name,
  startedAt: Date.now(),
  status: "running",
  averageScore: 0,
  updates: [
    `${scenario.name} initialized`,
    "Scenario graph loaded and reward model synced",
    "Evaluating adaptive policies",
  ],
  agentScores: {},
});

export const resolveSimulation = (
  run: SimulationRun,
  scenario: SimulationScenario,
  agents: Agent[],
): SimulationResult => {
  const participants = agents.filter((agent) => agent.stage !== "idle");
  const scoredAgents = participants.length > 0 ? participants : agents.slice(0, 5);

  const agentScores = scoredAgents.reduce<Record<string, number>>((acc, agent) => {
    const base = agent.performance;
    const complexityPenalty = scenario.complexity * 0.05;
    const styleAdvantage = stageStyleBonus[agent.behaviorStyle] * randomBetween(0.8, 1.6);
    const score = clamp(Math.round(base + styleAdvantage - complexityPenalty + randomBetween(-8, 14)), 18, 99);
    acc[agent.id] = score;
    return acc;
  }, {});

  const entries = Object.entries(agentScores);

  let winnerId = "";
  let winnerScore = -Infinity;
  let total = 0;

  entries.forEach(([agentId, score]) => {
    total += score;
    if (score > winnerScore) {
      winnerScore = score;
      winnerId = agentId;
    }
  });

  const averageScore = entries.length ? toFixed(total / entries.length) : 0;
  const status = averageScore >= 60 ? "completed" : "failed";

  const now = Date.now();

  const updatedAgents = agents.map((agent) => {
    if (!agentScores[agent.id]) {
      return agent;
    }

    const isWinner = agent.id === winnerId;
    const delta =
      status === "completed"
        ? isWinner
          ? randomBetween(1.6, 3.6)
          : randomBetween(0.1, 1.6)
        : isWinner
          ? randomBetween(-0.2, 1.2)
          : randomBetween(-1.8, 0.6);

    const performance = toFixed(clamp(agent.performance + delta, 25, 99.8));
    const score = agentScores[agent.id];
    const outcome = outcomeFromScore(score);

    const decisionRecord = {
      id: uid(),
      timestamp: now,
      scenario: run.scenarioName,
      outcome,
      score,
      notes:
        status === "completed"
          ? "Simulation rewarded adaptive policy adjustments."
          : "Simulation exposed brittle branch; retry scheduled.",
    };

    const nextStage =
      status === "failed" && agent.stage === "idle"
        ? "adapting"
        : status === "completed" && agent.stage === "training" && isWinner
          ? "adapting"
          : agent.stage;

    return {
      ...agent,
      stage: nextStage,
      performance,
      improvementTrend: toFixed(delta),
      lastAction:
        status === "completed"
          ? "Validated strategy in simulation run."
          : "Failed simulation and retried with revised policy.",
      learningProgress: toFixed(
        clamp(agent.learningProgress + (status === "completed" ? randomBetween(2, 7) : randomBetween(0.5, 3)), 0, 100),
      ),
      decisionHistory: [decisionRecord, ...agent.decisionHistory].slice(0, MAX_DECISION_HISTORY),
      trendPoints: [...agent.trendPoints, performance].slice(-MAX_TREND_POINTS),
      recentChanges: [
        status === "completed"
          ? `Simulation ${run.scenarioName} succeeded with score ${score}.`
          : `Simulation ${run.scenarioName} underperformed with score ${score}.`,
        ...agent.recentChanges,
      ].slice(0, MAX_RECENT_CHANGES),
      metrics: {
        accuracy: toFixed(clamp(agent.metrics.accuracy + delta * 0.9, 25, 99)),
        reliability: toFixed(clamp(agent.metrics.reliability + delta * 0.7, 25, 99)),
        speed: toFixed(clamp(agent.metrics.speed + delta * 0.8, 20, 99)),
      },
      iterations: agent.iterations + 1,
    };
  });

  const winner = updatedAgents.find((agent) => agent.id === winnerId);

  const activity: ActivityItem[] = [];

  if (winner) {
    if (status === "completed") {
      activity.push({
        id: uid(),
        timestamp: now,
        message: `${winner.name} improved decision accuracy by ${Math.max(2, Math.round(winnerScore / 9))}%`,
        type: "improvement",
      });
    } else {
      activity.push({
        id: uid(),
        timestamp: now,
        message: `${winner.name} failed simulation and retried`,
        type: "simulation",
      });
    }

    activity.push({
      id: uid(),
      timestamp: now,
      message: `${winner.name} adapted strategy`,
      type: "adaptation",
    });
  }

  const completedRun: SimulationRun = {
    ...run,
    finishedAt: now,
    status,
    averageScore,
    winnerAgentId: winnerId,
    agentScores,
    updates: [
      ...run.updates,
      `Evaluated ${entries.length} agents with average score ${averageScore}`,
      status === "completed" ? "Scenario objectives passed baseline" : "Scenario objectives missed baseline",
    ],
  };

  return {
    run: completedRun,
    updatedAgents,
    activity,
  };
};

export const deriveTrainingCycles = (agents: Agent[]): TrainingCycle[] =>
  agents
    .filter((agent) => agent.stage !== "idle")
    .map((agent) => ({
      id: `cycle-${agent.id}`,
      agentId: agent.id,
      status: "running",
      progress: agent.learningProgress,
      startedAt: Date.now() - agent.iterations * 6_000,
    }));

export const mergeActivity = (current: ActivityItem[], incoming: ActivityItem[]): ActivityItem[] =>
  [...incoming, ...current]
    .sort((a, b) => b.timestamp - a.timestamp)
    .slice(0, MAX_ACTIVITY_ITEMS);

export const stageLabel: Record<LearningStage, string> = {
  training: "Training",
  adapting: "Adapting",
  optimizing: "Optimizing",
  idle: "Idle",
};

export const stageAccentClass: Record<LearningStage, string> = {
  training: "border-cyan-400/35 text-cyan-300 bg-cyan-400/10",
  adapting: "border-violet-400/35 text-violet-300 bg-violet-400/10",
  optimizing: "border-emerald-400/35 text-emerald-300 bg-emerald-400/10",
  idle: "border-zinc-500/35 text-zinc-300 bg-zinc-500/10",
};

export const behaviorStyles: BehaviorStyle[] = [
  "analytical",
  "exploratory",
  "conservative",
  "aggressive",
  "collaborative",
];
