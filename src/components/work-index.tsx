"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { ProjectVisual } from "./project-visual";

/* The rest of the work as a list. With a mouse, a preview of the project
   follows the pointer; on touch it is a plain, fast list. */
export function WorkIndex({ projects, total }: { projects: Project[]; total: number }) {
  const [on, setOn] = useState<string | null>(null);
  const float = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);

  const follow = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !float.current || !list.current) return;
    const r = list.current.getBoundingClientRect();
    const w = float.current.offsetWidth, h = float.current.offsetHeight;
    const x = Math.min(r.width - w - 90, Math.max(r.width * .3, e.clientX - r.left + 28));
    float.current.style.transform = `translate3d(${x}px, ${e.clientY - r.top - h / 2}px, 0)`;
  };

  return (
    <div className="windex" ref={list} onPointerMove={follow} onPointerLeave={() => setOn(null)}>
      <ul>
        {projects.map(p => (
          <li key={p.slug} data-on={on === p.slug}>
            <Link href={`/work/${p.slug}`} onPointerEnter={e => { if (e.pointerType === "mouse") setOn(p.slug); }}>
              <strong className="display">{p.name}</strong>
              <span className="wi-sub">{p.subtitle}</span>
              <span className="wi-cat">{p.category}</span>
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
      <Link href="/work" className="btn btn-ghost wi-all">See all {total} projects <ArrowUpRight size={16} /></Link>
      <div className="wi-float" ref={float} data-on={on !== null} aria-hidden="true">
        {projects.map(p => <div key={p.slug} data-on={on === p.slug}><ProjectVisual project={p} /></div>)}
      </div>
    </div>
  );
}
