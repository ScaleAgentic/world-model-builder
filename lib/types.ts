export type Mode = "demo" | "live";

export type NodeSource =
  | "website"
  | "context"
  | "modeled_inference"
  | "demo_dataset"
  | "live_search";

export type AccountStatus =
  | "new"
  | "strong_fit"
  | "weak_fit"
  | "not_now"
  | "wrong_persona"
  | "already_customer";

export type FeedbackType = Exclude<AccountStatus, "new">;

export interface WorldModelNode {
  id: string;
  label: string;
  category: string;
  description: string;
  confidence: number;
  connectedNodes: string[];
  source: NodeSource;
}

export interface SignalCategory {
  id: string;
  name: string;
  description: string;
  whyItMatters: string;
  exampleSignals: string;
  recommendedAction: string;
  confidence: number;
  source: NodeSource;
}

export interface TargetAccount {
  id: string;
  rank: number;
  companyName: string;
  segment: string;
  detectedSignal: string;
  signalEvidence: string;
  whyNow: string;
  fitScore: number;
  urgencyScore: number;
  totalScore: number;
  recommendedAction: string;
  suggestedStakeholders: string[];
  confidence: number;
  status: AccountStatus;
  source: NodeSource;
}

export interface ABMWorkflowStep {
  id: string;
  stepNumber: number;
  title: string;
  owner: string;
  action: string;
  agentAssist: string;
  humanReview: string;
  output: string;
}

export interface LearningUpdateEntry {
  id: string;
  feedback: string;
  changes: string[];
  confidenceChange: string;
  nextIteration: string;
  timestamp: string;
}

export interface LearningLoop {
  lastOutcome: string;
  modelUpdates: string[];
  nextIteration: string;
  confidenceChange: string;
  updateLog: LearningUpdateEntry[];
}

export interface ICPHypothesis {
  bestFit: string[];
  buyerPersonas: string[];
  painPoints: string[];
  buyingCommittee: string[];
  disqualification: string[];
}

export interface CompanyUnderstanding {
  company: string;
  website: string;
  category: string;
  productSummary: string;
  gtmComplexity: string;
  buyerHypothesis: string;
}

export interface GTMWorldModel {
  id: string;
  companyName: string;
  website: string;
  revenueGoal: string;
  optionalContext: string;
  mode: Mode;
  companyUnderstanding: CompanyUnderstanding;
  companySummary: string;
  category: string;
  gtmComplexity: string;
  buyerHypothesis: string;
  icpHypothesis: ICPHypothesis;
  expansionThesis: string[];
  recommendedMotion: { title: string; rationale: string; bullets: string[] };
  worldModelNodes: WorldModelNode[];
  signalCategories: SignalCategory[];
  targetAccounts: TargetAccount[];
  abmWorkflow: ABMWorkflowStep[];
  learningLoop: LearningLoop;
  confidenceScore: number;
  createdAt: string;
  updatedAt: string;
}

export interface RunActionResult {
  actionName: string;
  status: "simulated" | "success";
  resultSummary: string;
}
