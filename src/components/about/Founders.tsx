import { Globe } from "lucide-react";
import Image from "next/image";
import { FOUNDERS, type BioPart, type SocialKind } from "@/lib/about";
import "./founders.css";

/* The founders: a big name, a photo with an offset frame, the role, a short bio, social icons, and a recognition table.
   The second founder is mirrored. Colours come from the --mx-* tokens, so it follows light and dark. */

const ICON: Record<Exclude<SocialKind, "web">, { src: string; label: string }> = {
  linkedin: { src: "/llms/linkedin.svg", label: "LinkedIn" },
  x: { src: "/llms/x.svg", label: "X" },
  instagram: { src: "/llms/instagram.svg", label: "Instagram" },
  youtube: { src: "/llms/youtube.svg", label: "YouTube" },
  tiktok: { src: "/llms/tiktok.svg", label: "TikTok" },
  facebook: { src: "/llms/facebook.svg", label: "Facebook" },
  github: { src: "/logos/github.webp", label: "GitHub" },
};

function Bio({ parts }: { parts: BioPart[] }) {
  return (
    <p className="fp-bio">
      {parts.map((p, i) =>
        typeof p === "string" ? (
          <span key={i}>{p}</span>
        ) : (
          <a key={i} href={p.href} target="_blank" rel="noopener noreferrer">
            {p.text}
          </a>
        ),
      )}
    </p>
  );
}

export default function Founders() {
  return (
    <div className="fp-list">
      {FOUNDERS.map((f, i) => {
        const words = f.name.split(" ");
        const last = words[words.length - 1];
        const first = words.slice(0, -1).join(" ");
        return (
          <article key={f.name} className={`fp${i % 2 ? " is-flip" : ""}`} style={{ ["--accent" as string]: f.accent, ["--pw" as string]: `${f.photoSize}px` }} data-reveal>
            <div className="fp-main">
              <div className="fp-photo">
                <Image src={f.photo} alt={`${f.name}, ${f.role} of Mellox`} width={800} height={1000} sizes="(max-width: 800px) 90vw, 460px" />
              </div>

              <div className="fp-copy">
                <span className="fp-idx" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="fp-name">
                  {first} <em>{last}</em>
                </h3>
                <p className="fp-role">{f.role}</p>
                <Bio parts={f.bio} />
                {f.socials.some((x) => x.href) && (
                  <ul className="fp-social" aria-label={`${f.name} on the web`}>
                    {f.socials
                      .filter((x) => x.href)
                      .map((x) => {
                        const label = x.kind === "web" ? "AntroSys website" : `${f.name} on ${ICON[x.kind].label}`;
                        return (
                          <li key={x.kind}>
                            <a href={x.href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label} data-kind={x.kind}>
                              {x.kind === "web" ? (
                                <Globe size={20} strokeWidth={1.8} aria-hidden="true" />
                              ) : (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img src={ICON[x.kind].src} alt="" width={20} height={20} />
                              )}
                            </a>
                          </li>
                        );
                      })}
                  </ul>
                )}
              </div>
            </div>

            <div className="fp-rec">
              <div className="fp-rec-head">
                <span>Recognition</span>
                <i aria-hidden="true" />
              </div>
              <ul className="fp-awards" style={{ ["--n" as string]: f.awards.length }}>
                {f.awards.map((a, k) => (
                  <li key={a.title}>
                    <span className="fp-aidx" aria-hidden="true">
                      {String(k + 1).padStart(2, "0")}
                    </span>
                    {a.claude && (
                      <span className="fp-badge" title="Claude Partner Badge">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/llms/claude.svg" alt="" width={18} height={18} />
                        <b>Claude Partner Badge</b>
                      </span>
                    )}
                    <span className="fp-arrow" aria-hidden="true">
                      ↗
                    </span>
                    <h4>{a.title}</h4>
                    <p>{a.sub}</p>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        );
      })}
    </div>
  );
}
