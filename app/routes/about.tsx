import type { MetaFunction } from "react-router";
import { Link } from "react-router";
import { ContactActions } from "~/components/ContactActions";
import { TeamCarouselHero } from "~/components/TeamCarouselHero";
import { siteConfig } from "~/content/site";

export const meta: MetaFunction = () => [
  { title: "About Leadership & Practice | PRATIMA AI — CEO Prashanth & CTO M Sanjeeva Reddy" },
  {
    name: "description",
    content:
      "PRATIMA AI executive leadership — Founded by Prashanth (CEO & Founder) and led with M Sanjeeva Reddy (Chief Technology Officer / CTO). Connecting applied intelligence, custom software, and education systems.",
  },
  { property: "og:title", content: "About Leadership | PRATIMA AI — CEO Prashanth & CTO M Sanjeeva Reddy" },
  {
    property: "og:description",
    content:
      "PRATIMA AI executive leadership — Founded by Prashanth (CEO & Founder) and led with M Sanjeeva Reddy (Chief Technology Officer / CTO).",
  },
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

const realTeamMembers = [
  {
    name: "Prashanth",
    role: "CEO & Founder",
    image: "/assets/prashanth.jpg",
    bio: "Chief Executive Officer & Founder at PRATIMA AI. Leading company strategy, agency growth, and client intelligence partnerships.",
    linkedinUrl: "https://www.linkedin.com/company/pratima-ai",
    profileUrl: "/about/ceo",
    email: "prashanth@pratimaai.com",
  },
  {
    name: "M Sanjeeva Reddy",
    role: "CTO",
    image: "/assets/sanjeeva.png",
    bio: "Chief Technology Officer (CTO) at PRATIMA AI. Architecting AI agent infrastructure, custom software engineering, and platform scale.",
    linkedinUrl: "https://www.linkedin.com/in/sanjeeva-reddy-ai/",
    profileUrl: "/about/cto",
    email: "sanjeevareddy@pratimaai.com",
  },
  {
    name: "Riya",
    role: "CFO & HR",
    image: "/assets/riya.png",
    bio: "Chief Financial Officer & HR Director. Directing financial operations, organizational talent, and administrative practice.",
    linkedinUrl: "https://www.linkedin.com/company/pratima-ai",
    profileUrl: "#",
    email: "info@pratimaai.com",
  },
  {
    name: "Varun",
    role: "President",
    image: "/assets/varun.png",
    bio: "President of Strategic Operations. Overseeing enterprise delivery, institutional platform adoption, and client success.",
    linkedinUrl: "https://www.linkedin.com/company/pratima-ai",
    profileUrl: "#",
    email: "info@pratimaai.com",
  },
  {
    name: "Bhargavi",
    role: "Chief Accounts Officer (CAO)",
    image: "/assets/Bhargavi.png",
    bio: "Chief Accounts Officer (CAO) at PRATIMA AI. Directing financial accounting, statutory compliance, corporate reporting, and fiscal administration.",
    linkedinUrl: "https://www.linkedin.com/company/pratima-ai",
    profileUrl: "#",
    email: "info@pratimaai.com",
  },
] as const;

export default function AboutRoute() {
  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "PRATIMA AI",
    "url": `${siteConfig.siteUrl}/about`,
    "logo": `${siteConfig.siteUrl}/assets/og-pratima.png`,
    "description": "PRATIMA AI is founded by Prashanth (CEO & Founder) and led with M Sanjeeva Reddy (CTO).",
    "email": "info@pratimaai.com",
    "founder": [
      {
        "@type": "Person",
        "name": "Prashanth",
        "jobTitle": "CEO & Founder",
        "email": "prashanth@pratimaai.com",
        "worksFor": { "@type": "Organization", "name": "PRATIMA AI" },
      },
    ],
    "employee": [
      {
        "@type": "Person",
        "name": "Prashanth",
        "jobTitle": "Chief Executive Officer & Founder",
        "email": "prashanth@pratimaai.com",
      },
      {
        "@type": "Person",
        "@id": "https://pratimaai.com/#cto",
        "name": "M Sanjeeva Reddy",
        "alternateName": ["Sanjeeva Reddy", "M. Sanjeeva Reddy"],
        "jobTitle": "Chief Technology Officer",
        "email": "sanjeevareddy@pratimaai.com",
        "sameAs": ["https://www.linkedin.com/in/sanjeeva-reddy-ai/"],
        "url": "https://www.linkedin.com/in/sanjeeva-reddy-ai/",
        "worksFor": { "@type": "Organization", "name": "PRATIMA AI", "url": siteConfig.siteUrl },
      },
      {
        "@type": "Person",
        "name": "Riya",
        "jobTitle": "Chief Financial Officer & HR",
        "email": "info@pratimaai.com",
      },
      {
        "@type": "Person",
        "name": "Varun",
        "jobTitle": "President",
        "email": "info@pratimaai.com",
      },
      {
        "@type": "Person",
        "name": "Bhargavi",
        "jobTitle": "Chief Accounts Officer (CAO)",
        "email": "info@pratimaai.com",
      },
      {
        "@type": "Person",
        "name": "Sai Dhanush",
        "jobTitle": "Vice President",
        "email": "dhanush@pratimaai.com",
      },
      {
        "@type": "Person",
        "name": "Pranav",
        "jobTitle": "Engineering Team",
        "email": "pranav@pratimaai.com",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />
      <TeamCarouselHero />

      {/* Executive Leadership & Real Team Showcase Section (Directly Below Hero) */}
      <section className="bg-[#090909] text-white py-16 sm:py-24 md:py-32 border-b border-white/10" aria-labelledby="team-leadership-heading">
        <div className="w-[var(--content)] mx-auto px-4 sm:px-6">
          <div className="mb-10 sm:mb-16 border-b border-white/10 pb-6 sm:pb-8">
            <p className="text-[#ffbe4a] text-xs font-mono uppercase tracking-[0.2em] mb-2 sm:mb-3">
              Executive Leadership
            </p>
            <h2 id="team-leadership-heading" className="text-3xl sm:text-5xl md:text-6xl font-light tracking-tight text-white max-w-3xl">
              The minds & engineering behind PRATIMA AI.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 sm:gap-8">
            {realTeamMembers.map((member) => (
              <div
                key={member.name}
                className="group relative rounded-2xl bg-white/[0.03] border border-white/10 overflow-hidden hover:border-[#ffbe4a]/50 transition-all duration-300 flex flex-col justify-between"
              >
                <div className="aspect-[4/5] w-full overflow-hidden bg-white/5 relative">
                  <img
                    src={member.image}
                    alt={`${member.name} — ${member.role} at PRATIMA AI`}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-transparent to-transparent opacity-90" />
                </div>
                <div className="p-5 sm:p-6 relative z-10 -mt-12 bg-gradient-to-t from-[#090909] via-[#090909]/95 to-transparent pt-8">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2 sm:mb-3">
                    <span className="inline-block px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider bg-[#ffbe4a] text-[#090909]">
                      {member.role}
                    </span>
                    <a
                      href={member.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs text-[#ffbe4a] hover:underline font-mono"
                      aria-label={`View ${member.name}'s LinkedIn Profile`}
                    >
                      LinkedIn ↗
                    </a>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-semibold text-white group-hover:text-[#ffbe4a] transition-colors">
                    {member.profileUrl !== "#" ? (
                      <Link to={member.profileUrl} className="hover:underline flex items-center justify-between gap-1">
                        {member.name} <span className="text-xs text-[#ffbe4a] font-normal">Profile →</span>
                      </Link>
                    ) : (
                      member.name
                    )}
                  </h3>
                  <a
                    href={`mailto:${member.email}`}
                    className="text-[11px] font-mono text-white/60 hover:text-[#ffbe4a] hover:underline mt-1 block"
                    aria-label={`Email ${member.name} at ${member.email}`}
                  >
                    {member.email}
                  </a>
                  <p className="text-xs text-white/70 mt-2 leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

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
