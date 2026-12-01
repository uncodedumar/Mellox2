import "./feature-cards.css";
import AudienceToggle from "./AudienceToggle";

const cards: { n: string; title: string; text: string; img: string; tone: string; w: number; h: number }[] = [
  {
    n: "01",
    title: "Learns your brand",
    text: "Brand DNA reads your site and socials once, then writes in your voice, colours and style every time.",
    img: "01",
    tone: "sky",
    w: 470,
    h: 745,
  },
  {
    n: "02",
    title: "Creates every post",
    text: "Videos, pictures, carousels, blogs and ads, drafted by Mox and ready for you to approve.",
    img: "02",
    tone: "lime",
    w: 465,
    h: 725,
  },
  {
    n: "03",
    title: "Publishes natively",
    text: "Posts go straight to Instagram, LinkedIn, TikTok, YouTube and X, scheduled on one calendar.",
    img: "03",
    tone: "peach",
    w: 790,
    h: 900,
  },
  {
    n: "04",
    title: "Replies for you",
    text: "Answers comments and messages automatically in your brand voice, and shows every reply it sent.",
    img: "04",
    tone: "mint",
    w: 593,
    h: 900,
  },
  {
    n: "05",
    title: "Gets you recommended",
    text: "AI Visibility tracks how ChatGPT, Gemini, Claude and Perplexity talk about you, and what to fix.",
    img: "05-jump",
    tone: "lilac",
    w: 512,
    h: 700,
  },
  {
    n: "06",
    title: "Works while you sleep",
    text: "Autopilot plans, makes and posts every week. You just say yes.",
    img: "06",
    tone: "green",
    w: 570,
    h: 673,
  },
];

/** The product in six cards: a Mox pose on a soft gradient, with a frosted text panel at the bottom. */
export default function FeatureCards() {
  return (
    <section id="features" aria-label="What Mellox does" className="fc relative z-[1]">
      <div className="fc-inner">
        <AudienceToggle />

        <ul className="fc-grid">
          {cards.map((c, i) => (
            <li key={c.n} className={`fc-card tone-${c.tone}`} style={{ "--d": `${i * -1.1}s` } as React.CSSProperties}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="fc-mox" src={`/Home/mox/${c.img}.webp`} alt="" width={c.w} height={c.h} loading="lazy" />
              <div className="fc-panel">
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
