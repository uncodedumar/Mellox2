"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { prefersStaticMotion } from "@/lib/motion";

const WORDS = ["agencies", "startups", "in-house teams", "local shops"];

type Phase = "idle" | "move" | "press";

/**
 * "Marketing on autopilot [toggle] for {agencies}": a cursor glides in, clicks the toggle, the switch flips off,
 * the audience word swaps with a soft slide and blur, and the switch flips back on.
 * Reduced-motion visitors get the first phrase, static.
 */
export default function AudienceToggle() {
  const [index, setIndex] = useState(0);
  const [on, setOn] = useState(true);
  const [phase, setPhase] = useState<Phase>("idle");
  const [widths, setWidths] = useState<number[]>([]);
  const refs = useRef<(HTMLSpanElement | null)[]>([]);
  const pillRef = useRef<HTMLDivElement>(null);

  // measure every word, again whenever the font finishes loading or the pill's size changes, so no word is ever clipped
  useLayoutEffect(() => {
    const measure = () => setWidths(refs.current.map((el) => (el ? Math.ceil(el.getBoundingClientRect().width) + 3 : 0)));
    measure();
    void document.fonts?.ready.then(measure);
    window.addEventListener("resize", measure);
    const ro = new ResizeObserver(measure);
    if (pillRef.current) ro.observe(pillRef.current);
    return () => {
      window.removeEventListener("resize", measure);
      ro.disconnect();
    };
  }, []);

  useEffect(() => {
    if (prefersStaticMotion()) return;
    let cancelled = false;
    const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

    const run = async () => {
      let i = 0;
      await wait(1600);
      while (!cancelled) {
        setPhase("move");
        await wait(750);
        if (cancelled) return;
        setPhase("press");
        await wait(170);
        setOn(false);
        await wait(260);
        i = (i + 1) % WORDS.length;
        setIndex(i);
        await wait(520);
        if (cancelled) return;
        setOn(true);
        await wait(320);
        setPhase("move"); // release
        await wait(260);
        setPhase("idle");
        await wait(2200);
      }
    };
    void run();
    return () => {
      cancelled = true;
    };
  }, []);

  const w = widths[index];

  return (
    <div className="at" role="img" aria-label={`Marketing on autopilot for ${WORDS.join(", ")}`}>
      <div ref={pillRef} className="at-pill" aria-hidden="true">
        <span>Marketing on autopilot</span>

        <span className={`at-switch${on ? " is-on" : ""}`}>
          <i />
          <span className={`at-cursor is-${phase}`}>
            <i />
            <svg viewBox="0 0 20 24" aria-hidden="true">
              <path d="M3 2l12 8.4-5.4 1.1 3.2 6.5-2.7 1.3-3.2-6.5L3 16.2z" fill="#16a34a" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
            </svg>
            <em>Mox</em>
          </span>
        </span>

        <span className="at-for">for</span>

        <span className="at-words" style={w ? { width: w } : undefined}>
          {WORDS.map((word, i) => (
            <span
              key={word}
              ref={(el) => {
                refs.current[i] = el;
              }}
              className={`at-word${i === index ? " is-active" : ""}`}
            >
              {word}
            </span>
          ))}
        </span>
      </div>
    </div>
  );
}
