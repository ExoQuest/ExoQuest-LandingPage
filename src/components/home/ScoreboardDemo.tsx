"use client";

import React, { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

const ROW_H = 52;

// Illustrative team names and scores only. Not real competition data.
const INITIAL = [
  { id: "a", name: "null_pointers", pts: 1450 },
  { id: "b", name: "stack_smashers", pts: 1380 },
  { id: "c", name: "byte_me", pts: 1275 },
  { id: "d", name: "r00t_cause", pts: 1120 },
  { id: "e", name: "segfault_club", pts: 990 },
];

export function ScoreboardDemo() {
  const [rows, setRows] = useState(INITIAL);
  const [bump, setBump] = useState<string | null>(null);
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.2 });
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!inView || reduce) return;
    let clear: ReturnType<typeof setTimeout> | undefined;
    const tick = setInterval(() => {
      if (document.hidden) return;
      setRows((prev) => {
        const i = Math.floor(Math.random() * prev.length);
        const gain = 50 + Math.floor(Math.random() * 6) * 25;
        setBump(prev[i].id);
        return prev.map((r, idx) => (idx === i ? { ...r, pts: r.pts + gain } : r));
      });
      clear = setTimeout(() => setBump(null), 900);
    }, 2200);
    return () => {
      clearInterval(tick);
      if (clear) clearTimeout(clear);
    };
  }, [inView, reduce]);

  const rankOf = new Map(
    [...rows].sort((a, b) => b.pts - a.pts).map((r, i) => [r.id, i] as const)
  );

  return (
    <figure ref={ref} className="hv-board" style={{ margin: 0 }} aria-label="Sample scoreboard">
      <div className="hv-board-bar">
        <span>Scoreboard</span>
        <span className="hv-live-badge">
          <span className="hv-dot" aria-hidden="true" />
          Live
        </span>
      </div>
      <ol className="hv-board-rows">
        {rows.map((r) => {
          const rank = rankOf.get(r.id) ?? 0;
          return (
            <li
              key={r.id}
              className={`hv-row${bump === r.id ? " is-bump" : ""}`}
              style={{ transform: `translateY(${rank * ROW_H}px)` }}
            >
              <span className="hv-rank">{rank + 1}</span>
              <span className="hv-team">{r.name}</span>
              <span className="hv-pts">{r.pts}</span>
            </li>
          );
        })}
      </ol>
      <figcaption className="hv-board-note">Sample data for illustration.</figcaption>
    </figure>
  );
}
