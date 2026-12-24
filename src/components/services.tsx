"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import { expertise } from "@/data/portfolio";
import Image from "next/image";
import { SectionEditor } from "./section-editor";

const links: Record<string, { slug: string; label: string }> = {
  "01": { slug: "icybreeze", label: "See IcyBreeze" },
  "02": { slug: "revive-recovery-australia", label: "See Revive Recovery" },
  "03": { slug: "cencal-motorsport", label: "See CenCal Motorsport" },
  "04": { slug: "petmate", label: "See PetMate" },
};

function ServiceVisual({ kind }: { kind: number }) {
  if (kind === 0) return <div className="sv sv-code" aria-hidden="true"><i /><i /><i /><code><b>export</b> async function <em>importMembers</em>()</code><code>  const rows = <em>parse</em>(csv)</code><code>  <b>await</b> db.members.<em>upsert</em>(rows)</code></div>;
  if (kind === 1) return <div className="sv sv-table" aria-hidden="true">{["Day 88 · Follow up", "Day 75 · Follow up", "Revived", "Frozen"].map((r, i) => <span key={r} data-i={i}><i />{r}</span>)}</div>;
  if (kind === 2) return <SectionEditor />;
  return <div className="sv sv-phones">{["home", "appointments"].map(s => <Image key={s} src={`/projects/petmate-${s}.svg`} alt={`PetMate ${s} screen`} width={390} height={844} unoptimized />)}</div>;
}

/* Four services as large rows; one is open at a time. */
export function Services() {
  const [open, setOpen] = useState(2);
  return (
    <div className="svc">
      {expertise.map((s, i) => {
        const link = links[s.number];
        const isOpen = open === i;
        return (
          <article key={s.title} className="svc-row" data-open={isOpen} data-wide={i === 2 || undefined}>
            <h3><button type="button" aria-expanded={isOpen} aria-controls={`svc-${s.number}`} onClick={() => setOpen(isOpen ? -1 : i)}><span className="display">{s.title}</span><Plus size={26} strokeWidth={1.6} aria-hidden="true" /></button></h3>
            <div className="svc-body" id={`svc-${s.number}`} inert={!isOpen}>
              <div>
                <div className="svc-copy">
                  <p>{s.text}</p>
                  <ul>{s.items.map(t => <li key={t}>{t}</li>)}</ul>
                  {link && <Link href={`/work/${link.slug}`} className="link-arrow">{link.label} <ArrowUpRight size={15} /></Link>}
                </div>
                <ServiceVisual kind={i} />
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
