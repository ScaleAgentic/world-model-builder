"use client";

import { Mode } from "@/lib/types";

export default function Nav({
  mode,
  onReset,
  showReset,
}: {
  mode: Mode;
  onReset: () => void;
  showReset: boolean;
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-ink-900/70 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-5">
        <div className="flex items-center gap-3">
          <div className="relative flex h-7 w-7 items-center justify-center rounded-lg bg-teal-glow/10 ring-1 ring-teal-glow/30">
            <span className="absolute h-2 w-2 rounded-full bg-teal-glow shadow-[0_0_12px_2px_rgba(56,224,201,0.8)]" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-display text-base font-bold tracking-tight text-slate-100">
              Scout
            </span>
            <span className="hidden font-mono text-[11px] uppercase tracking-wider text-slate-500 sm:inline">
              AI Brain for Revenue Teams
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span
            className={`chip inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 ${
              mode === "live"
                ? "border-amber-glow/30 bg-amber-glow/5 text-amber-glow"
                : "border-teal-glow/25 bg-teal-glow/5 text-teal-glow"
            }`}
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-current" />
            {mode === "live" ? "Live Mode" : "Demo Mode: live workflow simulation"}
          </span>
          {showReset && (
            <button
              onClick={onReset}
              className="rounded-lg border border-white/10 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-teal-glow/40 hover:text-teal-glow"
            >
              Reset Demo
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
