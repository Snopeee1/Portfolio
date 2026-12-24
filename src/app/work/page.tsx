import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { categories, projects, type Category } from "@/data/portfolio";
import { WorkLibrary } from "@/components/work-library";
import { RevealObserver } from "@/components/reveal-observer";

export const metadata: Metadata = { title: "All Work", description: "Junry Jumawan Gallego’s full-stack systems, Shopify stores, API integrations and mobile apps, with what he did on each one.", alternates: { canonical: "/work" } };

export default async function WorkPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams;
  const initialCategory = categories.includes(category as Category) ? category as Category : "All work";
  const now = projects.filter(p => /ongoing|in development|platform development/i.test(p.status)).length;
  return (
    <main className="wk" id="main">
      <RevealObserver />
      <div className="container">
        <header className="wk-head">
          <h1 className="display" data-build data-mode="text">All my <em className="serif">work.</em></h1>
          <p data-build data-mode="text">{projects.length} projects you can look through, and I&apos;m still working on {now} of them. Each page says what I did and where the project stands now.</p>
        </header>
        <WorkLibrary key={initialCategory} initialCategory={initialCategory} />
        <section className="wk-end">
          <h2 className="display">Need something <em className="serif">like these?</em></h2>
          <Link href="/#contact" className="btn btn-light">Tell me about it <ArrowUpRight size={16} /></Link>
        </section>
      </div>
    </main>
  );
}
