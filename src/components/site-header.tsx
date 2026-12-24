"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { LocalTime } from "./local-time";
import { MotionToggle } from "./motion-toggle";

const links = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/#expertise" },
  { label: "About", href: "/#about" },
  { label: "Tools", href: "/#tools" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const toggle = useRef<HTMLButtonElement>(null);

  /* on the home page, underline the part of the page being read */
  const [spot, setSpot] = useState("");
  useEffect(() => {
    if (pathname !== "/") return;
    const map: Record<string, string> = { work: "Work", systems: "Work", expertise: "Services", about: "About", tools: "Tools" };
    const seen = new Set<string>();
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) seen.add(e.target.id); else seen.delete(e.target.id); });
      setSpot(map[[...seen].at(-1) ?? ""] ?? "");
    }, { rootMargin: "-45% 0px -54% 0px" });
    Object.keys(map).forEach(id => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); toggle.current?.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="wordmark" data-intro="0.2" data-label="Logo" href="/" aria-label="Junry Jumawan Gallego home" onClick={() => setOpen(false)}>junry<span className="brand-dot">.</span></Link>
        <div className="header-time"><LocalTime prefix="Iligan City, PH · " /><MotionToggle /></div>
        <nav className="desktop-nav" data-intro="0.4" data-label="Nav" aria-label="Main navigation">
          {links.map(link => <Link key={link.label} href={link.href === "/work" && pathname === "/" ? "/#work" : link.href} aria-current={link.href === "/work" && pathname.startsWith("/work") ? "page" : pathname === "/" && spot === link.label ? "true" : undefined}>{link.label}</Link>)}
        </nav>
        <Link className="button button-small header-cta" data-intro="0.6" data-label="Button" href="/#contact">Contact <ArrowUpRight size={16} /></Link>
        <button ref={toggle} className="menu-toggle" data-intro="0.7" data-label="Icon" aria-label={open ? "Close navigation" : "Open navigation"} aria-controls="mobile-nav" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
      {open && <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile navigation">
        {links.map(link => <Link key={link.label} href={link.href === "/work" && pathname === "/" ? "/#work" : link.href} onClick={() => setOpen(false)}>{link.label}<ArrowUpRight size={18} /></Link>)}
        <Link href="/#contact" onClick={() => setOpen(false)}>Contact <ArrowUpRight size={18} /></Link>
        <MotionToggle />
      </nav>}
    </header>
  );
}
