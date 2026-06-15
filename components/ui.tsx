"use client";

import { ReactNode } from "react";

export function Chip({
  children,
  tone = "teal",
}: {
  children: ReactNode;
  tone?: "teal" | "amber" | "cyan" | "muted" | "violet";
}) {
  const tones: Record<string, string> = {
    teal: "border-teal-glow/30 text-teal-glow bg-teal-glow/5",
    amber: "border-amber-glow/30 text-amber-glow bg-amber-glow/5",
    cyan: "border-cyan-glow/30 text-cyan-glow bg-cyan-glow/5",
    violet: "border-[#a8b4ff]/30 text-[#a8b4ff] bg-[#a8b4ff]/5",
    muted: "border-white/10 text-slate-400 bg-white/[0.02]",
  };
  return (
    <span
      className={`chip inline-flex items-center gap-1 rounded-full border px-2.5 py-1 ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

export function Confidence({ value, label = true }: { value: number; label?: boolean }) {
  const color =
    value >= 85 ? "#38e0c9" : value >= 75 ? "#7ee0ff" : value >= 65 ? "#ffb347" : "#ff8e6e";
  return (
    <div className="flex items-center gap-2">
      <div className="h-1.5 w-full max-w-[120px] overflow-hidden rounded-full bg-white/[0.06]">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${value}%`, background: color, boxShadow: `0 0 12px ${color}66` }}
        />
      </div>
      {label && (
        <span className="font-mono text-[11px] tabular-nums" style={{ color }}>
          {value}%
        </span>
      )}
    </div>
  );
}

export function ScoreRing({
  value,
  size = 52,
  label,
}: {
  value: number;
  size?: number;
  label?: string;
}) {
  const stroke = 4;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const color = value >= 85 ? "#38e0c9" : value >= 78 ? "#7ee0ff" : "#ffb347";
  return (
    <div className="relative inline-flex flex-col items-center" style={{ width: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} stroke="rgba(255,255,255,0.07)" strokeWidth={stroke} fill="none" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={color}
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c - (value / 100) * c}
          style={{ transition: "stroke-dashoffset 0.9s cubic-bezier(0.16,1,0.3,1)", filter: `drop-shadow(0 0 4px ${color}88)` }}
        />
      </svg>
      <span
        className="absolute font-mono text-[13px] font-semibold tabular-nums"
        style={{ top: size / 2 - 10, color }}
      >
        {value}
      </span>
      {label && <span className="chip mt-1 text-slate-500">{label}</span>}
    </div>
  );
}

export function Section({
  id,
  index,
  title,
  subtitle,
  right,
  children,
}: {
  id?: string;
  index?: string;
  title: string;
  subtitle?: string;
  right?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24">
      <div className="mb-4 flex items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            {index && (
              <span className="font-mono text-xs text-teal-glow/70">{index}</span>
            )}
            <h2 className="font-display text-xl font-semibold text-slate-100 sm:text-2xl">
              {title}
            </h2>
          </div>
          {subtitle && <p className="mt-1 max-w-2xl text-sm text-slate-400">{subtitle}</p>}
        </div>
        {right}
      </div>
      {children}
    </section>
  );
}

export function Card({
  children,
  className = "",
  glow = false,
}: {
  children: ReactNode;
  className?: string;
  glow?: boolean;
}) {
  return (
    <div
      className={`glass rounded-2xl p-5 ${glow ? "shadow-glow" : "shadow-card"} ${className}`}
    >
      {children}
    </div>
  );
}

export function SourceTag({ source }: { source: string }) {
  const map: Record<string, { label: string; tone: "teal" | "cyan" | "amber" | "muted" | "violet" }> = {
    website: { label: "website", tone: "cyan" },
    context: { label: "context", tone: "teal" },
    modeled_inference: { label: "modeled inference", tone: "violet" },
    demo_dataset: { label: "demo dataset", tone: "muted" },
    live_search: { label: "live search", tone: "amber" },
  };
  const m = map[source] ?? map.demo_dataset;
  return <Chip tone={m.tone}>{m.label}</Chip>;
}
