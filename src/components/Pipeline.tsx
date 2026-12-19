"use client";

import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { stages } from "@/data/content";

function Tools({ title, color, items }: { title: string; color: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <div>
      <h3 className={`${color} font-bold`}>{title}</h3>
      <ul className="mt-2 text-sm">
        {items.map((item, i) => (
          <li key={item} className="flex gap-2">
            <span className="text-text-dim" aria-hidden="true">{i === items.length - 1 ? "└──" : "├──"}</span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Pipeline() {
  const [active, setActive] = useState(2);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const stage = stages[active];

  function onKeyDown(e: KeyboardEvent) {
    const n = stages.length;
    const next =
      e.key === "ArrowRight" ? (active + 1) % n
      : e.key === "ArrowLeft" ? (active + n - 1) % n
      : e.key === "Home" ? 0
      : e.key === "End" ? n - 1
      : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <>
      <div className="stages" role="tablist" aria-label="Release stages" onKeyDown={onKeyDown}>
        {stages.map((s, i) => (
          <button
            key={s.id}
            ref={(el) => { tabs.current[i] = el; }}
            id={`tab-${s.id}`}
            role="tab"
            type="button"
            aria-selected={i === active}
            aria-controls="stage-panel"
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            style={{ "--i": i } as CSSProperties}
          >
            <span className="mark" aria-hidden="true">{i + 1}</span>
            {s.name.toLowerCase()}
          </button>
        ))}
      </div>
      <div
        id="stage-panel"
        role="tabpanel"
        aria-labelledby={`tab-${stage.id}`}
        tabIndex={0}
        className="mt-6 grid gap-8 md:grid-cols-2 rounded-lg border border-border bg-bg p-5 sm:p-6 min-h-[25rem] sm:min-h-[19rem] md:min-h-[14.5rem] content-start"
      >
        <p>{stage.summary}</p>
        <div className="grid gap-6 sm:grid-cols-2 content-start">
          <Tools title="at work" color="text-green" items={stage.work} />
          <Tools title="homelab, learning" color="text-yellow" items={stage.lab} />
        </div>
      </div>
    </>
  );
}
