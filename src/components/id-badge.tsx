"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

/* A conference-style ID badge hanging from a lanyard. The strap is a small
   verlet rope (fixed anchor at the top) and the card is one more rigid link,
   so it swings like a real badge: grab it and throw it, scrolling nudges it,
   and a light breeze keeps it moving. Physics only runs while it is on
   screen; reduced-motion users get a still badge. */

const SEGMENTS = 9;
const STRAP_TEXT = "JUNRY GALLEGO ✦ BUILT TO SHIP ✦ ".repeat(6);

type P = { x: number; y: number; px: number; py: number };

export function IdBadge({ placement = "about" }: { placement?: "hero" | "about" }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const strapRef = useRef<SVGPathElement>(null);
  const strapTextRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const stage = stageRef.current, card = cardRef.current, strap = strapRef.current, strapText = strapTextRef.current;
    if (!stage || !card || !strap || !strapText) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let W = 0, H = 0, cardW = 0, cardH = 0, seg = 0, link = 0, ax = 0;
    let pts: P[] = [];
    const measure = () => {
      W = stage.clientWidth; H = stage.clientHeight;
      cardW = card.offsetWidth; cardH = card.offsetHeight;
      const strapLen = Math.min(300, Math.max(150, H - cardH - 40));
      seg = strapLen / SEGMENTS;
      link = cardH / 2 + 6; // clip to card centre
      ax = W / 2;
      pts = [];
      for (let i = 0; i <= SEGMENTS; i++) pts.push({ x: ax, y: i * seg, px: ax, py: i * seg });
      const cy = strapLen + link;
      pts.push({ x: ax, y: cy, px: ax, py: cy });
    };
    measure();

    let drag: { id: number; ox: number; oy: number; x: number; y: number } | null = null;
    let t = 0;

    const constrain = (a: P, b: P, len: number, pinA: boolean, pinB: boolean) => {
      const dx = b.x - a.x, dy = b.y - a.y;
      const d = Math.hypot(dx, dy) || 0.001;
      const diff = (d - len) / d;
      if (pinA && pinB) return;
      if (pinA) { b.x -= dx * diff; b.y -= dy * diff; return; }
      if (pinB) { a.x += dx * diff; a.y += dy * diff; return; }
      a.x += dx * diff * .5; a.y += dy * diff * .5;
      b.x -= dx * diff * .5; b.y -= dy * diff * .5;
    };

    const step = () => {
      t += 1;
      const last = pts.length - 1;
      const breeze = Math.sin(t / 95) * .035 + Math.sin(t / 37) * .015;
      for (let i = 1; i <= last; i++) {
        const p = pts[i];
        if (drag && i === last) continue;
        const vx = (p.x - p.px) * .985, vy = (p.y - p.py) * .985;
        p.px = p.x; p.py = p.y;
        p.x += vx + (i === last ? breeze : 0);
        p.y += vy + .55;
      }
      if (drag) {
        const c = pts[last];
        c.px = c.x; c.py = c.y;
        c.x = drag.x; c.y = drag.y;
      }
      for (let k = 0; k < 14; k++) {
        pts[0].x = ax; pts[0].y = 0;
        for (let i = 0; i < SEGMENTS; i++) constrain(pts[i], pts[i + 1], seg, i === 0, false);
        constrain(pts[SEGMENTS], pts[last], link, false, !!drag);
        /* keep the card inside the stage so it can't be flung off-screen */
        const c = pts[last];
        c.x = Math.min(W - cardW * .45, Math.max(cardW * .45, c.x));
        c.y = Math.min(H - cardH * .5 - 8, Math.max(cardH * .3, c.y));
      }
    };

    const render = () => {
      const clip = pts[SEGMENTS], c = pts[pts.length - 1];
      const angle = Math.atan2(c.x - clip.x, c.y - clip.y);
      let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
      for (let i = 1; i < SEGMENTS; i++) {
        const mx = (pts[i].x + pts[i + 1].x) / 2, my = (pts[i].y + pts[i + 1].y) / 2;
        d += ` Q ${pts[i].x.toFixed(1)} ${pts[i].y.toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)}`;
      }
      d += ` L ${clip.x.toFixed(1)} ${clip.y.toFixed(1)}`;
      strap.setAttribute("d", d);
      strapText.setAttribute("d", d);
      card.style.transform = `translate3d(${(c.x - cardW / 2).toFixed(1)}px, ${(c.y - cardH / 2).toFixed(1)}px, 0) rotate(${(-angle).toFixed(4)}rad)`;
      card.style.setProperty("--tilt", (-angle * 57.3).toFixed(1));
    };

    if (reduced) { for (let i = 0; i < 200; i++) step(); render(); return; }

    let raf = 0, visible = false, scrollY = window.scrollY;
    const loop = () => { raf = 0; if (!visible || document.hidden) return; step(); render(); raf = requestAnimationFrame(loop); };
    const start = () => { if (!raf) raf = requestAnimationFrame(loop); };
    for (let i = 0; i < 120; i++) step();
    render();

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start(); }, { rootMargin: "120px" });
    io.observe(stage);

    const toLocal = (e: PointerEvent) => { const r = stage.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    const down = (e: PointerEvent) => {
      const p = toLocal(e), c = pts[pts.length - 1];
      drag = { id: e.pointerId, ox: p.x - c.x, oy: p.y - c.y, x: c.x, y: c.y };
      card.setPointerCapture(e.pointerId);
      card.dataset.grab = "true";
      start();
    };
    const move = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      const p = toLocal(e);
      drag.x = p.x - drag.ox; drag.y = p.y - drag.oy;
    };
    const up = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      drag = null;
      delete card.dataset.grab;
    };
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      e.preventDefault();
      const c = pts[pts.length - 1];
      c.px = c.x - (Math.random() > .5 ? 14 : -14);
      start();
    };
    const onScroll = () => {
      const dy = window.scrollY - scrollY;
      scrollY = window.scrollY;
      if (!visible) return;
      const c = pts[pts.length - 1];
      c.px -= Math.max(-6, Math.min(6, dy * .08));
      c.py += Math.max(-4, Math.min(4, dy * .05));
    };
    const onResize = () => { measure(); for (let i = 0; i < 120; i++) step(); render(); };

    card.addEventListener("pointerdown", down);
    card.addEventListener("pointermove", move);
    card.addEventListener("pointerup", up);
    card.addEventListener("pointercancel", up);
    card.addEventListener("keydown", key);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", start);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      card.removeEventListener("pointerdown", down);
      card.removeEventListener("pointermove", move);
      card.removeEventListener("pointerup", up);
      card.removeEventListener("pointercancel", up);
      card.removeEventListener("keydown", key);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", start);
    };
  }, []);

  return (
    <div ref={stageRef} className={placement === "hero" ? "badge-stage badge-hero" : "badge-stage"}
      {...(placement === "hero" ? { "data-intro": "3" } : { "data-build": "" })} data-label="Badge · ID">
      <svg className="badge-strap" aria-hidden="true">
        <defs><path id="strap-path" ref={strapTextRef} /></defs>
        <path ref={strapRef} className="strap-band" />
        <text className="strap-text" dy="3.5"><textPath href="#strap-path">{STRAP_TEXT}</textPath></text>
      </svg>
      <div ref={cardRef} className="badge-card" tabIndex={0} role="img" aria-label="ID badge: Junry Jumawan Gallego, full-stack developer, 6 years of coding and Shopify experience, Iligan City, Philippines. Drag it to swing it.">
        <span className="badge-clip" aria-hidden="true"><i /></span>
        <div className="badge-top" aria-hidden="true"><b>JG<i>.</i></b><span>Studio pass</span></div>
        <div className="badge-photo" aria-hidden="true">
          <Image src="/profile/junry-gallego-crossed-arms.png" alt="" width={300} height={300} sizes="240px" draggable={false} preload={placement === "hero"} />
        </div>
        <div className="badge-info" aria-hidden="true">
          <strong>Junry J. Gallego</strong>
          <span>Full-stack developer</span>
          <dl>
            <div><dt>ID</dt><dd>JG-2026</dd></div>
            <div><dt>Code + Shopify</dt><dd>6 years</dd></div>
            <div><dt>Base</dt><dd>Iligan City, PH</dd></div>
            <div><dt>Access</dt><dd>All systems</dd></div>
          </dl>
        </div>
        <div className="badge-code" aria-hidden="true">
          {[3, 1, 2, 1, 1, 3, 2, 1, 3, 1, 1, 2, 3, 1, 2, 2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2, 3, 1].map((w, i) => <i key={i} style={{ width: w * 1.6 }} />)}
          <small>0402 · 2026 · AU UK PH</small>
        </div>
        <span className="badge-sheen" aria-hidden="true" />
      </div>
      <p className="badge-hint" aria-hidden="true">drag me ↗</p>
    </div>
  );
}
