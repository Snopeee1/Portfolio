import type { Metadata } from "next";
import Link from "next/link";
import { profile } from "@/data/portfolio";

export const metadata: Metadata = { title: "Privacy", description: "What this portfolio saves, and what happens when you use the contact form or the music player.", alternates: { canonical: "/privacy" } };

export default function PrivacyPage() {
  return (
    <main id="main" className="container">
      <article className="legal">
        <h1 className="display">Your <em className="serif">privacy.</em></h1>
        <p>This site has no accounts, no ads and no visitor tracking set up by me. This page covers the few things that do save or share information.</p>

        <h2>What the site saves in your browser</h2>
        <p>Three small notes: whether you paused the moving cursors, whether you have already seen the entrance during this visit, and whether you want music during this visit. They stay in your browser and are not sent to me.</p>

        <h2>The contact form</h2>
        <p>The form opens WhatsApp or your own email app with your message filled in. Nothing reaches me until you press send there. I use what you send only to reply to you and to talk about the work.</p>

        <h2>The music player</h2>
        <p>The music plays through Spotify. It starts when you enter the site from the entrance screen, or when you press play. From then on, Spotify and its partners can place cookies in your browser and collect information about your visit, as explained in <a href="https://www.spotify.com/legal/privacy-policy/" target="_blank" rel="noopener noreferrer">Spotify&apos;s privacy policy</a> and <a href="https://www.spotify.com/legal/cookies-policy/" target="_blank" rel="noopener noreferrer">cookie policy</a>. I don&apos;t receive any of that information.</p>
        <p>If you choose “Enter without music” and leave the player closed, nothing loads from Spotify. You can also block or delete cookies in your browser settings.</p>

        <h2>Hosting</h2>
        <p>The site is hosted by Vercel, which processes basic technical details such as your IP address to deliver the pages. See <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">Vercel&apos;s privacy policy</a>.</p>

        <h2>Questions</h2>
        <p>Email me at <a href={`mailto:${profile.email}`}>{profile.email}</a> or use the <Link href="/#contact">contact form</Link>.</p>
        <p>Last updated: December 24, 2026.</p>
      </article>
    </main>
  );
}
