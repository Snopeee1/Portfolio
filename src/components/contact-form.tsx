"use client";

import { useRef, useState, type FormEvent } from "react";
import { Check, Copy, Mail, MessageCircle } from "lucide-react";
import { profile } from "@/data/portfolio";

/* No backend: the form writes the message, then opens WhatsApp or the
   visitor's email app with everything filled in. They press send there. */
export function ContactForm() {
  const via = useRef<"whatsapp" | "email">("whatsapp");
  const [feedback, setFeedback] = useState("");
  const [again, setAgain] = useState("");
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try { await navigator.clipboard.writeText(profile.email); setCopied(true); window.setTimeout(() => setCopied(false), 2400); }
    catch { setFeedback(`Copy this email address: ${profile.email}`); }
  }
  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const v = new FormData(event.currentTarget);
    const name = String(v.get("name")).trim();
    const text = `Hi Junry, I'm ${name}.\n\n${String(v.get("message")).trim()}\n\nType of work: ${v.get("service")}\nTimeline: ${v.get("timeline")}`;
    if (via.current === "whatsapp") {
      const href = `${profile.whatsapp}?text=${encodeURIComponent(text)}`;
      window.open(href, "_blank", "noopener,noreferrer");
      setAgain(href);
      setFeedback("WhatsApp is opening with your message. Press send there and I'll get it.");
    } else {
      const href = `mailto:${profile.email}?subject=${encodeURIComponent(`${v.get("service")}: message from ${name}`)}&body=${encodeURIComponent(text)}`;
      window.location.href = href;
      setAgain(href);
      setFeedback("Your email app is opening with your message. Press send there and I'll get it.");
    }
  }

  return <div className="contact-form-wrap">
    <form className="contact-form" onSubmit={send} onChange={() => { setFeedback(""); setAgain(""); }}>
      <label className="form-row-one">Your name<input name="name" autoComplete="name" required maxLength={100} /></label>
      <div className="form-row"><label>Type of work<select name="service" defaultValue="Full-stack system"><option>Full-stack system</option><option>Admin & server-side systems</option><option>Shopify ecommerce</option><option>Mobile app development</option><option>UI/UX design & prototype</option><option>Website improvements</option><option>Employment opportunity</option></select></label><label>Timeline<select name="timeline" defaultValue="Let’s discuss"><option>Let’s discuss</option><option>As soon as possible</option><option>Within 1–2 months</option><option>Planning ahead</option></select></label></div>
      <label className="form-row-one">What do you need?<textarea name="message" rows={5} placeholder="What it's for, what you have now, and your deadline if there is one." required minLength={10} maxLength={3000} /></label>
      <div className="form-send">
        <button className="btn contact-submit" type="submit" onClick={() => { via.current = "whatsapp"; }}><MessageCircle size={17} /> Send on WhatsApp</button>
        <button className="btn contact-submit alt" type="submit" onClick={() => { via.current = "email"; }}><Mail size={17} /> Send by email</button>
      </div>
      <p className="form-feedback" role="status">{feedback}{again && <> <a href={again} target="_blank" rel="noopener noreferrer">Didn&apos;t open? Try again.</a></>}</p>
    </form>
    <div className="copy-email"><span>Or write to me directly</span><button type="button" onClick={copyEmail}>{copied ? "Copied" : profile.email}{copied ? <Check size={15} /> : <Copy size={15} />}</button></div>
  </div>;
}
