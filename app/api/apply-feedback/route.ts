import { NextRequest, NextResponse } from "next/server";
import { applyFeedback } from "@/lib/feedback";
import { buildDemoWorldModel } from "@/lib/demoData";
import { FeedbackType, GTMWorldModel } from "@/lib/types";

export const runtime = "nodejs";

const VALID: FeedbackType[] = [
  "strong_fit",
  "weak_fit",
  "not_now",
  "wrong_persona",
  "already_customer",
];

/**
 * POST /api/apply-feedback
 * Simulates a GTM World Model learning update. Never crashes.
 */
export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      worldModel?: GTMWorldModel;
      accountId?: string;
      feedbackType?: FeedbackType;
    };

    const model = body.worldModel ?? buildDemoWorldModel();
    const accountId = body.accountId ?? model.targetAccounts[0]?.id ?? "";
    const feedbackType: FeedbackType = VALID.includes(body.feedbackType as FeedbackType)
      ? (body.feedbackType as FeedbackType)
      : "strong_fit";

    const result = applyFeedback(model, accountId, feedbackType);
    return NextResponse.json(result);
  } catch {
    const fallback = buildDemoWorldModel();
    const result = applyFeedback(fallback, fallback.targetAccounts[0].id, "strong_fit");
    return NextResponse.json(result);
  }
}
