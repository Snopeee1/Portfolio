"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { IdBadge } from "./id-badge";
import { enterWithMusic, enterWithoutMusic } from "./music-player";

/* Entrance on the home page: the ID badge drops in on its lanyard and builds
   itself, and the visitor clicks/taps it (or scrolls, swipes up, or presses
   Enter) to go in. On entry the card is scanned ("Access granted"), flies
   into its hanging spot in the hero, and the cursors build the rest of the
   page.

   The pre-paint script in layout.tsx sets html[data-loader="on"] (once per
   visit session), so the screen is up from the first frame. The corner notes,
   hint are built by the cursors in StudioDirector
   ([data-ebuild]), with a CSS failsafe. If scripts never run, the pre-paint
   script lifts the screen on its own. */

export function EntranceLoader() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const leavingRef = useRef(false);
  const [leaving, setLeaving] = useState(false);
  const [flying, setFlying] = useState(false);

  const enter = useCallback((quiet = false) => {
    const root = document.documentElement;
    if (leavingRef.current || root.dataset.loader !== "on") return;
    leavingRef.current = true;
    /* must run inside the visitor's click: browsers only allow sound after one */
    if (quiet) enterWithoutMusic(); else enterWithMusic();
    setLeaving(true);
    /* the page behind has been skipped until now (see cinema.css); bring it back */
    root.dataset.leaving = "true";
    try { sessionStorage.setItem("jg-entered", "1"); } catch { /* private mode: show it again next time */ }

    const overlay = overlayRef.current;
    const stage = overlay?.querySelector<HTMLElement>(".badge-intro");
    const card = stage?.querySelector<HTMLElement>(".badge-card");
    const heroStage = document.querySelector<HTMLElement>(".badge-hero");
    const heroCard = heroStage?.querySelector<HTMLElement>(".badge-card");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const finish = () => {
      /* the hero badge takes over exactly where the flying card landed */
      if (heroStage) heroStage.dataset.built = "instant";
      delete root.dataset.loader;
      delete root.dataset.leaving;
      window.dispatchEvent(new CustomEvent("studio:enter", { detail: { simple: false } }));
      document.getElementById("op-title")?.focus({ preventScroll: true });
    };
    if (reduced || !stage || !card || !heroCard) { finish(); return; }

    /* 1. scan + "Access granted", 2. fly into the hero */
    window.setTimeout(() => {
      stage.dataset.frozen = "true";
      const to = heroCard.getBoundingClientRect();
      const st = stage.getBoundingClientRect();
      const w = card.offsetWidth, h = card.offsetHeight;
      const s = heroCard.offsetWidth / w;
      const tx = to.left + to.width / 2 - st.left - w / 2;
      const ty = to.top + to.height / 2 - st.top - h / 2;
      setFlying(true);
      const anim = card.animate(
        [{ transform: card.style.transform }, { transform: `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(${s.toFixed(4)})` }],
        { duration: 950, easing: "cubic-bezier(.7,0,.2,1)", fill: "forwards" },
      );
      anim.onfinish = finish;
    }, 720);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.hydrated = "true";
    if (root.dataset.loader !== "on") return;
    /* other ways in: scroll, swipe up, or the keyboard */
    const onWheel = (e: WheelEvent) => { if (Math.abs(e.deltaY) > 24) enter(); };
    let touchY: number | null = null;
    const onTouchStart = (e: TouchEvent) => {
      touchY = (e.target as Element).closest(".badge-card") ? null : e.touches[0].clientY;
    };
    const onTouchMove = (e: TouchEvent) => { if (touchY !== null && touchY - e.touches[0].clientY > 50) { touchY = null; enter(); } };
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as Element).closest?.("a, .entry-quiet")) return;
      if (["Enter", "ArrowDown", "PageDown", " ", "Escape"].includes(e.key)) { e.preventDefault(); enter(); }
    };
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKey);
    };
  }, [enter]);

  return (
    <div ref={overlayRef} className="entry" data-leaving={leaving || undefined} data-flying={flying || undefined}
      role="dialog" aria-modal="true" aria-label="Junry Jumawan Gallego, portfolio entrance">
      <div className="entry-grain" aria-hidden="true" />
      <div className="entry-glow" aria-hidden="true" />
      <p className="entry-corner tl" data-ebuild="3" data-mode="text">JG<i>.</i> <span>— Junry Gallego</span></p>
      <p className="entry-corner tr" data-ebuild="3" data-mode="text">Portfolio <span>&rsquo;26</span></p>

      <IdBadge placement="intro" onActivate={() => enter()} />

      <div className="entry-foot">
        <p className="entry-hint" data-ebuild="1" data-mode="text"><i aria-hidden="true" /><span className="on-hover">Click the ID to enter</span><span className="on-touch">Tap the ID to enter</span></p>
        <p className="entry-music" data-ebuild="1" data-mode="text">Music starts when you enter. It plays through Spotify, which uses cookies. <button type="button" className="entry-quiet" onClick={() => enter(true)}>Enter without music</button></p>
      </div>

      <p className="entry-corner bl" data-ebuild="3" data-mode="text">Full-stack · Shopify · Systems</p>
      <p className="entry-corner br" data-ebuild="3" data-mode="text">Based in the Philippines <span>/ Working worldwide</span></p>
    </div>
  );
}
