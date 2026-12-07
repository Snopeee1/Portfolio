"use client";

import { useEffect, useRef, useState } from "react";

/* Cinematic entrance on the home page. The pre-paint script in layout.tsx sets
   html[data-loader="on"], so the screen is up from the first frame; the
   intro (monogram, tagline, signature, counter) is pure CSS and runs even
   before hydration. The two choices hand off to the cursor studio:
   "enter the studio" plays the full build, "simple mode" skips the cursors.
   If scripts never run, the pre-paint script lifts the screen on its own. */

export function EntranceLoader() {
  const enterRef = useRef<HTMLButtonElement>(null);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.hydrated = "true";
    if (root.dataset.loader !== "on") return;
    const t = window.setTimeout(() => enterRef.current?.focus({ preventScroll: true }), 1900);
    return () => window.clearTimeout(t);
  }, []);

  const choose = (simple: boolean) => {
    if (leaving) return;
    setLeaving(true);
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (simple) root.dataset.simple = "true";
    window.setTimeout(() => {
      delete root.dataset.loader;
      window.dispatchEvent(new CustomEvent("studio:enter", { detail: { simple } }));
      document.getElementById("op-title")?.focus({ preventScroll: true });
    }, reduced ? 0 : 1050);
  };

  return (
    <div className="entry" data-leaving={leaving || undefined} role="dialog" aria-modal="true" aria-labelledby="entry-title" aria-describedby="entry-tag"
      onKeyDown={e => { if (e.key === "Escape") choose(false); }}>
      <div className="entry-grain" aria-hidden="true" />
      <div className="entry-glow" aria-hidden="true" />
      <p className="entry-corner tl">JG<i>.</i> Studio <span>— Junry Gallego</span></p>
      <p className="entry-corner tr">Portfolio <span>&rsquo;26</span></p>

      <div className="entry-center">
        <p id="entry-title" className="entry-mark" aria-label="JG, Junry Gallego">
          <span aria-hidden="true">J</span><span aria-hidden="true">G</span><i aria-hidden="true" />
        </p>
        <p id="entry-tag" className="entry-tag">software that <em>actually ships.</em></p>
        <p className="entry-sign" aria-label="xoxo, Junry"><span aria-hidden="true">xoxo, Junry</span></p>
        <p className="entry-count" aria-hidden="true">Loading studio <b /></p>
        <div className="entry-ctas">
          <button ref={enterRef} type="button" className="entry-btn" onClick={() => choose(false)}>enter the studio <span aria-hidden="true">→</span></button>
          <button type="button" className="entry-btn ghost" onClick={() => choose(true)}>simple mode</button>
        </div>
      </div>

      <p className="entry-corner bl">Full-stack · Shopify · Systems</p>
      <p className="entry-corner br">Based in the Philippines <span>/ Working worldwide</span></p>
      <span className="entry-edge" aria-hidden="true" />
    </div>
  );
}
