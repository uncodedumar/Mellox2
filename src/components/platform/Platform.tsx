import Link from "next/link";
import Mox from "@/components/mox/Mox";
import { COMING_SOON, PILLARS, type Pillar } from "@/lib/platform";
import Finale from "./Finale";
import PlatformFlow from "./PlatformFlow";
import PlatformReveal from "./PlatformReveal";
import "./platform.css";

function Badge({ p }: { p: Pillar }) {
  return p.badge ? <span className="pf-badge">{p.badge}</span> : null;
}

/** The order a brand moves through Mellox: understand, create, run, publish, get cited, measure. */
const FLOW = ["brain", "studio", "campaigns", "autopilot", "chat", "publishing", "team", "experiments", "visibility", "analytics"];
const STEPS = FLOW.map((id) => PILLARS.find((p) => p.id === id)).filter((p): p is Pillar => Boolean(p));

/** Home page: every area of Mellox as one connected timeline, ending in what the brand gets out of it. */
export function PlatformGrid() {
  return (
    <section id="platform" className="pf" aria-labelledby="pf-title">
      <PlatformReveal />
      {/* Desktop with motion: the pinned, scroll-driven flow. Everyone else: the static timeline below. */}
      <PlatformFlow />
      <div className="pf-inner pf-static">
        <div className="pf-label" data-reveal>
          <Mox pose="visor" height={34} decorative className="pf-visor" />
          <span>EVERYTHING IN ONE PLATFORM</span>
        </div>
        <div className="pf-rule" data-reveal />
        <div className="pf-head">
          <h2 id="pf-title" data-reveal>
            One flow for your whole marketing.
          </h2>
          <p data-reveal style={{ transitionDelay: "120ms" }}>
            Understand your brand, make the content, publish it, get recommended by AI, and see what worked. Ten connected steps, no stitched-together tabs.
          </p>
        </div>

        <ol className="pf-line">
          {STEPS.map((p, i) => {
            const Icon = p.icon;
            const next = STEPS[i + 1];
            return (
              <li
                key={p.id}
                className={`pf-step${i % 2 ? " pf-step-l" : ""}`}
                style={{ ["--pc" as string]: p.color, ["--pn" as string]: next ? next.color : p.color }}
                data-reveal
              >
                <span className="pf-dot">
                  <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <div className="pf-step-body">
                  <span className="pf-step-no">{String(i + 1).padStart(2, "0")}</span>
                  <h3>
                    {p.title} <Badge p={p} />
                  </h3>
                  <p className="pf-tag">{p.tagline}</p>
                  <p className="pf-step-text">{p.text}</p>
                  <p className="pf-step-feats">
                    {p.features.slice(0, 4).map((f) => (
                      <span key={f.title}>{f.title}</span>
                    ))}
                  </p>
                  <Link href={p.href} className="pf-link">
                    Explore {p.title} <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </li>
            );
          })}
          <li className="pf-step pf-step-end" aria-hidden="true">
            <span className="pf-dot pf-dot-end" />
          </li>
        </ol>

        <Finale />

        <p className="pf-soon-line" data-reveal>
          <span className="pf-soon">
            <COMING_SOON.icon size={15} aria-hidden="true" /> Coming soon: {COMING_SOON.title}
          </span>
        </p>
      </div>
      <span id="after-platform" tabIndex={-1} />
    </section>
  );
}

/** /features: one full section per area, alternating sides, with a big Mox. */
export function PlatformSections() {
  return (
    <>
      <PlatformReveal />
      {PILLARS.map((p, i) => {
        const Icon = p.icon;
        return (
          <section key={p.id} id={p.id} className="pf-sec" style={{ ["--pc" as string]: p.color }}>
            <div className="pf-inner">
              <div className={`pf-row${i % 2 ? " pf-flip" : ""}`}>
                <div className="pf-row-copy" data-reveal>
                  <div className="pf-row-head">
                    <span className="pf-icon">
                      <Icon size={24} strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <span className="pf-num">{String(i + 1).padStart(2, "0")}</span>
                    <Badge p={p} />
                  </div>
                  <h2>{p.title}</h2>
                  <p className="pf-lede">{p.text}</p>
                  <dl className="pf-feats">
                    {p.features.map((f) => (
                      <div key={f.title}>
                        <dt>{f.title}</dt>
                        <dd>{f.text}</dd>
                      </div>
                    ))}
                  </dl>
                  {!p.href.startsWith("/features#") && (
                    <Link href={p.href} className="pf-deep">
                      Learn more about {p.title} <span aria-hidden="true">→</span>
                    </Link>
                  )}
                </div>
                <div className="pf-row-art" data-reveal style={{ transitionDelay: "120ms" }}>
                  <div className="pf-stage">
                    <p className="pf-quote">{p.tagline}</p>
                    <Mox pose={p.pose} height={300} float />
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}
      <section id="coming-soon" className="pf-sec pf-soon-sec">
        <div className="pf-inner">
          <div className="pf-soon-card" data-reveal>
            <span className="pf-icon">
              <COMING_SOON.icon size={24} strokeWidth={1.7} aria-hidden="true" />
            </span>
            <div>
              <h2>
                {COMING_SOON.title} <span className="pf-badge">Coming soon</span>
              </h2>
              <p>{COMING_SOON.text}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
