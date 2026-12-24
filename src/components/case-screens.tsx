"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { screens } from "@/data/screens";
import { BrowserFrame, PhoneFrame } from "./screen-frame";

/* Case-study cover: the real site in a browser and a phone, moving a little
   further down the page as the visitor scrolls. */
export function CaseScreens({ slug, name }: { slug: string; name: string }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const pans = Array.from(el.querySelectorAll<HTMLElement>("[data-pan]"));
    let raf = 0;
    const run = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const t = Math.min(1, Math.max(0, (window.innerHeight * .45 - r.top) / r.height));
      pans.forEach(p => {
        const range = Math.max(0, Math.min(p.offsetHeight - p.parentElement!.clientHeight, 1100));
        p.style.transform = `translate3d(0, ${(-range * t).toFixed(1)}px, 0)`;
      });
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(run); };
    queue();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", queue); window.removeEventListener("resize", queue); };
  }, []);
  return (
    <div ref={root} className="case-screens" style={{ ["--light" as string]: screens[slug].light } as CSSProperties}>
      <BrowserFrame slug={slug} name={name} sizes="(max-width: 1000px) 100vw, 980px" />
      <PhoneFrame slug={slug} name={name} />
    </div>
  );
}
