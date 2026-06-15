"use client";

import { useMemo } from "react";
import { WorldModelNode } from "@/lib/types";

interface Props {
  nodes: WorldModelNode[];
  /** 0..1 — how lit the brain is (drives node opacity ramp). */
  activation?: number;
  /** node id currently emphasized */
  activeNodeId?: string;
  compact?: boolean;
  className?: string;
}

const CATEGORY_COLOR: Record<string, string> = {
  Foundation: "#4cc9f0",
  Demand: "#7ee0ff",
  Signals: "#38e0c9",
  Narrative: "#a8b4ff",
  Scoring: "#ffb347",
  Outcomes: "#6ce5b6",
  Ecosystem: "#8de1ff",
  Engine: "#38e0c9",
};

export default function BrainVisual({
  nodes,
  activation = 1,
  activeNodeId,
  compact = false,
  className = "",
}: Props) {
  const W = 760;
  const H = 560;
  const cx = W / 2;
  const cy = H / 2;

  const placed = useMemo(() => {
    const n = nodes.length;
    const ringSplit = Math.ceil(n / 2);
    return nodes.map((node, i) => {
      const inner = i < ringSplit;
      const ringIndex = inner ? i : i - ringSplit;
      const ringCount = inner ? ringSplit : n - ringSplit;
      const radius = inner ? 150 : 248;
      const angleOffset = inner ? -Math.PI / 2 : -Math.PI / 2 + Math.PI / ringCount;
      const angle = angleOffset + (ringIndex / ringCount) * Math.PI * 2;
      return {
        node,
        x: cx + Math.cos(angle) * radius * (compact ? 1 : 1.04),
        y: cy + Math.sin(angle) * radius * 0.82,
        r: inner ? 7 : 6,
        delay: (i % 7) * 0.35,
      };
    });
  }, [nodes, cx, cy, compact]);

  const byId = useMemo(() => {
    const map = new Map<string, (typeof placed)[number]>();
    placed.forEach((p) => map.set(p.node.id, p));
    return map;
  }, [placed]);

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className={className}
      style={{ width: "100%", height: "auto", display: "block" }}
      role="img"
      aria-label="GTM World Model neural graph"
    >
      <defs>
        <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#5ff0db" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#1fb39d" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#0a1620" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="haze" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#38e0c9" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#38e0c9" stopOpacity="0" />
        </radialGradient>
        <filter id="soft" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* atmosphere */}
      <ellipse cx={cx} cy={cy} rx={330} ry={250} fill="url(#haze)" />

      {/* edges between connected nodes */}
      <g stroke="#2b6f6a" strokeWidth="1" fill="none" opacity={0.5 * activation + 0.18}>
        {placed.map((p) =>
          p.node.connectedNodes.map((cid) => {
            const t = byId.get(cid);
            if (!t) return null;
            return (
              <line
                key={`${p.node.id}-${cid}`}
                x1={p.x}
                y1={p.y}
                x2={t.x}
                y2={t.y}
                strokeDasharray="3 7"
                style={{ animation: `dash 3.4s linear infinite`, strokeDashoffset: 40 }}
              />
            );
          }),
        )}
      </g>

      {/* spokes to core */}
      <g stroke="#1f5b56" strokeWidth="0.9" opacity={0.4 * activation + 0.12}>
        {placed.map((p) => (
          <line key={`spoke-${p.node.id}`} x1={cx} y1={cy} x2={p.x} y2={p.y} />
        ))}
      </g>

      {/* core */}
      <circle cx={cx} cy={cy} r={96} fill="url(#coreGlow)" className="animate-pulseNode" />
      <circle cx={cx} cy={cy} r={40} fill="#08171a" stroke="#3fe6cf" strokeWidth="1.4" filter="url(#soft)" />
      <text
        x={cx}
        y={cy - 4}
        textAnchor="middle"
        fontFamily="var(--font-display)"
        fontSize="13"
        fontWeight="700"
        fill="#eafffb"
      >
        GTM
      </text>
      <text
        x={cx}
        y={cy + 12}
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="8"
        letterSpacing="1.5"
        fill="#7fe9d6"
      >
        WORLD MODEL
      </text>

      {/* nodes */}
      {placed.map((p, i) => {
        const color = CATEGORY_COLOR[p.node.category] ?? "#38e0c9";
        const lit = i / placed.length <= activation;
        const isActive = p.node.id === activeNodeId;
        return (
          <g key={p.node.id} opacity={lit ? 1 : 0.22} style={{ transition: "opacity 0.5s" }}>
            <circle
              cx={p.x}
              cy={p.y}
              r={p.r + (isActive ? 5 : 3)}
              fill={color}
              opacity={isActive ? 0.4 : 0.16}
              className={lit ? "animate-pulseNode" : ""}
              style={{ animationDelay: `${p.delay}s`, transformOrigin: `${p.x}px ${p.y}px` }}
            />
            <circle cx={p.x} cy={p.y} r={p.r} fill={color} filter="url(#soft)" />
            <circle cx={p.x} cy={p.y} r={p.r - 3} fill="#06110f" opacity={0.5} />
            {!compact && (
              <text
                x={p.x}
                y={p.y > cy ? p.y + 20 : p.y - 13}
                textAnchor="middle"
                fontFamily="var(--font-mono)"
                fontSize="9.5"
                fill={lit ? "#cfeee8" : "#5a6b73"}
                style={{ transition: "fill 0.5s" }}
              >
                {p.node.label}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}
