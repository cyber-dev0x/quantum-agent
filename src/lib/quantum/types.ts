export type NavSection = "Dashboard" | "Agents" | "Training" | "Simulation" | "Activity";

export type LearningStage = "training" | "adapting" | "optimizing" | "idle";

export type BehaviorStyle =
  | "analytical"
  | "exploratory"
  | "conservative"
  | "aggressive"
  | "collaborative";

export type ActivityType =
  | "improvement"
  | "adaptation"
  | "simulation"
  | "optimization"
  | "training"
  | "creation"
  | "system";

export type DecisionOutcome = "success" | "partial" | "failure";

export interface DecisionRecord {
  id: string;
  timestamp: number;
  scenario: string;
  outcome: DecisionOutcome;
  score: number;
  notes: string;
}

export interface AgentMetrics {
  accuracy: number;
  reliability: number;
  speed: number;
}

export interface Agent {
  id: string;
  name: string;
  role: string;
  behaviorStyle: BehaviorStyle;
  stage: LearningStage;
  performance: number;
  learningProgress: number;
  iterations: number;
  improvementTrend: number;
  lastAction: string;
  trendPoints: number[];
  decisionHistory: DecisionRecord[];
  recentChanges: string[];
  metrics: AgentMetrics;
}

export interface ActivityItem {
  id: string;
  timestamp: number;
  message: string;
  type: ActivityType;
}

export interface SimulationScenario {
  id: string;
  name: string;
  domain: string;
  complexity: number;
  description: string;
}

export type SimulationStatus = "running" | "completed" | "failed";

export interface SimulationRun {
  id: string;
  scenarioId: string;
  scenarioName: string;
  startedAt: number;
  finishedAt?: number;
  status: SimulationStatus;
  averageScore: number;
  winnerAgentId?: string;
  updates: string[];
  agentScores: Record<string, number>;
}

export interface TrainingCycle {
  id: string;
  agentId: string;
  status: "running" | "completed";
  progress: number;
  startedAt: number;
}

export interface SimulationResult {
  run: SimulationRun;
  updatedAgents: Agent[];
  activity: ActivityItem[];
}
