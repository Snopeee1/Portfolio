"use client";

import { useSyncExternalStore } from "react";
import { Pause, Play } from "lucide-react";

/* Lets a visitor stop the cursors and looping strips. The choice is kept in
   localStorage and applied before paint by the script in layout.tsx. */
const EVENT = "jg:motion";
const subscribe = (cb: () => void) => { window.addEventListener(EVENT, cb); return () => window.removeEventListener(EVENT, cb); };
const read = () => document.documentElement.dataset.calm === "on";

export function useCalm() { return useSyncExternalStore(subscribe, read, () => false); }

export function MotionToggle() {
  const calm = useCalm();
  const flip = () => {
    const root = document.documentElement;
    if (calm) delete root.dataset.calm; else root.dataset.calm = "on";
    try { localStorage.setItem("jg-motion", calm ? "on" : "off"); } catch { /* private mode: this visit only */ }
    window.dispatchEvent(new Event(EVENT));
  };
  return <button type="button" className="motion-toggle" onClick={flip}>{calm ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}{calm ? "Play cursors" : "Pause cursors"}</button>;
}
