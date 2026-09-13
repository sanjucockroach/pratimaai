import type { MetaFunction } from "react-router";
import { ContactActions } from "~/components/ContactActions";
import { TeamCarouselHero } from "~/components/TeamCarouselHero";
import { siteConfig } from "~/content/site";

export const meta: MetaFunction = () => [
  { title: "About | PRATIMA AI" },
  { name: "description", content: "Why PRATIMA AI connects intelligence, software and learning as one practice." },
  { property: "og:title", content: "About | PRATIMA AI" },
  { property: "og:description", content: "Why PRATIMA AI connects intelligence, software and learning as one practice." },
  { property: "og:image", content: `${siteConfig.siteUrl}/assets/og-pratima.png` },
  { property: "og:url", content: `${siteConfig.siteUrl}/about` },
  { property: "og:type", content: "website" },
  { name: "twitter:card", content: "summary_large_image" },
  { tagName: "link", rel: "canonical", href: `${siteConfig.siteUrl}/about` },
];

const principles = [
  ["Start with the work", "Technology is a response to a real operating or learning need, not the opening assumption."],
  ["Make the connection visible", "If a system can't explain its own answer, we don't consider it finished."],
  ["Build for operation", "A release matters when the organisation can use, support and improve it."],
  ["Keep people responsible", "AI can assist decisions and work. Human judgement and accountability remain part of the system."],
] as const;

export default function AboutRoute() {
  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "About PRATIMA AI",
    "url": `${siteConfig.siteUrl}/about`,
    "mainEntity": {
      "@type": "Organization",
      "name": "PRATIMA AI",
      "url": siteConfig.siteUrl,
      "logo": `${siteConfig.siteUrl}/assets/og-pratima.png`,
      "founder": [
        {
          "@type": "Person",
          "name": "Prashanth",
          "jobTitle": "CEO & Founder",
          "worksFor": { "@type": "Organization", "name": "PRATIMA AI" }
        },
        {
          "@type": "Person",
          "name": "Sanjeeva Reddy",
          "jobTitle": "CTO",
          "worksFor": { "@type": "Organization", "name": "PRATIMA AI" }
        }
      ],
      "employee": [
        { "@type": "Person", "name": "Prashanth", "jobTitle": "CEO & Founder" },
        { "@type": "Person", "name": "Sanjeeva Reddy", "jobTitle": "CTO" },
        { "@type": "Person", "name": "Riya", "jobTitle": "CFO & HR" },
        { "@type": "Person", "name": "Varun", "jobTitle": "President" },
        { "@type": "Person", "name": "Sai Dhanush", "jobTitle": "Vice President" }
      ]
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(aboutSchema).replace(/</g, "\\u003c"),
        }}
      />
      <TeamCarouselHero />

      <section className="about-statement">
        <div>
          <p className="utility-label">Connecting dots</p>
          <h2>The logo is an operating idea, not a decoration.</h2>
        </div>
        <div>
          <p>PRATIMA AI works across applied intelligence, software and education.</p>
          <p>The connection is a shared method: understand the people and work, define the system, build it clearly and remain available after release.</p>
        </div>
      </section>

      <section id="principles" className="principles" aria-labelledby="principles-heading">
        <div className="principles__heading"><p className="utility-label utility-label--light">Operating principles</p><h2 id="principles-heading">The discipline behind the connection.</h2></div>
        <div className="principles-list">
          {principles.map(([title, detail], index) => (
            <article key={title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{detail}</p></article>
          ))}
        </div>
      </section>

      <section className="closing-contact">
        <div><p className="utility-label">Talk with us</p><h2>Start with a useful question.</h2></div>
        <div><p>We can help clarify whether the work needs AI, software, education technology or a connection between them.</p><ContactActions compact /></div>
      </section>
    </>
  );
}
