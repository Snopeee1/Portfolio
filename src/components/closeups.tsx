import Image from "next/image";
import type { Closeup } from "@/data/cases";
import { screens } from "@/data/screens";

/* Cut-outs from the real homepage capture, at close to full size. */
export function Closeups({ slug, name, items }: { slug: string; name: string; items: Closeup[] }) {
  return (
    <div className="cl">
      {items.map(c => (
        <figure key={c.y} data-reveal>
          <div style={{ aspectRatio: `1240 / ${c.h}` }}>
            <Image src={`/screens/${slug}.webp`} alt={`${name}: ${c.text}`} width={1240} height={screens[slug].d} sizes="(max-width: 900px) 100vw, 1080px" style={{ marginTop: `-${(c.y / 1240) * 100}%` }} />
          </div>
          <figcaption>{c.text}</figcaption>
        </figure>
      ))}
    </div>
  );
}
