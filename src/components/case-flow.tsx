"use client";

import { useState } from "react";
import type { Step } from "@/data/cases";

/* Steps as panels: the open one takes the room, the rest stay as labels.
   Side by side on wide screens, stacked on phones. */
export function CaseFlow({ steps }: { steps: Step[] }) {
  const [open, setOpen] = useState(0);
  return (
    <ol className="cf">
      {steps.map((s, i) => (
        <li key={s.title} data-open={open === i} data-past={i < open || undefined}>
          <button type="button" aria-expanded={open === i} onClick={() => setOpen(i)} onPointerEnter={e => { if (e.pointerType === "mouse") setOpen(i); }}>
            <span className="cf-n">{i + 1}</span>
            <strong className="display">{s.title}</strong>
          </button>
          <div className="cf-text"><p>{s.text}</p></div>
        </li>
      ))}
    </ol>
  );
}
