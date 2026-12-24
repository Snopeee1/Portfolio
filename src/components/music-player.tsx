"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronDown, ListMusic, Pause, Play, SkipBack, SkipForward, X } from "lucide-react";
import { playlist } from "@/data/playlist";

/* A record player that drives Spotify's official embed.
   - It starts with the click that enters the site (browsers block sound before
     a click). "Enter without music" loads nothing from Spotify.
   - The playlist loops: after the last song it goes back to the first.
   - Spotify's terms say its player may not be hidden or covered, so while music
     plays it is always on screen: in the open panel, or in the small dock. */

type Update = { data: { isPaused: boolean; isBuffering: boolean; duration: number; position: number } };
type Controller = {
  loadUri(uri: string): void; play(): void; pause(): void; resume(): void;
  addListener(name: "ready", cb: () => void): void;
  addListener(name: "playback_update", cb: (e: Update) => void): void;
};
type SpotifyApi = { createController(el: HTMLElement, options: { uri: string; width: string; height: number }, cb: (c: Controller) => void): void };
declare global { interface Window { onSpotifyIframeApiReady?: (api: SpotifyApi) => void } }

const uriOf = (i: number) => `spotify:track:${playlist[i].id}`;
const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

let apiPromise: Promise<SpotifyApi> | null = null;
function loadApi() {
  apiPromise ??= new Promise<SpotifyApi>((resolve, reject) => {
    const script = document.createElement("script");
    const timer = window.setTimeout(() => fail(), 9000);
    const fail = () => { window.clearTimeout(timer); script.remove(); apiPromise = null; reject(new Error("Spotify did not load")); };
    window.onSpotifyIframeApiReady = api => { window.clearTimeout(timer); resolve(api); };
    script.src = "https://open.spotify.com/embed/iframe-api/v1";
    script.async = true;
    script.onerror = fail;
    document.body.append(script);
  });
  return apiPromise;
}

/* The entrance asks for music with these. The choice lasts for the visit, so a
   refresh keeps the music on (from the first click) or keeps it off. */
const MUSIC_EVENT = "jg:music";
const remember = (on: boolean) => { try { sessionStorage.setItem("jg-music", on ? "on" : "off"); } catch { /* private mode */ } };
export function enterWithMusic() { remember(true); window.dispatchEvent(new Event(MUSIC_EVENT)); }
export function enterWithoutMusic() { remember(false); }

type View = "closed" | "open" | "dock";
type Status = "idle" | "loading" | "ready" | "nudge" | "blocked";

export function MusicPlayer() {
  const [view, setView] = useState<View>("closed");
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [scrolled, setScrolled] = useState(false);
  const host = useRef<HTMLDivElement>(null);
  const pill = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const panel = useRef<HTMLElement>(null);
  const controller = useRef<Controller | null>(null);
  const index = useRef(0);
  const wanted = useRef(false);
  const last = useRef({ position: 0, duration: 0 });
  const nudge = useRef(0);

  /* some browsers only let sound start from a press inside Spotify's own player */
  const expectSound = useCallback(() => {
    window.clearTimeout(nudge.current);
    nudge.current = window.setTimeout(() => setStatus(s => (s === "ready" ? "nudge" : s)), 5000);
  }, []);

  const start = useCallback(async (i: number) => {
    index.current = i;
    wanted.current = true;
    last.current = { position: 0, duration: 0 };
    setCurrent(i);
    const ctl = controller.current;
    if (ctl) { setStatus("ready"); ctl.loadUri(uriOf(i)); ctl.play(); expectSound(); return; }
    setStatus("loading");
    try {
      const api = await loadApi();
      if (controller.current || !host.current || host.current.childElementCount) return;
      const slot = document.createElement("div");
      host.current.append(slot);
      api.createController(slot, { uri: uriOf(index.current), width: "100%", height: 80 }, c => {
        controller.current = c;
        c.addListener("ready", () => { setStatus("ready"); if (wanted.current) { c.play(); expectSound(); } });
        c.addListener("playback_update", ({ data }) => {
          if (data.isBuffering) return;
          /* at the end of a song Spotify reports position = duration, not a pause */
          if (data.duration > 0 && data.position >= data.duration - 60) {
            if (!last.current.duration) return;
            last.current = { position: 0, duration: 0 };
            if (wanted.current) {
              index.current = (index.current + 1) % playlist.length;
              setCurrent(index.current);
              c.loadUri(uriOf(index.current));
              c.play();
            } else setPlaying(false);
            return;
          }
          if (data.isPaused) return setPlaying(false);
          window.clearTimeout(nudge.current);
          setStatus("ready");
          last.current = { position: data.position, duration: data.duration };
          setPlaying(true);
        });
      });
    } catch { setStatus("blocked"); setView(v => (v === "dock" ? "closed" : v)); }
  }, [expectSound]);

  useEffect(() => {
    const begin = () => { disarm(); setView(v => (v === "closed" ? "dock" : v)); void start(index.current); };
    const onAct = (e: Event) => {
      if ((e.target as Element).closest?.(".mp")) disarm(); /* they are using the player themselves */
      else begin();
    };
    const arm = () => { window.addEventListener("click", onAct, true); window.addEventListener("keydown", onAct, true); };
    const disarm = () => { window.removeEventListener("click", onAct, true); window.removeEventListener("keydown", onAct, true); };
    /* someone who scrolled in has not clicked yet: start from their first click */
    const onEnter = () => { if (navigator.userActivation && !navigator.userActivation.hasBeenActive) arm(); else begin(); };
    window.addEventListener(MUSIC_EVENT, onEnter);
    try { if (sessionStorage.getItem("jg-music") === "on") arm(); } catch { /* private mode */ }
    return () => { disarm(); window.removeEventListener(MUSIC_EVENT, onEnter); };
  }, [start]);

  const toggle = () => {
    const ctl = controller.current;
    if (!ctl || status === "blocked" || (!playing && !last.current.duration)) return void start(current);
    if (playing) { remember(false); wanted.current = false; window.clearTimeout(nudge.current); ctl.pause(); }
    else { remember(true); wanted.current = true; ctl.resume(); expectSound(); }
  };
  const step = (by: number) => void start((current + by + playlist.length) % playlist.length);
  const stop = () => {
    remember(false);
    wanted.current = false;
    window.clearTimeout(nudge.current);
    controller.current?.pause();
    setView("closed");
    requestAnimationFrame(() => pill.current?.focus({ preventScroll: true }));
  };
  const minimise = useCallback(() => {
    if (playing) return setView("dock");
    wanted.current = false;
    setView("closed");
    requestAnimationFrame(() => pill.current?.focus({ preventScroll: true }));
  }, [playing]);
  const open = () => { setView("open"); requestAnimationFrame(() => panel.current?.focus({ preventScroll: true })); };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    if (view !== "open") return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") minimise(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [view, minimise]);

  /* keep the current song in sight, without moving the page */
  useEffect(() => {
    const box = list.current;
    const row = box?.children[current] as HTMLElement | undefined;
    if (view !== "open" || !box || !row) return;
    const top = row.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop;
    if (top < box.scrollTop || top + row.offsetHeight > box.scrollTop + box.clientHeight) box.scrollTop = top - (box.clientHeight - row.offsetHeight) / 2;
  }, [view, current]);

  const song = playlist[current];
  const message = status === "loading" ? "Loading Spotify…"
    : status === "nudge" ? "If it’s silent, press play in the Spotify player below."
    : status === "blocked" ? "Spotify didn’t load here."
    : playing ? "Playing now" : status === "ready" ? "Paused" : "Press play to start";

  return (
    <div className="mp" data-view={view} data-playing={playing || undefined}>
      <button ref={pill} type="button" className="mp-pill" data-small={scrolled || undefined} hidden={view !== "closed"} aria-expanded={false} aria-label="Open my playlist" onClick={open}>
        <span className="mp-disc" aria-hidden="true"><i /></span>
        <span className="mp-pill-text"><b>My playlist</b><span>{playlist.length} songs, mostly Bruno Mars</span></span>
      </button>

      <section ref={panel} className="mp-panel" hidden={view === "closed"} tabIndex={-1} aria-label="My playlist">
        <header className="mp-head">
          <h2 className="display">My <em className="serif">playlist</em></h2>
          <button type="button" className="mp-icon" onClick={minimise} aria-label={playing ? "Make the player smaller" : "Close the player"}>{playing ? <ChevronDown /> : <X />}</button>
        </header>

        <div className="mp-deck">
          <div className="mp-turntable" aria-hidden="true"><span className="mp-disc"><i /></span><span className="mp-arm" /></div>
          <div className="mp-now">
            <strong>{song.title}</strong>
            <span>{song.by}</span>
            <div className="mp-controls">
              <button type="button" className="mp-icon" onClick={() => step(-1)} aria-label="Previous song"><SkipBack /></button>
              <button type="button" className="mp-play" onClick={toggle} aria-label={playing ? "Pause" : `Play ${song.title}`}>{playing ? <Pause /> : <Play />}</button>
              <button type="button" className="mp-icon" onClick={() => step(1)} aria-label="Next song"><SkipForward /></button>
            </div>
          </div>
        </div>
        <p className="mp-status" role="status">{message}{status === "blocked" && <> <a href={`https://open.spotify.com/track/${song.id}`} target="_blank" rel="noopener noreferrer">Open the song on Spotify</a></>}</p>

        <div className="mp-dock">
          <div ref={host} className="mp-embed" data-ready={status === "ready" || status === "nudge" || undefined} />
          <div className="mp-dock-side">
            <button type="button" className="mp-icon" onClick={open} aria-label="Show all songs"><ListMusic /></button>
            <button type="button" className="mp-icon" onClick={stop} aria-label="Stop the music and close"><X /></button>
          </div>
        </div>

        <ol ref={list} className="mp-list">
          {playlist.map((s, i) => <li key={s.id}>
            <button type="button" aria-current={i === current ? "true" : undefined} onClick={() => (i === current && controller.current ? toggle() : void start(i))}>
              <span className="mp-eq" aria-hidden="true"><i /><i /><i /></span>
              <span className="mp-song"><b>{s.title}</b><span>{s.by}{s.explicit && " · Explicit"}</span></span>
              <span className="mp-time">{clock(s.seconds)}</span>
            </button>
          </li>)}
        </ol>
        <p className="mp-note">The music plays through Spotify, which uses its own cookies. Without a Spotify login you may hear short previews. <Link href="/privacy">Privacy</Link></p>
      </section>
    </div>
  );
}
