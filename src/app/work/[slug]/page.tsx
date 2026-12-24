import type { Metadata } from "next";
import { ViewTransition, type CSSProperties } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { projects, profile } from "@/data/portfolio";
import { closeups, flows, lightOf } from "@/data/cases";
import { screens } from "@/data/screens";
import { CaseFlow } from "@/components/case-flow";
import { CaseScreens } from "@/components/case-screens";
import { Closeups } from "@/components/closeups";
import { DataFlow } from "@/components/data-flow";
import { ProjectCard } from "@/components/project-card";
import { ProjectCover } from "@/components/project-cover";
import { ProjectVisual } from "@/components/project-visual";
import { RecoveryStill } from "@/components/recovery-still";
import { RecoveryDemo } from "@/components/recovery-demo";
import { RevealObserver } from "@/components/reveal-observer";
import { SectionEditor } from "@/components/section-editor";
import { ToolBadge } from "@/components/tool-logo";

export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find(p => p.slug === slug);
  if (!p) return { title: "Project not found" };
  const image = { url: `/og/${slug}.jpg`, width: 1200, height: 630, alt: `${p.name}, a project by ${profile.name}` };
  return { title: p.name, description: p.summary, alternates: { canonical: `/work/${slug}` },
    openGraph: { title: `${p.name}: ${p.role}`, description: p.summary, url: `/work/${slug}`, images: [image] },
    twitter: { card: "summary_large_image", title: `${p.name}: ${p.role}`, description: p.summary, images: [image.url] } };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find(p => p.slug === slug);
  if (!project) notFound();
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const related = project.related.map(s => projects.find(p => p.slug === s)).filter(p => p !== undefined);
  const flow = flows[slug];
  const looks = closeups[slug];
  const isRevive = slug === "revive-recovery-australia";
  const message = `Hi Junry, I saw ${project.name} in your portfolio and I need something similar.`;

  return (
    <main id="main" className="cs" style={{ ["--light" as string]: lightOf(slug) } as CSSProperties}>
      <RevealObserver />
      <div className="container">
        <Link className="cs-back" href="/work"><ArrowLeft size={17} /> All work</Link>
        <header className="cs-head">
          <h1 className="display" data-build data-mode="text">{project.name}</h1>
          <div className="cs-intro">
            <div>
              <p className="cs-lead">{project.summary}</p>
              {project.links && <div className="cs-links">{project.links.map((l, i) => <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className={i ? "link-arrow" : "btn btn-light"}>{l.label} <ArrowUpRight size={16} /></a>)}</div>}
            </div>
            <dl className="cs-facts">
              <div data-build data-label="Row"><dt>My part</dt><dd>{project.role}</dd></div>
              <div data-build data-label="Row"><dt>Status</dt><dd>{project.status}</dd></div>
              <div data-build data-label="Row"><dt>When</dt><dd>{project.year}</dd></div>
            </dl>
          </div>
        </header>

        <ViewTransition name={`cover-${slug}`} share="morph" default="none"><div className="cs-cover">{screens[slug] ? <CaseScreens slug={slug} name={project.name} /> : project.visual === "recovery" ? <RecoveryStill slug={slug} /> : <ProjectVisual project={project} large />}</div></ViewTransition>
        <p className="cs-note">{project.note}</p>

        <section className="cs-row" data-reveal><h2 className="display" data-build data-mode="text">What it <em className="serif">needed.</em></h2><p>{project.challenge}</p></section>
        <section className="cs-row" data-reveal><h2 className="display" data-build data-mode="text">How I <em className="serif">did it.</em></h2><p>{project.approach}</p></section>

        {isRevive && <section className="cs-block" data-reveal><h2 className="display">Try <em className="serif">an import.</em></h2><RecoveryDemo /><div className="cs-gap"><DataFlow /></div></section>}
        {flow && <section className="cs-block" data-reveal><h2 className="display">{flow.title}</h2><CaseFlow steps={flow.steps} /></section>}

        <section className="cs-block" data-reveal>
          <h2 className="display">What I <em className="serif">worked on.</em></h2>
          <ul className="cs-did">{project.capabilities.map(c => <li key={c.title} data-build data-label="Row"><h3>{c.title}</h3><p>{c.text}</p></li>)}</ul>
        </section>

        {looks && <section className="cs-block"><h2 className="display" data-reveal>A closer <em className="serif">look.</em></h2><Closeups slug={slug} name={project.name} items={looks} /></section>}
        {slug === "dodo-chocolates" && <section className="cs-block" data-reveal><h2 className="display">How a section <em className="serif">works.</em></h2><p className="cs-sub">Sections like these have settings the store team can change themselves. This one is a sample, not from the store.</p><SectionEditor /></section>}

        <section className="cs-row cs-tools" data-reveal><h2 className="display">Built <em className="serif">with.</em></h2><div>{project.stack.map(t => <ToolBadge key={t} name={t} />)}</div></section>

        <section className="cs-cta" data-reveal data-build data-label="Card · Contact">
          <h2 className="display">Need something <em className="serif">similar?</em></h2>
          <div><a className="btn btn-light" href={`${profile.whatsapp}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer"><MessageCircle size={17} /> WhatsApp</a><a className="btn btn-line" href={`mailto:${profile.email}?subject=${encodeURIComponent(`A project like ${project.name}`)}&body=${encodeURIComponent(message)}`}><Mail size={17} /> Email</a></div>
        </section>

        <section className="cs-block"><h2 className="display" data-reveal>Related <em className="serif">work.</em></h2><div className="pc-grid" data-pair>{related.map(p => <ProjectCard key={p.slug} project={p} />)}</div></section>
      </div>
      <Link href={`/work/${next.slug}`} className="cs-next" style={{ ["--light" as string]: lightOf(next.slug) } as CSSProperties}>
        <div className="container"><div><span>Next project</span><strong className="display">{next.name}</strong><ArrowUpRight size={44} strokeWidth={1.4} aria-hidden="true" /></div><div className="cs-peek" aria-hidden="true"><ProjectCover project={next} /></div></div>
      </Link>
    </main>
  );
}
