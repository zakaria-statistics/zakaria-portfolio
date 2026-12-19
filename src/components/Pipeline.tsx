"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { stages } from "@/data/content";
import Window from "./Window";

function Tools({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <div>
      <h3>{title}</h3>
      <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
    </div>
  );
}

export default function Pipeline() {
  const [active, setActive] = useState(2);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const stage = stages[active];

  function onKeyDown(e: KeyboardEvent) {
    const last = stages.length - 1;
    const next =
      e.key === "ArrowRight" ? (active === last ? 0 : active + 1)
      : e.key === "ArrowLeft" ? (active === 0 ? last : active - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <Window title="How a release moves" className="pipeline">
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
            style={{ "--i": i } as React.CSSProperties}
          >
            <span className="dot" aria-hidden="true">
              <svg viewBox="0 0 16 16"><path d="M3.5 8.5l3 3 6-7" /></svg>
            </span>
            {s.name}
          </button>
        ))}
      </div>
      <div className="stage-panel" id="stage-panel" role="tabpanel" aria-labelledby={`tab-${stage.id}`} tabIndex={0}>
        <p>{stage.summary}</p>
        <div className="tools">
          <Tools title="At work" items={stage.work} />
          <Tools title="Homelab and learning" items={stage.lab} />
        </div>
      </div>
    </Window>
  );
}
