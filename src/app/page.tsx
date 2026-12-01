import type { Metadata } from "next";
import Link from "next/link";
import GlassFilter from "@/components/GlassFilter";
import Clients from "@/components/Clients";
import HeroStart from "@/components/HeroStart";
import HeroParallax from "@/components/HeroParallax";
import HeroDash from "@/components/HeroDash";
import WhatIs from "@/components/WhatIs";
import Integrations from "@/components/Integrations";
import ToolsRise from "@/components/ToolsRise";
import FeatureCards from "@/components/FeatureCards";
import ProductTabs from "@/components/ProductTabs";
import CommandCenter from "@/components/CommandCenter";
import FourBrains from "@/components/FourBrains";
import GlobalMap from "@/components/global/GlobalMap";
import StatsReveal from "@/components/StatsReveal";
import Footer from "@/components/Footer";
import FaqSplit from "@/components/FaqSplit";
import Testimonials from "@/components/Testimonials";
import JsonLd from "@/components/JsonLd";
import Navbar from "@/components/Navbar";
import { HOME_FAQS } from "@/lib/faqs";
import { SITE_DESCRIPTION, faqJsonLd } from "@/lib/seo";
import PricingReveal from "@/components/pricing/PricingReveal";
import "@/components/pricing/pricing.css";
import "@/components/hero-clean.css";

export const metadata: Metadata = {
  title: { absolute: "Mellox AI: AI Marketing Assistant & AI CMO for Brands" },
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-1 flex-col overflow-x-clip bg-[var(--mx-bg)] text-white">
      <JsonLd data={faqJsonLd(HOME_FAQS)} />
      <main className="flex flex-1 flex-col">
        {/* Hero: aurora + copy + chat. Its bottom edge is where the dashboard peeks in. */}
        {/* Hero: clean and centred. The app window below peeks in at its bottom edge. */}
        <section className="hero-sky relative flex flex-col items-center px-5 pb-24 pt-36 sm:pt-40">
          <div className="hero-sky-bg" aria-hidden="true" />
          <div className="hero-sky-hills" aria-hidden="true" />
          <HeroParallax />
          <GlassFilter />
          <Navbar />

          <div className="relative z-10 flex flex-col items-center">
            <Link href="/features/mellox-2" className="hero-ann">
              <b>NEW · MELLOX 2.0</b>
              Meet Mox, your guide through Mellox <span aria-hidden="true">→</span>
            </Link>

            <h1 className="hero-h1">
              Your whole brand’s growth,
              <span className="hero-headline-accent"> in one place.</span>
            </h1>

            <p className="hero-sub">Mellox is the AI that runs your AEO, marketing and social interactions, all from one place.</p>

            <HeroStart />
            <p className="hero-note">
              <Link href="/demo" className="hero-demo-link">
                Watch a live demo
              </Link>
            </p>

            <div className="hero-proof">
              <span className="hero-proof-faces" aria-hidden="true">
                <img src="/Home/avatar-1.webp" alt="" width={44} height={44} />
                <img src="/Home/avatar-2.webp" alt="" width={44} height={44} />
                <img src="/Home/avatar-3.webp" alt="" width={44} height={44} />
              </span>
              <span className="hero-proof-text">3,500+ brands growing with Mellox</span>
            </div>
          </div>
        </section>

        {/* Product shot: overlaps the hero by --hero-dash-h, then tilts flat and fills in as you scroll */}
        <div className="hero-stage">
          <div className="relative z-10 flex justify-center px-5">
            <HeroDash />
          </div>
        </div>

        <Clients />

        <WhatIs />

        <FeatureCards />

        <Integrations />

        <ToolsRise />

        <ProductTabs />

        <CommandCenter />

        <FourBrains />

        <StatsReveal />

        {/* Dotted world map: Mellox work flowing between cities in real time */}
        <GlobalMap />

        {/* New capabilities: reuses the pricing page design tokens through the .px wrapper */}
        <div className="px">
          <PricingReveal />
        </div>

        <Testimonials />

        <FaqSplit />
      </main>

      <Footer />
    </div>
  );
}
