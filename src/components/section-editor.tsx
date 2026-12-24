"use client";

import { useId, useState } from "react";

/* The Shopify theme editor in small: change a setting, the section changes,
   and the Liquid tab shows the schema those settings come from. */
const LOOKS = [
  { name: "Cream", bg: "#f3ead9", ink: "#2a2118", accent: "#a8492a", on: "#ffffff" },
  { name: "Forest", bg: "#1f3a2d", ink: "#f2efe2", accent: "#e8c463", on: "#1d2418" },
  { name: "Sky", bg: "#cfe0ee", ink: "#14263a", accent: "#14263a", on: "#ffffff" },
];

export function SectionEditor() {
  const id = useId();
  const [heading, setHeading] = useState("Made by hand, one at a time.");
  const [look, setLook] = useState(0);
  const [side, setSide] = useState<"left" | "right">("right");
  const [price, setPrice] = useState(true);
  const [tab, setTab] = useState<"section" | "liquid">("section");
  const c = LOOKS[look];

  const schema = JSON.stringify({
    name: "Featured product",
    settings: [
      { type: "text", id: "heading", label: "Heading", default: heading || "Heading" },
      { type: "select", id: "look", label: "Colours", options: LOOKS.map(l => ({ value: l.name.toLowerCase(), label: l.name })), default: c.name.toLowerCase() },
      { type: "radio", id: "image_side", label: "Image side", options: [{ value: "left", label: "Left" }, { value: "right", label: "Right" }], default: side },
      { type: "checkbox", id: "show_price", label: "Show price", default: price },
    ],
  }, null, 2);

  return (
    <div className="se" role="group" aria-label="Shopify section editor demo">
      <div className="se-panel">
        <p>Try it. Change a setting, like in the Shopify theme editor.</p>
        <label htmlFor={`${id}h`}>Heading</label>
        <input id={`${id}h`} value={heading} maxLength={48} onChange={e => setHeading(e.target.value)} />
        <fieldset><legend>Colours</legend><div>{LOOKS.map((l, i) => <button key={l.name} type="button" aria-pressed={look === i} onClick={() => setLook(i)}><i style={{ background: `linear-gradient(135deg, ${l.bg} 50%, ${l.accent} 50%)` }} />{l.name}</button>)}</div></fieldset>
        <fieldset><legend>Image side</legend><div>{(["left", "right"] as const).map(s => <button key={s} type="button" aria-pressed={side === s} onClick={() => setSide(s)}>{s === "left" ? "Left" : "Right"}</button>)}</div></fieldset>
        <label className="se-check"><input type="checkbox" checked={price} onChange={e => setPrice(e.target.checked)} /> Show price</label>
      </div>
      <div className="se-out">
        <div className="se-tabs"><button type="button" aria-pressed={tab === "section"} onClick={() => setTab("section")}>Section</button><button type="button" aria-pressed={tab === "liquid"} onClick={() => setTab("liquid")}>Liquid</button></div>
        {tab === "section" ? (
          <div className="se-section" data-side={side} style={{ background: c.bg, color: c.ink }}>
            <div className="se-copy">
              <strong>{heading || "Heading"}</strong>
              <p>Stoneware mug, 350 ml.</p>
              {price && <b>₱650</b>}
              <span style={{ background: c.accent, color: c.on }}>Add to cart</span>
            </div>
            <svg viewBox="0 0 240 240" role="img" aria-label="Sample mug">
              <ellipse cx="112" cy="206" rx="86" ry="12" fill={c.ink} opacity=".16" />
              <path d="M172 92h18a34 34 0 0 1 0 68h-20" fill="none" stroke={c.accent} strokeWidth="17" strokeLinecap="round" />
              <path d="M44 62h136v96a46 46 0 0 1-46 46H90a46 46 0 0 1-46-46Z" fill={c.accent} />
              <path d="M44 118c26 16 48-14 74 0s40 12 62-2v42a46 46 0 0 1-46 46H90a46 46 0 0 1-46-46Z" fill={c.ink} opacity=".28" />
              <ellipse cx="112" cy="62" rx="68" ry="15" fill={c.ink} opacity=".85" />
              <ellipse cx="112" cy="64" rx="57" ry="10" fill="#5b3420" />
            </svg>
          </div>
        ) : <pre className="se-code" tabIndex={0} aria-label="Liquid schema"><code>{`{% schema %}\n${schema}\n{% endschema %}`}</code></pre>}
      </div>
    </div>
  );
}
