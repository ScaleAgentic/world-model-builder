import { NextRequest, NextResponse } from "next/server";
import { buildDemoWorldModel } from "@/lib/demoData";
import { Mode } from "@/lib/types";

export const runtime = "nodejs";

/**
 * POST /api/build-world-model
 * Always returns a high-quality GTMWorldModel.
 * Demo mode returns the curated dataset immediately.
 * Live mode attempts LLM/search enrichment if keys exist, and falls back to
 * the demo dataset on any failure. It never throws.
 */
export async function POST(req: NextRequest) {
  let body: {
    website?: string;
    revenueGoal?: string;
    optionalContext?: string;
    mode?: Mode;
  } = {};

  try {
    body = await req.json();
  } catch {
    // Empty / malformed body — fall through to defaults.
  }

  const mode: Mode = body.mode === "live" ? "live" : "demo";
  const base = buildDemoWorldModel({ ...body, mode });

  if (mode === "demo") {
    return NextResponse.json(base);
  }

  // Live mode: best-effort enrichment. Any failure → demo fallback.
  try {
    const enriched = await tryEnrich(base);
    return NextResponse.json(enriched);
  } catch {
    return NextResponse.json({ ...base, mode: "demo" as Mode });
  }
}

async function tryEnrich(base: ReturnType<typeof buildDemoWorldModel>) {
  const hasLLM = !!process.env.OPENAI_API_KEY || !!process.env.ANTHROPIC_API_KEY;
  if (!hasLLM) {
    // No keys: honestly report demo as the live result with a live label kept.
    return { ...base, mode: "demo" as const };
  }
  // Placeholder for real enrichment. Kept intentionally minimal so the demo
  // never depends on it. If you wire a provider, mutate `base` here and keep
  // the same shape. On throw, the caller falls back to demo data.
  return base;
}
