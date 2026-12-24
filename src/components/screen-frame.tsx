import Image from "next/image";
import { screens } from "@/data/screens";

/* A browser window and a phone holding a real homepage capture. The image is
   taller than its window; whoever owns the frame moves it with [data-pan]. */
export function BrowserFrame({ slug, name, sizes }: { slug: string; name: string; sizes: string }) {
  const s = screens[slug];
  return (
    <div className="bf">
      <div className="bf-bar" aria-hidden="true"><i /><i /><i /><span>{s.url}</span></div>
      <div className="bf-view" data-pan-view><Image data-pan src={`/screens/${slug}.webp`} alt={`${name} homepage on desktop`} width={1240} height={s.d} sizes={sizes} /></div>
    </div>
  );
}

export function PhoneFrame({ slug, name, src, height }: { slug: string; name: string; src?: string; height?: number }) {
  const s = screens[slug];
  return (
    <div className="pf">
      <div className="pf-view" data-pan-view><Image data-pan src={src ?? `/screens/${slug}-phone.webp`} alt={`${name} on a phone`} width={440} height={height ?? s.m} sizes="240px" unoptimized={src?.endsWith(".svg")} /></div>
    </div>
  );
}
