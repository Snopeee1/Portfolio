"use client";

import Link from "next/link";
import { ViewTransition, useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { screens } from "@/data/screens";
import { BrowserFrame, PhoneFrame } from "./screen-frame";
import { ToolBadge, hasToolLogo } from "./tool-logo";

const PIN = "(min-width: 1000px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)";
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t: number) => 1 - Math.pow(1 - t, 3);

/* The work showcase. On large screens the section pins and scrolling plays one
   project at a time: the real site scrolls inside its frame, then the next
   frame rises over it and the room light changes to that brand's colour.
   On phones (and with reduced motion) it is a normal stack of projects. */
export function WorkReel({ projects }: { projects: Project[] }) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const n = projects.length;

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const mq = window.matchMedia(PIN);
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const scenes = Array.from(el.querySelectorAll<HTMLElement>(".reel-scene"));
    const lights = Array.from(el.querySelectorAll<HTMLElement>(".reel-lights i"));
    const bars = Array.from(el.querySelectorAll<HTMLElement>(".reel-rail b"));
    const parts = scenes.map(s => ({
      copy: s.querySelector<HTMLElement>(".reel-copy")!,
      shot: s.querySelector<HTMLElement>(".reel-shot")!,
      pans: Array.from(s.querySelectorAll<HTMLElement>("[data-pan]")),
    }));
    let raf = 0, pos = -1, last = -1;

    const pan = (img: HTMLElement, t: number, limit: number) => {
      const view = img.parentElement!;
      const range = Math.max(0, Math.min(img.offsetHeight - view.clientHeight, limit));
      img.style.transform = `translate3d(0, ${(-range * t).toFixed(1)}px, 0)`;
    };

    const pinned = () => {
      const r = el.getBoundingClientRect();
      const step = (r.height - window.innerHeight) / n;
      const target = clamp(-r.top / (step * n)) * n;
      pos = pos < 0 || Math.abs(target - pos) > 1.5 ? target : pos + (target - pos) * .16;
      if (Math.abs(target - pos) < .0008) pos = target;
      const now = Math.min(n - 1, Math.floor(pos + .1));
      scenes.forEach((s, i) => {
        const t = pos - i;
        const enter = i === 0 ? 1 : ease(clamp((t + .24) / .24));
        const leave = i === n - 1 ? 0 : clamp((t - .76) / .24);
        const on = enter > 0 && leave < 1;
        s.style.visibility = on ? "visible" : "hidden";
        s.style.pointerEvents = i === now ? "auto" : "none";
        if (!on) return;
        const { copy, shot, pans } = parts[i];
        shot.style.transform = `translate3d(0, ${((1 - enter) * 105).toFixed(2)}vh, 0) scale(${(1 - leave * .08).toFixed(4)})`;
        shot.style.opacity = String(1 - leave * .75);
        const show = Math.min(i === 0 ? 1 : clamp((t + .1) / .12), i === n - 1 ? 1 : clamp((.88 - t) / .1));
        copy.style.opacity = String(show);
        copy.style.transform = `translate3d(0, ${((1 - show) * (t < .4 ? 26 : -26)).toFixed(1)}px, 0)`;
        pans.forEach(p => pan(p, clamp((t + .04) / .8), step * .95));
      });
      lights.forEach((l, i) => { l.style.opacity = String(clamp(1.2 - Math.abs(pos - .5 - i) * 1.35)); });
      bars.forEach((b, i) => { b.style.transform = `scaleX(${clamp(pos - i).toFixed(3)})`; });
      if (now !== last) { last = now; setActive(now); }
      return pos !== target;
    };

    const stacked = () => {
      const h = window.innerHeight;
      scenes.forEach((s, i) => {
        const r = s.getBoundingClientRect();
        if (r.bottom < -100 || r.top > h + 100) return;
        const t = calm.matches ? 0 : clamp((h * .75 - r.top) / (h * .55 + r.height));
        parts[i].pans.forEach(p => pan(p, t, 620));
      });
    };

    const tick = () => {
      raf = 0;
      if (!mq.matches) return stacked();
      if (pinned()) raf = requestAnimationFrame(tick);
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const reset = () => {
      pos = -1; last = -1;
      scenes.forEach((s, i) => { s.style.visibility = ""; s.style.pointerEvents = ""; parts[i].copy.removeAttribute("style"); parts[i].shot.removeAttribute("style"); });
      queue();
    };
    reset();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", reset);
    mq.addEventListener("change", reset);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", reset);
      mq.removeEventListener("change", reset);
    };
  }, [n]);

  const jump = (i: number) => {
    const el = root.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + ((el.offsetHeight - window.innerHeight) / n) * (i + .06), behavior: "smooth" });
  };

  return (
    <div ref={root} className="reel" style={{ ["--n" as string]: n } as CSSProperties}>
      <div className="reel-stage">
        <div className="reel-lights" aria-hidden="true">{projects.map(p => <i key={p.slug} style={{ ["--light" as string]: screens[p.slug]?.light ?? "#2f8f7d" } as CSSProperties} />)}</div>
        {projects.map((p, i) => (
          <article key={p.slug} className="reel-scene" data-slug={p.slug} style={{ ["--scene" as string]: screens[p.slug]?.light ?? "#2f8f7d" } as CSSProperties}>
            <div className="container reel-in">
              <div className="reel-copy">
                <p className="reel-status"><i style={{ background: screens[p.slug]?.light ?? "#2f8f7d" }} />{p.status}</p>
                <h3 className="display">{p.name}</h3>
                <p className="reel-role">{p.role} <span>{p.year}</span></p>
                <p className="reel-text">{p.summary}</p>
                <div className="reel-tags">{p.stack.filter(hasToolLogo).slice(0, 4).map(t => <ToolBadge key={t} name={t} />)}</div>
                <div className="reel-links">
                  <Link href={`/work/${p.slug}`} className="btn btn-light">Read about it <ArrowUpRight size={16} /></Link>
                  {p.links?.[0] && <a href={p.links[0].href} target="_blank" rel="noopener noreferrer" className="link-arrow">{p.visual === "petmate" ? "See it in Figma" : "Visit the site"} <ArrowUpRight size={15} /></a>}
                </div>
              </div>
              <ViewTransition name={active === i ? `cover-${p.slug}` : undefined} share="morph" default="none"><div className="reel-shot" data-kind={screens[p.slug] ? "site" : "app"}>
                {screens[p.slug] ? <>
                  <BrowserFrame slug={p.slug} name={p.name} sizes="(max-width: 999px) 100vw, 860px" />
                  <PhoneFrame slug={p.slug} name={p.name} />
                </> : <>
                  <PhoneFrame slug={p.slug} name={`${p.name} home screen`} src="/projects/petmate-home.svg" height={952} />
                  <PhoneFrame slug={p.slug} name={`${p.name} booking screen`} src="/projects/petmate-appointments.svg" height={952} />
                </>}
              </div></ViewTransition>
            </div>
          </article>
        ))}
        <nav className="container reel-rail" aria-label="Jump to a project">
          {projects.map((p, i) => <button key={p.slug} type="button" aria-current={active === i ? "true" : undefined} onClick={() => jump(i)}><i><b /></i><span>{p.name}</span></button>)}
        </nav>
      </div>
    </div>
  );
}
