"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

/* A conference-style ID badge hanging from a lanyard. The strap is a small
   verlet rope (fixed anchor at the top) and the card is one more rigid link,
   so it swings like a real badge when you grab and throw it, then settles
   back to hanging straight. Scrolling does not move it. The card also tilts
   in 3D toward the pointer, with a light sheen that follows the tilt.

   placement="intro" is the entrance screen: the lanyard drops in from the
   top, the card builds itself, and a click/tap (not a drag) calls onActivate.
   Setting data-frozen on the stage stops the physics so the entrance screen
   can fly the card into the hero.

   Physics only runs while the badge is on screen; reduced-motion users get a
   still badge. */

const SEGMENTS = 9;
const STRAP_TEXT = "JUNRY GALLEGO ✦ BUILT TO SHIP ✦ ".repeat(6);

/* the barcode: bar, gap, bar, gap… stretched to the full width of the strip */
const CODE = "3121131221132112312113221311221321123112213212311321122131121321131122312113";
const { bars: BARS, width: BARCODE_WIDTH } = [...CODE, "2"].map(Number).reduce(
  (acc, w, i) => { if (i % 2 === 0) acc.bars.push({ x: acc.width, w }); acc.width += w; return acc; },
  { bars: [] as { x: number; w: number }[], width: 0 },
);

type P = { x: number; y: number; px: number; py: number };
type Placement = "hero" | "about" | "intro" | "lost";

export function IdBadge({ placement = "about", onActivate }: { placement?: Placement; onActivate?: () => void }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const strapRef = useRef<SVGPathElement>(null);
  const strapTextRef = useRef<SVGPathElement>(null);
  const activateRef = useRef(onActivate);
  useEffect(() => { activateRef.current = onActivate; }, [onActivate]);

  useEffect(() => {
    const stage = stageRef.current, card = cardRef.current, strap = strapRef.current, strapText = strapTextRef.current;
    if (!stage || !card || !strap || !strapText) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const intro = placement === "intro";

    let W = 0, H = 0, cardW = 0, cardH = 0, seg = 0, link = 0, ax = 0;
    let lift = 0, side = 0, lowering = 1;
    let pts: P[] = [];
    const measure = (dropIn = false) => {
      W = stage.clientWidth; H = stage.clientHeight;
      cardW = card.offsetWidth; cardH = card.offsetHeight;
      const strapLen = intro
        ? Math.min(260, Math.max(60, H * .45 - cardH * .5 - 6))
        : Math.min(300, Math.max(150, H - cardH - 40));
      seg = strapLen / SEGMENTS;
      link = cardH / 2 + 6; // clip to card centre
      ax = W / 2;
      /* drop in: the whole badge starts hanging straight, above the screen and a
         little to one side; the top of the lanyard is then lowered into place
         (see "lowering" below), so the card swings in but always stays below its clip */
      lift = dropIn ? strapLen + cardH + 60 : 0;
      side = dropIn ? Math.max(0, Math.min(cardW * .6, W * .5 - cardW * .55)) : 0;
      lowering = dropIn ? 0 : 1;
      pts = [];
      for (let i = 0; i <= SEGMENTS; i++) {
        const y = i * seg - lift, x = ax + side;
        pts.push({ x, y, px: x, py: y });
      }
      const cy = strapLen + link - lift, cx = ax + side;
      pts.push({ x: cx, y: cy, px: cx, py: cy });
    };
    measure(intro && !reduced);

    let drag: { id: number; ox: number; oy: number; x: number; y: number; sx: number; sy: number; t: number; moved: boolean } | null = null;
    /* 3D tilt toward the pointer, eased */
    const tilt = { x: 0, y: 0, tx: 0, ty: 0 };
    let frame = 0;

    /* rope: a lanyard can only pull, never push, so it can't balance upside down.
       The card link (clip to card centre) stays rigid. */
    const constrain = (a: P, b: P, len: number, pinA: boolean, pinB: boolean, rope = false) => {
      const dx = b.x - a.x, dy = b.y - a.y;
      const d = Math.hypot(dx, dy) || 0.001;
      if (rope && d <= len) return;
      const diff = (d - len) / d;
      if (pinA && pinB) return;
      if (pinA) { b.x -= dx * diff; b.y -= dy * diff; return; }
      if (pinB) { a.x += dx * diff; a.y += dy * diff; return; }
      a.x += dx * diff * .5; a.y += dy * diff * .5;
      b.x -= dx * diff * .5; b.y -= dy * diff * .5;
    };

    const step = () => {
      const last = pts.length - 1;
      for (let i = 1; i <= last; i++) {
        const p = pts[i];
        if (drag && i === last) continue;
        const vx = (p.x - p.px) * .975, vy = (p.y - p.py) * .975;
        p.px = p.x; p.py = p.y;
        p.x += vx;
        p.y += vy + .55;
      }
      if (drag) {
        const c = pts[last];
        c.px = c.x; c.py = c.y;
        c.x = drag.x; c.y = drag.y;
      }
      /* lowering the lanyard on the intro: ease the anchor from above the screen to the top edge */
      let anchorX = ax, anchorY = 0;
      if (lowering < 1) {
        lowering = Math.min(1, lowering + 1 / 55);
        const e = 1 - Math.pow(1 - lowering, 3);
        anchorX = ax + side * (1 - e);
        anchorY = -lift * (1 - e);
      }
      for (let k = 0; k < 14; k++) {
        pts[0].x = anchorX; pts[0].y = anchorY;
        for (let i = 0; i < SEGMENTS; i++) constrain(pts[i], pts[i + 1], seg, i === 0, false, true);
        constrain(pts[SEGMENTS], pts[last], link, false, !!drag);
        /* while dragging, keep the card inside the stage so it can't be pulled off-screen */
        if (drag) {
          const c = pts[last];
          c.x = Math.min(W - cardW * .45, Math.max(cardW * .45, c.x));
          c.y = Math.min(H - cardH * .5 - 8, Math.max(cardH * .3, c.y));
        }
      }
      /* tilt: follow the pointer; on the intro, a slow idle turn so it reads as 3D on touch screens too */
      frame += 1;
      const idle = intro && !drag && tilt.tx === 0 && tilt.ty === 0;
      const gx = idle ? Math.sin(frame / 70) * 9 : tilt.tx;
      const gy = idle ? Math.sin(frame / 110) * 4 : tilt.ty;
      tilt.x += (gx - tilt.x) * .12;
      tilt.y += (gy - tilt.y) * .12;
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
      card.style.transform = `translate3d(${(c.x - cardW / 2).toFixed(1)}px, ${(c.y - cardH / 2).toFixed(1)}px, 0) rotate(${(-angle).toFixed(4)}rad) rotateY(${tilt.x.toFixed(2)}deg) rotateX(${tilt.y.toFixed(2)}deg)`;
      card.style.setProperty("--tilt", (-angle * 57.3 + tilt.x).toFixed(1));
      card.style.setProperty("--rx", tilt.x.toFixed(2));
      card.style.setProperty("--ry", tilt.y.toFixed(2));
    };

    if (reduced) {
      for (let i = 0; i < 200; i++) step();
      render();
      card.dataset.live = "true";
      const key = (e: KeyboardEvent) => { if (intro && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); activateRef.current?.(); } };
      const click = () => { if (intro) activateRef.current?.(); };
      card.addEventListener("keydown", key);
      card.addEventListener("click", click);
      return () => { card.removeEventListener("keydown", key); card.removeEventListener("click", click); };
    }

    let raf = 0, visible = false;
    const loop = () => {
      raf = 0;
      if (!visible || document.hidden || stage.dataset.frozen) return;
      /* the hero badge rests while the entrance screen covers it */
      if (!intro && document.documentElement.dataset.loader === "on") return;
      step(); render();
      raf = requestAnimationFrame(loop);
    };
    const start = () => { if (!raf) raf = requestAnimationFrame(loop); };
    if (!intro) for (let i = 0; i < 120; i++) step();
    render();
    card.dataset.live = "true";

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start(); }, { rootMargin: "120px" });
    io.observe(stage);

    const toLocal = (e: PointerEvent) => { const r = stage.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    const aim = (e: PointerEvent) => {
      const r = card.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / r.width - .5) * 2, ny = ((e.clientY - r.top) / r.height - .5) * 2;
      tilt.tx = Math.max(-1, Math.min(1, nx)) * 16;
      tilt.ty = Math.max(-1, Math.min(1, -ny)) * 11;
    };
    const down = (e: PointerEvent) => {
      const p = toLocal(e), c = pts[pts.length - 1];
      drag = { id: e.pointerId, ox: p.x - c.x, oy: p.y - c.y, x: c.x, y: c.y, sx: e.clientX, sy: e.clientY, t: performance.now(), moved: false };
      card.setPointerCapture(e.pointerId);
      card.dataset.grab = "true";
      start();
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType === "mouse") aim(e);
      if (!drag || e.pointerId !== drag.id) return;
      if (Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) > 6) drag.moved = true;
      const p = toLocal(e);
      drag.x = p.x - drag.ox; drag.y = p.y - drag.oy;
    };
    const up = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      const wasClick = !drag.moved && performance.now() - drag.t < 450 && e.type === "pointerup";
      drag = null;
      delete card.dataset.grab;
      if (intro && wasClick) activateRef.current?.();
    };
    const leave = () => { tilt.tx = 0; tilt.ty = 0; };
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      e.preventDefault();
      if (intro) { activateRef.current?.(); return; }
      const c = pts[pts.length - 1];
      c.px = c.x - (Math.random() > .5 ? 14 : -14);
      start();
    };
    const onResize = () => { measure(); for (let i = 0; i < 120; i++) step(); render(); };

    card.addEventListener("pointerdown", down);
    card.addEventListener("pointermove", move);
    card.addEventListener("pointerup", up);
    card.addEventListener("pointercancel", up);
    card.addEventListener("pointerleave", leave);
    card.addEventListener("keydown", key);
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", start);
    window.addEventListener("studio:enter", start);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      card.removeEventListener("pointerdown", down);
      card.removeEventListener("pointermove", move);
      card.removeEventListener("pointerup", up);
      card.removeEventListener("pointercancel", up);
      card.removeEventListener("pointerleave", leave);
      card.removeEventListener("keydown", key);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", start);
      window.removeEventListener("studio:enter", start);
    };
  }, [placement]);

  const stageClass = placement === "hero" ? "badge-stage badge-hero" : placement === "intro" ? "badge-stage badge-intro" : placement === "lost" ? "badge-stage badge-lost" : "badge-stage";
  const stageAttrs = placement === "hero" ? { "data-intro": "3", "data-label": "Badge · ID" } : placement === "about" ? { "data-build": "", "data-label": "Badge · ID" } : {};
  const label = "ID badge: Junry Jumawan Gallego, full-stack developer, 6 years of coding and Shopify experience, Iligan City, Philippines.";
  const strapId = `strap-path-${placement}`;

  return (
    <div ref={stageRef} className={stageClass} {...stageAttrs}>
      <svg className="badge-strap" aria-hidden="true">
        <defs><path id={strapId} ref={strapTextRef} /></defs>
        <path ref={strapRef} className="strap-band" />
        <text className="strap-text" dy="3.5"><textPath href={`#${strapId}`}>{STRAP_TEXT}</textPath></text>
      </svg>
      <div ref={cardRef} className="badge-card" tabIndex={0}
        role={placement === "intro" ? "button" : "img"}
        aria-label={placement === "intro" ? `Enter the portfolio. ${label}` : `${label} Drag it to swing it.`}>
        <span className="badge-clip" aria-hidden="true"><i /></span>
        <div className="badge-top" aria-hidden="true"><b>JG<i>.</i></b><span>ID pass</span></div>
        <div className="badge-photo" aria-hidden="true">
          <Image src="/profile/junry-gallego-id.jpg" alt="" width={1000} height={703} sizes="400px" draggable={false} preload={placement === "intro"} fetchPriority={placement === "intro" ? "high" : "auto"} />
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
          <svg viewBox={`0 0 ${BARCODE_WIDTH} 10`} preserveAspectRatio="none" shapeRendering="crispEdges">{BARS.map(b => <rect key={b.x} x={b.x} width={b.w} height="10" />)}</svg>
          <small><span>0402</span><span>2026</span><span>AU US UK PH</span></small>
        </div>
        <span className="badge-holo" aria-hidden="true" />
        <span className="badge-sheen" aria-hidden="true" />
        {placement === "intro" && <span className="badge-scan" aria-hidden="true"><i /><b>Access granted</b></span>}
      </div>
      {placement !== "intro" && <p className="badge-hint" aria-hidden="true">drag me ↗</p>}
    </div>
  );
}
