"use client";

import { useCallback, useRef, useState } from "react";
import Nav from "@/components/Nav";
import IntakeScreen, { IntakeValues } from "@/components/IntakeScreen";
import ActivationScreen from "@/components/ActivationScreen";
import Dashboard from "@/components/Dashboard";
import { buildDemoWorldModel } from "@/lib/demoData";
import { GTMWorldModel, Mode } from "@/lib/types";

type Screen = "intake" | "activating" | "dashboard";

export default function Home() {
  const [screen, setScreen] = useState<Screen>("intake");
  const [mode, setMode] = useState<Mode>("demo");
  const [model, setModel] = useState<GTMWorldModel | null>(null);
  const pending = useRef<GTMWorldModel | null>(null);

  const build = useCallback(async (v: IntakeValues) => {
    setMode(v.mode);
    setScreen("activating");

    // Kick off the build. Demo data is the guaranteed fallback — the app
    // works even with no internet and never gets stuck.
    const fallback = buildDemoWorldModel({
      website: v.website,
      revenueGoal: v.revenueGoal,
      optionalContext: v.optionalContext,
      mode: v.mode,
    });
    pending.current = fallback;

    try {
      const res = await fetch("/api/build-world-model", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          website: v.website,
          revenueGoal: v.revenueGoal,
          optionalContext: v.optionalContext,
          mode: v.mode,
        }),
      });
      const data = (await res.json()) as GTMWorldModel;
      if (data?.targetAccounts?.length) pending.current = data;
    } catch {
      pending.current = fallback;
    }
  }, []);

  const handleActivationDone = useCallback(() => {
    setModel(pending.current ?? buildDemoWorldModel());
    setMode(pending.current?.mode ?? "demo");
    setScreen("dashboard");
    requestAnimationFrame(() => window.scrollTo({ top: 0 }));
  }, []);

  const reset = useCallback(() => {
    setModel(null);
    pending.current = null;
    setMode("demo");
    setScreen("intake");
    window.scrollTo({ top: 0 });
  }, []);

  const runAgain = useCallback(() => {
    pending.current = model ?? buildDemoWorldModel();
    setScreen("activating");
  }, [model]);

  return (
    <main className="relative min-h-screen">
      <Nav mode={mode} onReset={reset} showReset={screen !== "intake"} />

      {screen === "intake" && <IntakeScreen onSubmit={build} />}
      {screen === "activating" && <ActivationScreen onDone={handleActivationDone} />}
      {screen === "dashboard" && model && (
        <Dashboard model={model} setModel={setModel} onReset={reset} onRunAgain={runAgain} />
      )}
    </main>
  );
}
