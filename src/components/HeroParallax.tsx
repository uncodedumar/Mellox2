"use client";

import { useEffect } from "react";
import { prefersStaticMotion } from "@/lib/motion";

/**
 * Liquid parallax for the home hero: the sky drifts slower than the page, and the offset is eased towards the real
 * scroll position every frame, so it keeps gliding for a moment after the wheel stops. Transform-only, sleeps when idle.
 */
export default function HeroParallax() {
  useEffect(() => {
    if (prefersStaticMotion()) return;
    const bg = document.querySelector<HTMLElement>(".hero-sky-bg");
    const hills = document.querySelector<HTMLElement>(".hero-sky-hills");
    if (!bg || !hills) return;

    let target = 0;
    let current = 0;
    let raf = 0;

    const frame = () => {
      current += (target - current) * 0.07;
      // sky lags the page the most; the hills lag less, so the land seems nearer
      bg.style.transform = `translate3d(0, ${current.toFixed(2)}px, 0)`;
      hills.style.transform = `translate3d(0, ${(current * 0.72).toFixed(2)}px, 0)`;
      raf = Math.abs(target - current) < 0.1 ? 0 : requestAnimationFrame(frame);
    };
    const onScroll = () => {
      target = Math.min(window.scrollY, window.innerHeight * 1.6) * 0.28;
      if (!raf) raf = requestAnimationFrame(frame);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
      bg.style.transform = "";
      hills.style.transform = "";
    };
  }, []);

  return null;
}
