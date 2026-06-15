import { NextRequest, NextResponse } from "next/server";
import { RunActionResult } from "@/lib/types";

export const runtime = "nodejs";

const SUMMARIES: Record<string, string> = {
  "create-crm-task": "Created CRM task: research account + draft 90-day POV. Assigned to AE, due in 3 days.",
  "draft-email": "Drafted a trigger-based first-touch email for the executive sponsor.",
  "send-slack-alert": "Posted a #gtm-signals alert: account entered a buying window.",
  "enrich-account": "Enriched account: stakeholders, tech signals, and recent activity attached.",
  "generate-account-brief": "Generated account brief: why this account, why now, why ScaleAgentic.",
  "create-followup-task": "Created AE follow-up task and added it to the sequence timeline.",
  "draft-linkedin": "Drafted a concise, persona-specific LinkedIn opener for the champion.",
};

/**
 * POST /api/run-action — Composio-style action placeholder.
 * Always returns a simulated success. Never crashes.
 */
export async function POST(req: NextRequest) {
  let actionName = "generate-account-brief";
  try {
    const body = (await req.json()) as { actionName?: string };
    if (body.actionName) actionName = body.actionName;
  } catch {
    // keep default
  }

  const result: RunActionResult = {
    actionName,
    status: "simulated",
    resultSummary: SUMMARIES[actionName] ?? "Action simulated successfully across connected tools.",
  };

  return NextResponse.json(result);
}
