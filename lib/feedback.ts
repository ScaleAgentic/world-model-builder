import { FeedbackType, GTMWorldModel, LearningUpdateEntry } from "./types";

interface FeedbackEffect {
  label: string;
  changes: (accountName: string) => string[];
  confidenceDelta: number;
  nextIteration: string;
  boostNodes?: string[];
  dampNodes?: string[];
}

const EFFECTS: Record<FeedbackType, FeedbackEffect> = {
  strong_fit: {
    label: "Strong fit",
    changes: (a) => [
      `Increased weight on the integrated-healthcare-system signal (from ${a}).`,
      "Increased weight on AI / digital-transformation language.",
      "Raised executive-stakeholder mapping priority.",
      "Prioritized multi-location healthcare systems higher.",
    ],
    confidenceDelta: 4,
    nextIteration: "Expand the lookalike set of integrated health systems in the Boston cluster.",
    boostNodes: ["trigger-signals", "ai-analysis", "qual-plus"],
  },
  weak_fit: {
    label: "Weak fit",
    changes: (a) => [
      `Lowered fit weighting for the pattern matched by ${a}.`,
      "Reduced score for accounts without clear transformation or expansion signals.",
      "Tightened qualification-positive thresholds.",
    ],
    confidenceDelta: 2,
    nextIteration: "Re-rank accounts after applying the tightened qualification thresholds.",
    boostNodes: ["qual-minus"],
    dampNodes: ["qual-plus"],
  },
  not_now: {
    label: "Not now",
    changes: () => [
      "Lowered urgency weight on generic hiring signals.",
      "Moved account to a timed re-evaluation queue.",
      "Added compliance modernization as a stronger buying trigger.",
    ],
    confidenceDelta: 1,
    nextIteration: "Watch for a fresh executive-change or funding signal before re-surfacing.",
    boostNodes: ["compliance"],
    dampNodes: ["hiring"],
  },
  wrong_persona: {
    label: "Wrong persona",
    changes: () => [
      "Updated buying-committee mapping for the segment.",
      "Down-weighted the previously suggested stakeholder path.",
      "Promoted alternate executive-sponsor personas.",
    ],
    confidenceDelta: 2,
    nextIteration: "Regenerate the stakeholder map with the corrected persona priors.",
    boostNodes: ["ai-analysis"],
  },
  already_customer: {
    label: "Already customer",
    changes: (a) => [
      `Flagged ${a} as an existing relationship — removed from net-new prioritization.`,
      "Added the account profile to the expansion / lookalike seed set.",
      "Shifted motion from acquisition to expansion narrative.",
    ],
    confidenceDelta: 3,
    nextIteration: "Build a lookalike segment from the existing-customer profile.",
    boostNodes: ["success-metrics"],
  },
};

export function applyFeedback(
  model: GTMWorldModel,
  accountId: string,
  feedbackType: FeedbackType,
): { updatedWorldModel: GTMWorldModel; modelUpdateSummary: string[] } {
  const effect = EFFECTS[feedbackType];
  const updated: GTMWorldModel = JSON.parse(JSON.stringify(model));

  const account = updated.targetAccounts.find((a) => a.id === accountId);
  const accountName = account?.companyName ?? "the account";
  if (account) account.status = feedbackType;

  // Nudge node confidences within bounds.
  const clamp = (n: number) => Math.max(40, Math.min(97, Math.round(n)));
  if (effect.boostNodes) {
    for (const n of updated.worldModelNodes) {
      if (effect.boostNodes.includes(n.id)) n.confidence = clamp(n.confidence + 3);
    }
    for (const s of updated.signalCategories) {
      if (effect.boostNodes.includes(s.id)) s.confidence = clamp(s.confidence + 4);
    }
  }
  if (effect.dampNodes) {
    for (const n of updated.worldModelNodes) {
      if (effect.dampNodes.includes(n.id)) n.confidence = clamp(n.confidence - 3);
    }
    for (const s of updated.signalCategories) {
      if (effect.dampNodes.includes(s.id)) s.confidence = clamp(s.confidence - 4);
    }
  }

  const before = updated.confidenceScore;
  const after = clamp(before + effect.confidenceDelta);
  updated.confidenceScore = after;

  const changes = effect.changes(accountName);
  const confidenceChange = `ICP confidence: ${before}% → ${after}%`;
  changes.push(confidenceChange);

  const entry: LearningUpdateEntry = {
    id: `log_${Date.now().toString(36)}`,
    feedback: `“${effect.label}” on ${accountName}`,
    changes,
    confidenceChange,
    nextIteration: effect.nextIteration,
    timestamp: new Date().toISOString(),
  };

  updated.learningLoop = {
    lastOutcome: `“${effect.label}” on ${accountName}`,
    modelUpdates: changes,
    nextIteration: effect.nextIteration,
    confidenceChange,
    updateLog: [entry, ...updated.learningLoop.updateLog],
  };
  updated.updatedAt = new Date().toISOString();

  return { updatedWorldModel: updated, modelUpdateSummary: changes };
}
