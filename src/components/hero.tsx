import Link from "next/link";
import { ArrowDown, ArrowUpRight, Sparkle } from "lucide-react";
import { IdBadge } from "./id-badge";
import { CountUp } from "./count-up";

const stats = [
  { value: 50, suffix: "+", label: "Projects delivered & contributed to" },
  { value: 20, suffix: "+", label: "Shopify stores & storefronts" },
  { value: 39, suffix: "", label: "Anytime Fitness clubs supported" },
];

/* The opening frame. Each [data-intro] element is built live by the cursors in
   StudioDirector (block drawn, text typed, photo filled, panels painted), in
   the order of its data-intro number. The rulers and guides fade once done. */
export function Hero() {
  return (
    <section className="opening" aria-labelledby="op-title">
      <div className="op-bg" aria-hidden="true"><i className="glow glow-a" /><i className="glow glow-b" /><i className="grain" /></div>

      <div className="container op-grid">
        <div className="op-copy">
          <div className="op-panel" data-intro="8" data-mode="paint" aria-hidden="true" />
          <p className="op-hello serif" data-intro="1" data-mode="text">Hello, I&apos;m</p>
          <h1 id="op-title" tabIndex={-1} className="op-name display" data-intro="2" data-label="Heading · H1">
            <span className="hn-line"><span>Junry</span></span>
            <span className="hn-line"><span>Jumawan</span></span>
            <span className="hn-line"><span>Gallego<b>.</b></span></span>
          </h1>
          <p className="op-role" data-intro="4" data-mode="text">Full-stack software developer <span>&amp;</span> Shopify / business systems developer</p>
          <p className="op-lede" data-intro="5" data-mode="text">I build admin systems, data imports, APIs, mobile apps and Shopify stores. Most of my time right now goes into Revive Recovery, a member recovery system for Anytime Fitness gym groups in Australia and the UK.</p>
          <div className="op-ctas" data-intro="6" data-label="Buttons">
            <Link href="/#work" className="btn btn-glow" data-intro="6.5" data-label="Button">See my work <ArrowDown size={16} /></Link>
            <Link href="#contact" className="btn btn-ghost" data-intro="6.5" data-label="Button">Let&apos;s talk <ArrowUpRight size={16} /></Link>
          </div>
        </div>

        <IdBadge placement="hero" />

        <aside className="op-side" data-intro="7" data-label="Stack · auto">
          <div className="op-panel" data-intro="9" data-mode="paint" aria-hidden="true" />
          <p className="side-intro" data-intro="7.2" data-mode="text"><Sparkle size={14} /> The numbers<br />so far.</p>
          <ul>
            {stats.map(s => <li key={s.label} data-intro="7.5" data-label="Stat"><strong className="display"><CountUp value={s.value} suffix={s.suffix} /></strong><span>{s.label}</span></li>)}
            <li data-intro="7.5" data-label="Stat"><strong className="display">AU<em>·</em>US<em>·</em>UK</strong><span>Countries I build systems for</span></li>
          </ul>
        </aside>
      </div>

      {/* Design-tool intro layer */}
      <div className="studio" aria-hidden="true">
        <div className="ruler ruler-x" />
        <div className="ruler ruler-y" />
        <i className="guide guide-v" />
        <i className="guide guide-h" />
        <span className="frame-label">Desktop · 1440</span>
        <span className="cross c1">+</span><span className="cross c2">+</span><span className="cross c3">+</span><span className="cross c4">+</span>
      </div>
    </section>
  );
}
