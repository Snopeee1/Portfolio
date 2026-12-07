"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/portfolio";

/* Cinematic entrance on the home page. The pre-paint script in layout.tsx sets
   html[data-loader="on"], so the screen is up from the first frame; the
   intro (monogram, tagline, name, counter) is pure CSS and runs even before
   hydration. "Enter the Portfolio" lifts the screen and the cursors build
   the page; "See my Resume" opens the résumé in a new tab.
   If scripts never run, the pre-paint script lifts the screen on its own. */

export function EntranceLoader() {
  const enterRef = useRef<HTMLButtonElement>(null);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.hydrated = "true";
    if (root.dataset.loader !== "on") return;
    const t = window.setTimeout(() => enterRef.current?.focus({ preventScroll: true }), 3900);
    return () => window.clearTimeout(t);
  }, []);

  const enter = () => {
    if (leaving) return;
    setLeaving(true);
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.setTimeout(() => {
      delete root.dataset.loader;
      window.dispatchEvent(new CustomEvent("studio:enter", { detail: { simple: false } }));
      document.getElementById("op-title")?.focus({ preventScroll: true });
    }, reduced ? 0 : 1050);
  };

  return (
    <div className="entry" data-leaving={leaving || undefined} role="dialog" aria-modal="true" aria-labelledby="entry-title" aria-describedby="entry-tag"
      onKeyDown={e => { if (e.key === "Escape") enter(); }}>
      <div className="entry-grain" aria-hidden="true" />
      <div className="entry-glow" aria-hidden="true" />
      <p className="entry-corner tl">JG<i>.</i> Studio <span>— Junry Gallego</span></p>
      <p className="entry-corner tr">Portfolio <span>&rsquo;26</span></p>

      <div className="entry-center">
        <div className="entry-markwrap">
          <p id="entry-title" className="entry-mark" aria-label="JG, Junry Gallego">
            <span aria-hidden="true">J</span><span aria-hidden="true">G</span><i aria-hidden="true" />
          </p>
          {/* circular loader: the square dot orbits JG, then lands in its place */}
          <span className="entry-ring" aria-hidden="true" />
          <span className="entry-orbit" aria-hidden="true"><span className="entry-orb" /></span>
          <p className="entry-count" aria-hidden="true">Loading portfolio <b /></p>
        </div>
        <p id="entry-tag" className="entry-tag">systems that run. <em>stores that sell.</em></p>
        <p className="entry-sign"><span>Junry Jumawan Gallego</span></p>
        <div className="entry-ctas">
          <button ref={enterRef} type="button" className="entry-btn" onClick={enter}>Enter the Portfolio <span aria-hidden="true">→</span></button>
          <a className="entry-btn ghost" href={profile.resume} target="_blank" rel="noopener noreferrer">See my Resume <span aria-hidden="true">↗</span></a>
        </div>
      </div>

      <p className="entry-corner bl">Full-stack · Shopify · Systems</p>
      <p className="entry-corner br">Based in the Philippines <span>/ Working worldwide</span></p>
      <span className="entry-edge" aria-hidden="true" />
    </div>
  );
}
