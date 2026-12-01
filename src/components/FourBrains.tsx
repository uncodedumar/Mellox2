"use client";

import { useEffect, useRef, useState } from "react";
import { prefersStaticMotion } from "@/lib/motion";
import "./four-brains.css";
import { BrandScreen, CompetitorScreen, CustomerScreen, FourMark, MarketScreen, StrategyScreen } from "./BrainScreens";

const CYCLE_MS = 7000;

// the coded screen for each brain, in the same order as BRAINS below
const SCREENS = [BrandScreen, CustomerScreen, MarketScreen, CompetitorScreen, StrategyScreen];

type Brain = { key: string; title: string; text: string; icon: string; color: string; ms?: number };

// The same order as the Brains navigation in the app: each brain has its own colour and its own screen.
const BRAINS: Brain[] = [
  {
    key: "brand",
    title: "Brand Brain",
    text: "Learns your voice, colours and rules from your website, so every post sounds like you.",
    icon: "/brains/brand.svg",
    color: "#b489d1",
  },
  {
    key: "customer",
    title: "Customer Brain",
    text: "Knows who you write for: what they want, what they struggle with and what makes them act.",
    icon: "/brains/customer.svg",
    color: "#0756e7",
  },
  {
    key: "market",
    title: "Market Brain",
    text: "Reads recent coverage of your market and turns it into your next marketing move.",
    icon: "/brains/market.svg",
    color: "#fe7032",
  },
  {
    key: "competitor",
    title: "Competitor Brain",
    text: "Tracks the brands you compete with and flags what changed, so nothing catches you off guard.",
    icon: "/brains/competitor.svg",
    color: "#ee3445",
  },
  {
    key: "strategy",
    title: "Your strategy",
    text: "All four brains combined into one plan: what to say, to whom, where and how often.",
    icon: "",
    color: "#22c55e",
    ms: 12500,
  },
];

/** The four brains: a screen of the real app on the left, the four of them as a list on the right. They take turns. */
export default function FourBrains() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [still, setStill] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  // scale the 720 px screens to the panel
  useEffect(() => {
    const el = panelRef.current;
    if (!el) return;
    const fit = () => el.style.setProperty("--s", String((el.clientWidth * 0.93) / 720));
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => setStill(prefersStaticMotion()), []);

  useEffect(() => {
    if (paused || still) return;
    const t = setTimeout(() => setActive((i) => (i + 1) % BRAINS.length), BRAINS[active].ms ?? CYCLE_MS);
    return () => clearTimeout(t);
  }, [active, paused, still]);

  return (
    <section id="brains" aria-labelledby="fb-title" className="fb relative z-[1]">
      <div className="fb-head">
        <span className="fb-pill">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          </svg>
          The four brains
        </span>
        <h2 id="fb-title">Four brains. One strategy.</h2>
        <p>Brand, Customer, Market and Competitor intelligence, combined into a plan.</p>
      </div>

      <div className="fb-grid" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <div ref={panelRef} className="fb-panel" style={{ "--c": BRAINS[active].color } as React.CSSProperties}>
          <div className="fb-glow" aria-hidden="true" />
          {BRAINS.map((b, i) => {
            const Screen = SCREENS[i];
            return (
              <div key={b.key} className={`fb-win${i === active ? " is-on" : ""}`} aria-hidden="true">
                <div className="fb-scale">
                  <Screen />
                </div>
              </div>
            );
          })}
        </div>

        <ul className="fb-list" role="tablist" aria-label="The four brains">
          {BRAINS.map((b, i) => {
            const on = i === active;
            return (
              <li key={b.key} className={`fb-item${on ? " is-on" : ""}`} style={{ "--c": b.color } as React.CSSProperties}>
                <button type="button" role="tab" aria-selected={on} onClick={() => setActive(i)}>
                  <span className="fb-mark" aria-hidden="true">
                    {b.icon ? <i style={{ maskImage: `url(${b.icon})`, WebkitMaskImage: `url(${b.icon})` }} /> : <FourMark />}
                  </span>
                  <b>{b.title}</b>
                </button>
                <div className="fb-text" aria-hidden={!on}>
                  <p>{b.text}</p>
                </div>
                {on && !still && !paused && <i key={`${active}`} className="fb-bar" style={{ animationDuration: `${b.ms ?? CYCLE_MS}ms` }} />}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
