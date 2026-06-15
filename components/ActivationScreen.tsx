"use client";

import { useEffect, useRef, useState } from "react";
import { buildDemoWorldModel } from "@/lib/demoData";
import BrainVisual from "./BrainVisual";

const STAGES = [
  "Reading company website",
  "Extracting company context",
  "Mapping ICP hypothesis",
  "Creating signal taxonomy",
  "Updating GTM World Model",
  "Detecting early signals",
  "Scoring target accounts",
  "Designing Agentic ABM workflow",
  "Creating learning loop",
];

const LOGS = [
  "fetch · website + context ingested",
  "nlp · extracted category, GTM complexity, buyer hypothesis",
  "graph · 12 world-model nodes instantiated",
  "taxonomy · 10 signal categories mapped",
  "scoring · weighted fit + urgency model applied",
  "rank · top 10 Boston healthcare accounts surfaced",
  "workflow · 10-step Agentic ABM motion composed",
  "loop · feedback → model-update channel opened",
];

export default function ActivationScreen({ onDone }: { onDone: () => void }) {
  const [stage, setStage] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);
  const nodes = buildDemoWorldModel().worldModelNodes;
  const finished = useRef(false);

  useEffect(() => {
    const total = STAGES.length;
    const perStage = 330; // ms — full run ~3s, well under 30s budget
    const tick = setInterval(() => {
      setStage((s) => {
        const next = s + 1;
        if (next <= LOGS.length) {
          setLogs((l) => [...l, LOGS[next - 1]].filter(Boolean) as string[]);
        }
        if (next >= total && !finished.current) {
          finished.current = true;
          clearInterval(tick);
          setTimeout(onDone, 520);
        }
        return Math.min(next, total);
      });
    }, perStage);
    return () => clearInterval(tick);
  }, [onDone]);

  const activation = Math.min(1, (stage + 1) / STAGES.length);
  const pct = Math.round((stage / STAGES.length) * 100);

  return (
    <div className="mx-auto grid min-h-[calc(100vh-3.5rem)] max-w-7xl grid-cols-1 items-center gap-8 px-5 py-10 lg:grid-cols-[1.1fr_0.9fr]">
      {/* brain */}
      <div className="relative">
        <div className="glass-strong relative overflow-hidden rounded-3xl p-5">
          <div className="bg-grid absolute inset-0 opacity-30" />
          <div className="relative">
            <BrainVisual nodes={nodes} activation={activation} />
          </div>
        </div>
        <p className="mt-3 text-center font-mono text-[11px] text-slate-500">
          Scout is converting raw company context into structured GTM intelligence.
        </p>
      </div>

      {/* progress */}
      <div>
        <h2 className="font-display text-3xl font-bold tracking-tight text-slate-50">
          Building GTM World Model…
        </h2>
        <p className="mt-2 text-sm text-slate-400">
          Scout is operating a GTM brain — not generating a static report.
        </p>

        {/* progress bar */}
        <div className="mt-6">
          <div className="mb-2 flex items-center justify-between font-mono text-xs">
            <span className="text-teal-glow">{STAGES[Math.min(stage, STAGES.length - 1)]}</span>
            <span className="tabular-nums text-slate-400">{pct}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-white/[0.06]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-cyan-glow to-teal-glow transition-all duration-300"
              style={{ width: `${pct}%`, boxShadow: "0 0 16px rgba(56,224,201,0.5)" }}
            />
          </div>
        </div>

        {/* stage chips */}
        <div className="mt-6 flex flex-wrap gap-2">
          {STAGES.map((s, i) => (
            <span
              key={s}
              className={`chip rounded-full border px-2.5 py-1 transition ${
                i < stage
                  ? "border-teal-glow/30 bg-teal-glow/5 text-teal-glow"
                  : i === stage
                    ? "border-cyan-glow/40 bg-cyan-glow/10 text-cyan-glow"
                    : "border-white/8 text-slate-600"
              }`}
            >
              {i < stage ? "✓ " : ""}
              {s}
            </span>
          ))}
        </div>

        {/* activity feed */}
        <div className="mt-6 rounded-xl border border-white/[0.06] bg-ink-800/60 p-3">
          <div className="mb-2 flex items-center gap-2">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-teal-glow" />
            <span className="chip text-slate-500">Activity feed</span>
          </div>
          <div className="scrollbar-thin h-32 space-y-1.5 overflow-y-auto font-mono text-[11px]">
            {logs.map((l, i) => (
              <div key={i} className="flex gap-2 text-slate-400 animate-rise">
                <span className="text-teal-glow/60">›</span>
                <span>{l}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
