"use client";

import { useEffect, useRef } from "react";
import { ArrowLeft, BarChart3, Calendar, Eye, FileText, Inbox, LayoutGrid, Link2, List, MessageSquare, MoreHorizontal, Plus, Search, Sparkles, Users, Wand2, Zap } from "lucide-react";
import { prefersStaticMotion } from "@/lib/motion";
import "./command-center.css";

/* Agency mode: the Command Center, drawn in code over a painted backdrop. Every client here is a made-up sample brand. */

type Client = {
  name: string;
  site: string;
  score: number;
  state: "setup" | "risk" | "ok";
  chips: string[];
  review: number;
  scheduled: number;
  posted: number;
  ai: number | null;
  logo: { src: string; w: number; h: number; bg?: string } | { text: string; bg: string; fg: string; serif?: boolean };
};

const L = (f: string, w: number, h: number, bg?: string) => ({ src: `/Home/clients/${f}.webp`, w, h, bg });
const M = (text: string, bg: string, fg: string, serif = false) => ({ text, bg, fg, serif });

const CLIENTS: Client[] = [
  { name: "AntroSys", site: "antrosys.com", score: 92, state: "ok", chips: ["On track", "Autopilot on"], review: 4, scheduled: 18, posted: 126, ai: 94, logo: L("antrosys", 212, 200) },
  { name: "Aramco", site: "aramco.com", score: 83, state: "ok", chips: ["On track", "5 scheduled"], review: 4, scheduled: 10, posted: 77, ai: 85, logo: L("aramco", 420, 420) },
  { name: "NASS Corporation", site: "nass.com", score: 77, state: "ok", chips: ["On track", "2 waiting"], review: 2, scheduled: 8, posted: 55, ai: 74, logo: L("nass", 192, 151) },
  { name: "Jacob & Co", site: "jacobandco.com", score: 81, state: "ok", chips: ["On track", "Autopilot on"], review: 5, scheduled: 12, posted: 71, ai: 80, logo: L("jacob-and-co", 405, 420) },
  { name: "Kylie Cosmetics", site: "kyliecosmetics.com", score: 76, state: "ok", chips: ["On track", "2 waiting"], review: 2, scheduled: 7, posted: 52, ai: 72, logo: L("kylie", 246, 248) },
  { name: "Christian Dior", site: "dior.com", score: 87, state: "ok", chips: ["On track", "Autopilot on"], review: 6, scheduled: 16, posted: 140, ai: 90, logo: L("dior", 415, 420, "#0b0b0d") },
  { name: "Lamborghini", site: "lamborghini.com", score: 89, state: "ok", chips: ["On track", "Autopilot on"], review: 3, scheduled: 13, posted: 92, ai: 90, logo: L("lamborghini", 349, 396) },
  { name: "Hermès", site: "hermes.com", score: 84, state: "ok", chips: ["On track", "3 waiting"], review: 3, scheduled: 9, posted: 64, ai: 86, logo: L("hermes", 420, 243, "#ff7510") },
  { name: "McLaren", site: "mclaren.com", score: 88, state: "ok", chips: ["On track", "6 scheduled"], review: 2, scheduled: 14, posted: 98, ai: 89, logo: L("mclaren", 420, 62) },
  { name: "Victoria's Secret", site: "victoriassecret.com", score: 64, state: "risk", chips: ["9 waiting", "Nothing this week"], review: 9, scheduled: 0, posted: 33, ai: 58, logo: L("victorias-secret", 365, 299) },
  { name: "Northline Motors", site: "northlinemotors.com", score: 79, state: "ok", chips: ["On track", "Autopilot on"], review: 5, scheduled: 12, posted: 71, ai: 77, logo: M("N", "#e8421e", "#fff") },
  { name: "Rosewell Beauty", site: "rosewellbeauty.com", score: 73, state: "ok", chips: ["On track", "2 waiting"], review: 2, scheduled: 8, posted: 47, ai: 70, logo: M("R", "#f6c9d3", "#7a2a3c", true) },
];

const TABS: [string, string?, string?][] = [
  ["Overview"],
  ["Review", "99+", "lime"],
  ["Clients", "", "on"],
  ["Schedule"],
  ["Performance"],
  ["Autopilot", "5", "red"],
];

const STATE_LABEL = { setup: "Setup", risk: "At risk", ok: "Healthy" } as const;

export default function CommandCenter() {
  const stageRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);

  // Scroll-driven: the frame pins and zooms until it fills the screen exactly, then the whole section swipes up like a
  // curtain while the section after it stays still behind it, and only moves on once the curtain has gone.
  useEffect(() => {
    const track = trackRef.current;
    const frame = frameRef.current;
    const pin = pinRef.current;
    if (!track || !frame || !pin) return;
    const next = track.closest("section")?.nextElementSibling as HTMLElement | null;
    const still = prefersStaticMotion();
    let live = false;
    let zoomLen = 0; // px of scrolling the zoom takes
    let swipeLen = 0; // px of scrolling the swipe takes (one screen)
    let cover = 1; // the scale at which the frame exactly fills the screen
    let raf = 0;

    const clamp = (v: number) => Math.min(1, Math.max(0, v));
    const ease = (t: number) => t * t * (3 - 2 * t);

    const reset = () => {
      frame.style.transform = "";
      frame.style.boxShadow = "";
      frame.style.borderRadius = "";
      frame.style.aspectRatio = "";
      pin.style.transform = "";
      if (next) {
        next.style.marginTop = "";
        next.style.transform = "";
        next.style.willChange = "";
      }
    };

    const layout = () => {
      live = !still && window.innerWidth > 900;
      track.classList.toggle("is-live", live);
      if (!live) return reset();
      const vh = window.innerHeight;
      const vw = document.documentElement.clientWidth;
      zoomLen = vh * 1.1;
      swipeLen = vh;
      track.style.height = `${vh + zoomLen + swipeLen}px`;
      track.closest("section")?.style.setProperty("--cc-top", `${track.offsetTop}px`);
      // the frame takes the screen's own shape, so at full zoom it is the screen: the painted backdrop and the dashboard window,
      // nothing cropped and nothing faded
      frame.style.aspectRatio = `${vw} / ${vh}`;
      cover = vw / frame.offsetWidth;
      // pull the next section up under the curtain, so it is already on screen when the curtain lifts
      if (next) {
        next.style.marginTop = `${-swipeLen}px`;
        next.style.willChange = "transform";
      }
    };

    const paint = () => {
      raf = 0;
      if (!live) return;
      const scrolled = -track.getBoundingClientRect().top;
      const z = ease(clamp(scrolled / zoomLen));
      const sw = Math.min(swipeLen, Math.max(0, scrolled - zoomLen)); // how far the curtain has lifted
      const startScale = 0.8;
      frame.style.transform = `scale(${(startScale + (cover - startScale) * z).toFixed(4)})`;
      frame.style.borderRadius = `${(3 * (1 - z)).toFixed(2)}cqw`;
      frame.style.boxShadow = `0 40px 80px -40px rgb(13 17 20 / ${(0.45 * (1 - z)).toFixed(3)})`;
      pin.style.transform = sw > 0 ? `translate3d(0, ${(-sw).toFixed(1)}px, 0)` : "";
      if (next) next.style.transform = sw > 0 && sw < swipeLen ? `translate3d(0, ${(sw - swipeLen).toFixed(1)}px, 0)` : "";
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };
    const onResize = () => {
      layout();
      paint();
    };
    layout();
    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    const ro = new ResizeObserver(onResize);
    ro.observe(frame);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      ro.disconnect();
      cancelAnimationFrame(raf);
      reset();
    };
  }, []);

  // the screen is drawn 1180 px wide, three client cards across; scale it to the window. The client list is clipped to the window and slowly pans
  // down and back, so every client gets its turn on show.
  useEffect(() => {
    const el = stageRef.current;
    const wrap = wrapRef.current;
    const grid = gridRef.current;
    if (!el || !wrap || !grid) return;
    const fit = () => {
      // scale to the window's width, but not so big that a wide, short window shows barely one row of clients:
      // then the screen stays a sensible size and is centred, with a little spare room either side
      const s = Math.min(el.clientWidth / 1180, el.clientHeight / 700);
      el.style.setProperty("--s", String(s));
      const screen = el.querySelector<HTMLElement>(".cc-screen");
      if (screen) {
        const dw = Math.min(1480, el.clientWidth / s);
        screen.style.width = `${dw}px`;
        screen.style.marginLeft = `${Math.max(0, (el.clientWidth / s - dw) / 2)}px`;
      }
      const visible = el.clientHeight / s - wrap.offsetTop - 8; // window height in design px, minus what is above the list
      wrap.style.height = `${Math.max(200, visible)}px`;
      el.style.setProperty("--pan", String(Math.max(0, grid.scrollHeight - wrap.clientHeight)));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <section id="agency" aria-labelledby="cc-title" className="cc relative z-[1]">
      <div className="cc-head">
        <span className="cc-pill">
          <Users size={15} aria-hidden="true" />
          Agency mode
        </span>
        <h2 id="cc-title">Every client, one command center.</h2>
        <p>Review, schedule and track dozens of brands from one place.</p>
      </div>

      <div className="cc-track" ref={trackRef}>
        <div className="cc-pin" ref={pinRef}>
      <div className="cc-frame" ref={frameRef}>
        <div className="cc-window" ref={stageRef}>
          <div className="cc-screen" aria-hidden="true">
            <header className="cc-top">
              <span className="cc-back">
                <ArrowLeft size={14} />
              </span>
              <div className="cc-brand">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/brand/mark-green.svg" alt="" width={28} height={15} />
                <b>Mellox</b>
                <i />
                <span>Command Center</span>
              </div>
              <div className="cc-right">
                <span className="cc-btn">
                  <Search size={12} /> Search <kbd>⌘K</kbd>
                </span>
                <span className="cc-btn">
                  <FileText size={12} /> Report
                </span>
                <span className="cc-live">
                  <b /> Live
                </span>
              </div>
            </header>

            <nav className="cc-tabs">
              {TABS.map(([t, badge, k]) => (
                <span key={t} className={k === "on" ? "is-on" : undefined}>
                  {t === "Overview" ? <LayoutGrid size={12} /> : t === "Review" ? <Inbox size={12} /> : t === "Clients" ? <Users size={12} /> : t === "Schedule" ? <Calendar size={12} /> : t === "Performance" ? <BarChart3 size={12} /> : <Wand2 size={12} />}
                  {t}
                  {badge && <em className={k}>{badge}</em>}
                </span>
              ))}
            </nav>

            <div className="cc-body">
              <h3>Clients</h3>
              <div className="cc-tools">
                <span className="cc-search">
                  <Search size={12} /> Search clients
                </span>
                <span className="cc-f on">
                  All <b>32</b>
                </span>
                <span className="cc-f">Needs attention 6</span>
                <span className="cc-f">Active 24</span>
                <span className="cc-f">Onboarding 2</span>
                <span className="cc-f">Paused 0</span>
                <span className="cc-sort">Highest score first ⌄</span>
                <span className="cc-view">
                  <i className="on">
                    <LayoutGrid size={12} />
                  </i>
                  <i>
                    <List size={12} />
                  </i>
                </span>
                <span className="cc-add">
                  <Plus size={12} /> Add client
                </span>
              </div>

              <div className="cc-gridwrap" ref={wrapRef}>
              <div className="cc-grid" ref={gridRef}>
                {CLIENTS.map((c, i) => (
                  <article key={c.name} className="cc-card" style={{ "--d": `${0.15 + i * 0.1}s`, "--v": c.score } as React.CSSProperties}>
                    <div className="cc-ctop">
                      {"src" in c.logo ? (
                        <span className="cc-logo" style={{ background: c.logo.bg, width: Math.round(Math.min(112, Math.max(44, (c.logo.w / c.logo.h) * 36 + 12))) }}>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={c.logo.src} alt="" width={c.logo.w} height={c.logo.h} />
                        </span>
                      ) : (
                        <span className="cc-logo mono" style={{ background: c.logo.bg, color: c.logo.fg, fontFamily: c.logo.serif ? "Georgia, 'Times New Roman', serif" : undefined }}>
                          {c.logo.text}
                        </span>
                      )}
                      <div>
                        <b>{c.name}</b>
                        <small>{c.site}</small>
                      </div>
                      <span className={`cc-ring ${c.state}`}>
                        <b>{c.score}</b>
                      </span>
                    </div>
                    <div className="cc-status">
                      <strong className={c.state}>{STATE_LABEL[c.state]}</strong>
                      {c.chips.map((ch) => (
                        <u key={ch}>{ch}</u>
                      ))}
                    </div>
                    <div className="cc-stats">
                      <div className={c.review ? "hot" : undefined}>
                        <b>{c.review}</b>
                        <small>Review</small>
                      </div>
                      <div>
                        <b>{c.scheduled}</b>
                        <small>Scheduled</small>
                      </div>
                      <div>
                        <b>{c.posted}</b>
                        <small>Posted</small>
                      </div>
                      <div>
                        <b>{c.ai ?? "—"}</b>
                        <small>AI score</small>
                      </div>
                    </div>
                    <div className="cc-acts">
                      <MessageSquare size={13} />
                      <Calendar size={13} />
                      <BarChart3 size={13} />
                      <Eye size={13} />
                      <Sparkles size={13} />
                      <Link2 size={13} />
                      <MoreHorizontal size={14} className="more" />
                    </div>
                  </article>
                ))}
              </div>
              </div>
            </div>
            <span className="cc-zap" aria-hidden="true">
              <Zap size={12} />
            </span>
          </div>
        </div>
      </div>
        </div>
      </div>
    </section>
  );
}
