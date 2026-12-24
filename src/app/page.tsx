import Image from "next/image";
import Link from "next/link";
import { Activity, ArrowUpRight, CheckCircle2, Database, FileCheck2, FileText, LayoutDashboard, Mail, MapPin, MessageCircle, Phone, Plus, ShieldCheck, Upload, Users } from "lucide-react";
import { Hero } from "@/components/hero";
import { ProjectMarquee } from "@/components/project-marquee";
import { ToolLogo } from "@/components/tool-logo";
import { SocialLinks } from "@/components/social-links";
import { ContactForm } from "@/components/contact-form";
import { RevealObserver } from "@/components/reveal-observer";
import { EntranceLoader } from "@/components/entrance-loader";
import { WorkReel } from "@/components/work-reel";
import { WorkIndex } from "@/components/work-index";
import { Services } from "@/components/services";
import { LocalTime } from "@/components/local-time";
import { DataFlow } from "@/components/data-flow";
import { CountUp } from "@/components/count-up";
import { faqs, profile, projects } from "@/data/portfolio";
import { allTools, toolGroups } from "@/data/tools";

/* the six shown full-screen, in order; Revive Recovery has its own section */
const featured = ["cencal-motorsport", "dodo-chocolates", "iligan-cheesecake-house", "salted-seas", "nipnu", "petmate"];
const reel = featured.map(slug => projects.find(p => p.slug === slug)).filter(p => p !== undefined);
const rest = projects.filter(p => !featured.includes(p.slug) && p.slug !== "revive-recovery-australia");
const ticker = ["Full-stack systems", "Admin dashboards", "Data imports", "Shopify & Liquid", "React Native", "APIs & integrations", "AWS deployment", "UI / UX"];

const process = [
  { title: "Understand it", text: "What you have now, who uses it, your budget and your deadline. We agree on what's included and what isn't." },
  { title: "Plan it", text: "Screens, data, integrations and who can access what, decided before I start coding." },
  { title: "Build it", text: "I send working versions in stages so you can check them, then test, deploy and hand it over." },
];

const journey = [
  { when: "Now", title: "Software Developer & Administrator", where: "Revive Recovery for Anytime Fitness · SEB Group & JYM Group · AU / UK" },
  { when: "2023 →", title: "Shopify developer", where: "Freelance and team projects: themes, store setup, integrations" },
  { when: "Before", title: "Junior developer", where: "My first developer job after teaching myself" },
  { when: "2020", title: "Learning to code", where: "During the pandemic, from YouTube tutorials and a lot of practice" },
];

export default function Home() {
  const half = Math.ceil(allTools.length / 2);

  return <main id="main" className="home">
    <EntranceLoader />
    <RevealObserver />
    <Hero />

    <div className="ticker" aria-label="What I work on">
      <div className="ticker-track">{[...ticker, ...ticker, ...ticker].map((t, i) => <span key={i}>{t}<i>✦</i></span>)}</div>
    </div>

    <ProjectMarquee />

    {/* 01 Work */}
    <section id="work" className="work">
      <div className="container sec-head work-head" data-reveal>
        <div><p className="tag"><span>01</span> Selected work</p><h2 className="display" data-build data-mode="text">Projects I&apos;ve <em className="serif">worked on.</em></h2></div>
        <p className="sec-note">Real websites and apps, captured in December 2026. Each one says what I did and where it stands now.</p>
      </div>
      <WorkReel projects={reel} />
      <div className="container windex-wrap" data-reveal>
        <h3 className="display windex-title">More <em className="serif">projects.</em></h3>
        <WorkIndex projects={rest} total={projects.length} />
      </div>
    </section>

    {/* Spotlight */}
    <section id="systems" className="spotlight">
      <div className="container spot-grid">
        <div className="spot-copy" data-reveal>
          <p className="tag"><span>02</span> Main project</p>
          <h2 className="display spot-title" data-build data-mode="text">Revive<br />Recovery<b>.</b></h2>
          <p className="spot-lede">A member recovery system for Anytime Fitness gym groups. It imports member and billing data from ClubWise and DebitSuccess, tracks arrears and follow-ups, and gives staff their reports in one admin workspace.</p>
          <ul className="spot-features">
            <li><Upload size={17} /><div><strong>Validated imports</strong><span>ClubWise and DebitSuccess, row by row</span></div></li>
            <li><Users size={17} /><div><strong>Recovery cases</strong><span>Arrears windows, statuses and follow-ups</span></div></li>
            <li><ShieldCheck size={17} /><div><strong>Club-scoped access</strong><span>Roles, audit trail and status history</span></div></li>
            <li><FileCheck2 size={17} /><div><strong>Reporting</strong><span>Per club, per group, per cycle</span></div></li>
          </ul>
          <Link href="/work/revive-recovery-australia" className="btn btn-glow">Read the case study <ArrowUpRight size={16} /></Link>
        </div>
        <div className="spot-mock" data-reveal data-build data-label="Frame · Dashboard" style={{ ["--d" as string]: 1 }} aria-hidden="true">
          <div className="mock-chrome"><i /><i /><i /><span>revive · admin workspace</span><b>Demo data</b></div>
          <div className="mock-body">
            <aside><strong><Activity size={15} /> revive</strong><span className="on"><LayoutDashboard size={13} /> Overview</span><span><Users size={13} /> Members</span><span><Activity size={13} /> Recovery</span><span><FileCheck2 size={13} /> Reports</span><span><Upload size={13} /> Imports</span></aside>
            <div className="mk-main">
              <div className="m-stat"><span>Rows validated</span><strong><CountUp value={12480} /></strong></div>
              <div className="m-stat"><span>Open cases</span><strong><CountUp value={342} /></strong></div>
              <div className="m-stat accent"><span>Follow-ups done</span><strong><CountUp value={96} suffix="%" /></strong></div>
              <div className="m-chart"><span>Recovery activity · 12 weeks</span><div>{[34, 48, 41, 60, 55, 72, 66, 84, 77, 92, 88, 100].map((v, i) => <i key={i} style={{ ["--h" as string]: v / 100, ["--i" as string]: i }} />)}</div></div>
              <div className="m-log"><span><Database size={12} /> import.log</span><code><b>✓</b> match members → accounts</code><code><b>✓</b> dedupe 214 records</code><code className="warn"><b>!</b> flag 18 mismatched</code><code><b>✓</b> commit → postgres</code></div>
            </div>
          </div>
          <div className="mock-toast"><CheckCircle2 size={15} /> Import committed · audit logged</div>
        </div>
      </div>
      <div className="container spot-flow" data-reveal>
        <h3 className="display" data-build data-mode="text">How the data <em className="serif">moves.</em></h3>
        <DataFlow />
      </div>
    </section>

    {/* 03 Services */}
    <section id="expertise" className="section container">
      <div className="sec-head" data-reveal>
        <div><p className="tag"><span>03</span> What I build</p><h2 className="display" data-build data-mode="text">What I can <em className="serif">build for you.</em></h2></div>
      </div>
      <div data-reveal><Services /></div>
    </section>

    {/* About + process */}
    <section id="about" className="section container about">
      <div className="about-top">
        <div className="op-portrait about-portrait" data-build data-label="Image · portrait.png">
          <span className="portrait-ring" aria-hidden="true" />
          <Image src="/profile/junry-gallego-crossed-arms.png" alt="Junry Jumawan Gallego" width={500} height={500} sizes="(max-width: 860px) 80vw, 380px" />
          <span className="portrait-tag"><MapPin size={12} /> Iligan City, PH · Remote</span>
        </div>
        <div className="about-intro" data-reveal>
          <p className="tag"><span>04</span> About me</p>
          <h2 className="display" data-build data-mode="text">Self-taught.<br /><em className="serif">Still learning.</em></h2>
          <div className="about-copy">
            <p data-build data-mode="text">I&apos;m Junry. I started learning to code during the pandemic, six years ago, mostly from YouTube, and studied programming before I moved into Shopify work. My first job in tech was as a junior developer.</p>
            <p data-build data-mode="text">Now I work as a Software Developer &amp; Administrator on Revive Recovery for Anytime Fitness gym groups in Australia and the UK. I also take Shopify and web projects, freelance and with teams. Most projects use something I haven&apos;t used before, so I keep learning as I go.</p>
          </div>
        </div>
      </div>
      <div className="about-grid">
        <div className="about-block" data-reveal>
          <h3 className="display">How I <em className="serif">got here.</em></h3>
          <ol className="timeline">{journey.map(j => <li key={j.title}><span>{j.when}</span><div><strong>{j.title}</strong><p>{j.where}</p></div></li>)}</ol>
        </div>
        <div className="about-block" id="process" data-reveal style={{ ["--d" as string]: 1 }}>
          <h3 className="display">How I <em className="serif">work.</em></h3>
          <ol className="idea-steps">{process.map((s, i) => <li key={s.title}><span>{i + 1}</span><div><strong>{s.title}</strong><p>{s.text}</p></div></li>)}</ol>
        </div>
      </div>
      <figure className="quote-card" data-reveal data-build data-label="Card · Quote">
        <blockquote>I&apos;ll tell you what&apos;s done, what isn&apos;t, and what it will take.</blockquote>
        <figcaption><span className="serif">Junry</span><a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn btn-light"><FileText size={16} /> View my résumé</a></figcaption>
      </figure>
    </section>

    {/* Tools */}
    <section id="tools" className="section tools">
      <div className="container sec-head" data-reveal>
        <div><p className="tag"><span>05</span> Toolkit</p><h2 className="display" data-build data-mode="text">{allTools.length} tools<br /><em className="serif">I&apos;ve worked with.</em></h2></div>
      </div>
      <div className="logo-rows" aria-hidden="true">
        {[allTools.slice(0, half), allTools.slice(half)].map((row, r) => (
          <div key={r} className={`logo-row${r ? " reverse" : ""}`}><div className="logo-track">{[...row, ...row].map((tool, i) => <span key={i}><ToolLogo name={tool} size={24} />{tool}</span>)}</div></div>
        ))}
      </div>
      <div className="container tool-list">
        {toolGroups.map(g => <article key={g.title} data-reveal data-build data-label="Row · Tools">
          <div><h3>{g.title}</h3><p>{g.summary}</p></div>
          <ul>{g.tools.map(t => <li key={t}><ToolLogo name={t} size={22} />{t}</li>)}</ul>
        </article>)}
      </div>
    </section>

    {/* FAQ */}
    <section className="section container faq">
      <div data-reveal><p className="tag">FAQ</p><h2 className="display" data-build data-mode="text">Common<br /><em className="serif">questions.</em></h2></div>
      <div className="faq-items">{faqs.map((f, i) => <details key={f.question} data-reveal style={{ ["--d" as string]: i }}><summary><span>0{i + 1}</span>{f.question}<Plus size={18} /></summary><p>{f.answer}</p></details>)}</div>
    </section>

    {/* Contact */}
    <section id="contact" className="contact">
      <div className="container ct-grid">
        <div className="contact-left" data-reveal>
          <p className="tag"><span>06</span> Contact</p>
          <h2 className="display" data-build data-mode="text">Tell me about<br /><em className="serif">your project.</em></h2>
          <p className="sec-note">Send me what you need, the platform you&apos;re on and your deadline. I&apos;ll reply with questions first, so we both know the scope before anything starts.</p>
          <p className="contact-time"><MapPin size={15} /> <LocalTime prefix="It's now " /> in Iligan City, Philippines</p>
          <ul className="contact-rows">
            <li><a href={`mailto:${profile.email}`}><Mail size={17} /><span><small>Email</small>{profile.email}</span><ArrowUpRight size={15} /></a></li>
            <li><a href={profile.whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={17} /><span><small>WhatsApp</small>{profile.phone}</span><ArrowUpRight size={15} /></a></li>
            <li><a href={profile.phoneHref}><Phone size={17} /><span><small>Call</small>{profile.phone}</span><ArrowUpRight size={15} /></a></li>
          </ul>
          <SocialLinks />
        </div>
        <div data-reveal data-build data-label="Form · Contact" style={{ ["--d" as string]: 1 }}><ContactForm /></div>
      </div>
    </section>
  </main>;
}
