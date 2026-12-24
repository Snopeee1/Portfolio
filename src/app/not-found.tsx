import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { IdBadge } from "@/components/id-badge";

export const metadata: Metadata = { title: "Page not found" };

/* 404 with the ID pass as the zero. */
export default function NotFound() {
  return (
    <main id="main" className="nf">
      <div className="nf-num"><span className="display" aria-hidden="true">4</span><IdBadge placement="lost" /><span className="display" aria-hidden="true">4</span></div>
      <h1>This page isn&apos;t here.</h1>
      <p>The link may be old or mistyped. My work and contact details are one click away.</p>
      <div><Link className="btn btn-light" href="/work">See my work <ArrowUpRight size={16} /></Link><Link className="btn btn-ghost" href="/">Home page</Link></div>
    </main>
  );
}
