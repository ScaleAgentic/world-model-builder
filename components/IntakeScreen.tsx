"use client";

import { useState } from "react";
import { DEFAULT_INPUT, buildDemoWorldModel } from "@/lib/demoData";
import { Mode } from "@/lib/types";
import BrainVisual from "./BrainVisual";
import { Chip } from "./ui";

export interface IntakeValues {
  website: string;
  revenueGoal: string;
  optionalContext: string;
  interviewMode: boolean;
  mode: Mode;
}

export default function IntakeScreen({
  onSubmit,
}: {
  onSubmit: (v: IntakeValues) => void;
}) {
  const [website, setWebsite] = useState(DEFAULT_INPUT.website);
  const [revenueGoal, setRevenueGoal] = useState(DEFAULT_INPUT.revenueGoal);
  const [optionalContext, setOptionalContext] = useState(DEFAULT_INPUT.optionalContext);
  const [interviewMode, setInterviewMode] = useState(false);
  const [mode, setMode] = useState<Mode>("demo");

  const previewNodes = buildDemoWorldModel().worldModelNodes;

  return (
    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
      {/* Left: hero + form */}
      <div className="animate-rise">
        <div className="mb-5 flex flex-wrap items-center gap-2">
          <Chip tone="teal">From website to GTM World Model</Chip>
          <Chip tone="muted">Not lead gen. A GTM decision system.</Chip>
        </div>

        <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-slate-50 sm:text-5xl">
          Scout: Website to{" "}
          <span className="text-teal-glow text-glow">GTM World Model</span>
        </h1>

        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-slate-400">
          Give Scout a company website and a revenue goal. Scout builds the GTM Brain, identifies
          early signals, ranks target accounts, and designs the first Agentic ABM workflow.
        </p>
        <p className="mt-2 font-mono text-xs text-slate-500">
          Most GTM tools wait for instructions. Scout starts with intent.
        </p>

        <div className="mt-8 space-y-4">
          <Field label="Company website">
            <input
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              placeholder="https://example.com"
              className="input"
            />
          </Field>

          <Field label="Revenue goal">
            <input
              value={revenueGoal}
              onChange={(e) => setRevenueGoal(e.target.value)}
              placeholder="Break into healthcare accounts in Boston"
              className="input"
            />
          </Field>

          <Field label="Optional context" hint="company description, interview notes">
            <textarea
              value={optionalContext}
              onChange={(e) => setOptionalContext(e.target.value)}
              rows={3}
              className="input resize-none"
            />
          </Field>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Toggle checked={interviewMode} onChange={setInterviewMode} label="Interview mode" />
            <ModeSwitch mode={mode} onChange={setMode} />
          </div>

          <button
            onClick={() =>
              onSubmit({ website, revenueGoal, optionalContext, interviewMode, mode })
            }
            className="group relative mt-2 w-full overflow-hidden rounded-xl bg-teal-glow px-6 py-3.5 text-center font-semibold text-ink-900 transition hover:brightness-110 sm:w-auto"
          >
            <span className="relative z-10">Build GTM World Model →</span>
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition group-hover:animate-shimmer" />
          </button>

          <p className="font-mono text-[11px] text-slate-600">
            Give Scout a goal. Scout builds the motion.
          </p>
        </div>
      </div>

      {/* Right: living brain preview */}
      <div className="relative animate-rise [animation-delay:120ms]">
        <div className="glass-strong relative overflow-hidden rounded-3xl p-4">
          <div className="bg-grid absolute inset-0 opacity-40" />
          <div className="relative">
            <div className="mb-2 flex items-center justify-between px-2">
              <span className="chip text-slate-500">Live GTM Brain · preview</span>
              <span className="chip text-teal-glow">12 nodes</span>
            </div>
            <BrainVisual nodes={previewNodes} activation={1} />
            <div className="grid grid-cols-3 gap-2 px-2 pb-1">
              {[
                ["Persona buckets", "8"],
                ["Signal clusters", "10"],
                ["GTM nodes", "12"],
              ].map(([k, v]) => (
                <div key={k} className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5">
                  <div className="font-mono text-lg font-semibold text-slate-100">{v}</div>
                  <div className="text-[11px] text-slate-500">{k}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <p className="mt-3 text-center font-mono text-[11px] text-slate-600">
          The front door into your GTM Brain.
        </p>
      </div>

      <style jsx>{`
        .input {
          width: 100%;
          border-radius: 0.75rem;
          border: 1px solid rgba(255, 255, 255, 0.08);
          background: rgba(255, 255, 255, 0.02);
          padding: 0.7rem 0.9rem;
          font-size: 14px;
          color: #e3e9f2;
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .input:focus {
          border-color: rgba(56, 224, 201, 0.5);
          box-shadow: 0 0 0 3px rgba(56, 224, 201, 0.12);
        }
        .input::placeholder {
          color: #5a6675;
        }
      `}</style>
    </div>
  );
}

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <div className="mb-1.5 flex items-center gap-2">
        <span className="text-xs font-medium uppercase tracking-wider text-slate-400">{label}</span>
        {hint && <span className="font-mono text-[10px] text-slate-600">{hint}</span>}
      </div>
      {children}
    </label>
  );
}

function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
}) {
  return (
    <button
      onClick={() => onChange(!checked)}
      className="flex items-center gap-2 rounded-lg border border-white/10 px-3 py-1.5 text-xs text-slate-300 transition hover:border-white/20"
    >
      <span
        className={`relative h-4 w-7 rounded-full transition ${
          checked ? "bg-teal-glow/80" : "bg-white/15"
        }`}
      >
        <span
          className={`absolute top-0.5 h-3 w-3 rounded-full bg-white transition-all ${
            checked ? "left-3.5" : "left-0.5"
          }`}
        />
      </span>
      {label}
    </button>
  );
}

function ModeSwitch({ mode, onChange }: { mode: Mode; onChange: (m: Mode) => void }) {
  return (
    <div className="inline-flex rounded-lg border border-white/10 p-0.5">
      {(["demo", "live"] as Mode[]).map((m) => (
        <button
          key={m}
          onClick={() => onChange(m)}
          className={`rounded-md px-3 py-1 text-xs font-medium capitalize transition ${
            mode === m
              ? "bg-teal-glow/15 text-teal-glow"
              : "text-slate-500 hover:text-slate-300"
          }`}
        >
          {m} Mode
        </button>
      ))}
    </div>
  );
}
