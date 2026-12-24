"use client";

import Link from "next/link";
import { startTransition, useState } from "react";
import { ArrowUpRight, LayoutGrid, List, Search, X } from "lucide-react";
import { categories, projects, type Category } from "@/data/portfolio";
import { ProjectCard } from "./project-card";

/* Every fifth cover is wide, and a lone last cover fills its row, so the grid
   never ends with a hole whatever the filter shows. */
const isWide = (i: number, n: number) => {
  if (i % 5 === 0) return true;
  const inGroup = (i % 5) - 1;
  return i === n - 1 && inGroup % 2 === 0;
};

export function WorkLibrary({ initialCategory = "All work" }: { initialCategory?: Category }) {
  const [category, setCategory] = useState<Category>(initialCategory);
  const [query, setQuery] = useState("");
  const [view, setView] = useState<"covers" | "list">("covers");
  const q = query.trim().toLowerCase();
  const visible = projects.filter(p => (category === "All work" || p.category === category) && [p.name, p.summary, p.role, ...p.stack].join(" ").toLowerCase().includes(q));

  const choose = (c: Category) => {
    startTransition(() => setCategory(c));
    window.history.replaceState(null, "", c === "All work" ? "/work" : `/work?category=${encodeURIComponent(c)}`);
  };
  const reset = () => { choose("All work"); setQuery(""); };

  return <>
    <div className="wk-bar">
      <div className="wk-filters" role="group" aria-label="Filter by type of work">
        {categories.map(c => <button key={c} type="button" aria-pressed={category === c} onClick={() => choose(c)}>{c} <span>{c === "All work" ? projects.length : projects.filter(p => p.category === c).length}</span></button>)}
      </div>
      <label className="wk-search"><Search size={17} aria-hidden="true" /><input type="search" aria-label="Search projects or tools" placeholder="Search a project or tool" value={query} onChange={e => setQuery(e.target.value)} />{query && <button type="button" aria-label="Clear search" onClick={() => setQuery("")}><X size={16} /></button>}</label>
      <div className="wk-view" role="group" aria-label="View">
        <button type="button" aria-pressed={view === "covers"} aria-label="Show covers" onClick={() => startTransition(() => setView("covers"))}><LayoutGrid size={18} /></button>
        <button type="button" aria-pressed={view === "list"} aria-label="Show a list" onClick={() => startTransition(() => setView("list"))}><List size={18} /></button>
      </div>
    </div>
    <p className="sr-only" role="status">{visible.length} {visible.length === 1 ? "project" : "projects"} shown</p>
    {!visible.length ? <div className="wk-empty"><h2 className="display">Nothing <em className="serif">found.</em></h2><p>No project matches “{query}”. Try a tool like Shopify, React or Laravel.</p><button type="button" className="btn btn-light" onClick={reset}>Show all projects</button></div>
      : view === "covers" ? <div className="pc-grid">{visible.map((p, i) => <ProjectCard key={p.slug} project={p} morph wide={isWide(i, visible.length)} headingLevel={2} />)}</div>
      : <ul className="wk-list">{visible.map(p => <li key={p.slug}><Link href={`/work/${p.slug}`}><strong className="display">{p.name}</strong><span>{p.role}</span><span>{p.status}</span><ArrowUpRight size={18} aria-hidden="true" /></Link></li>)}</ul>}
  </>;
}
