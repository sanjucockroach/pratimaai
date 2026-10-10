import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { MetaFunction } from "react-router";
import { Link } from "react-router";
import { ContactActions } from "~/components/ContactActions";
import { siteConfig } from "~/content/site";

export const meta: MetaFunction = () => [
  { title: "Prashanth — CEO & Founder | PRATIMA AI" },
  {
    name: "description",
    content:
      "Prashanth is the Chief Executive Officer & Founder at PRATIMA AI, leading company strategy, agency vision, applied AI operations, and strategic client partnerships across India.",
  },
  { property: "og:title", content: "Prashanth — CEO & Founder | PRATIMA AI" },
  {
    property: "og:description",
    content:
      "Prashanth is the Chief Executive Officer & Founder at PRATIMA AI, leading company strategy, agency vision, and applied AI operations.",
  },
  { property: "og:image", content: `${siteConfig.siteUrl}/assets/prashanth.jpg` },
  { property: "og:url", content: `${siteConfig.siteUrl}/about/ceo` },
  { property: "og:type", content: "profile" },
  { name: "twitter:card", content: "summary_large_image" },
  { tagName: "link", rel: "canonical", href: `${siteConfig.siteUrl}/about/ceo` },
];

export default function CeoProfileRoute() {
  const ceoSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteConfig.siteUrl}/about/ceo#person`,
    "name": "Prashanth",
    "jobTitle": "CEO & Founder",
    "description": "Chief Executive Officer & Founder at PRATIMA AI.",
    "worksFor": {
      "@type": "Organization",
      "name": "PRATIMA AI",
      "url": siteConfig.siteUrl,
    },
    "email": "prashanth@pratimaai.com",
    "sameAs": ["https://www.linkedin.com/company/pratima-ai"],
    "url": `${siteConfig.siteUrl}/about/ceo`,
    "image": `${siteConfig.siteUrl}/assets/prashanth.jpg`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ceoSchema) }}
      />
      <main className="w-full min-h-screen bg-[#090909] text-white pt-28 pb-20 font-sans">
        <div className="w-[var(--content)] max-w-5xl mx-auto px-4 sm:px-6">
          {/* Back link */}
          <Link
            to="/about"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#ffbe4a] hover:underline mb-12"
          >
            <ArrowLeft size={16} /> Back to About Team
          </Link>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* Image Card */}
            <div className="md:col-span-5 relative rounded-2xl overflow-hidden bg-white/5 border border-white/10">
              <div className="aspect-[4/5] w-full">
                <img
                  src="/assets/prashanth.jpg"
                  alt="Prashanth — CEO & Founder at PRATIMA AI"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="p-6 bg-[#111111] border-t border-white/10">
                <span className="inline-block px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-[#ffbe4a] text-[#090909] mb-2">
                  CEO & Founder
                </span>
                <h1 className="text-2xl sm:text-3xl font-bold text-white">Prashanth</h1>
                <p className="text-xs text-white/60 mt-1">PRATIMA AI Executive Leadership</p>

                <div className="mt-4 flex flex-col gap-2">
                  <a
                    href="mailto:prashanth@pratimaai.com"
                    className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-white/80 hover:text-[#ffbe4a] hover:underline"
                  >
                    prashanth@pratimaai.com
                  </a>
                  <a
                    href="https://www.linkedin.com/company/pratima-ai"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#ffbe4a] hover:underline"
                  >
                    Connect on LinkedIn <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            </div>

            {/* Profile Bio Details */}
            <div className="md:col-span-7 flex flex-col justify-between">
              <div>
                <p className="text-[#ffbe4a] text-xs font-mono uppercase tracking-[0.2em] mb-3">
                  Leadership Profile
                </p>
                <h2 className="text-3xl sm:text-5xl font-light tracking-tight text-white mb-6 leading-tight">
                  Prashanth
                </h2>
                <p className="text-lg font-medium text-white/90 mb-6">
                  Chief Executive Officer & Founder at PRATIMA AI
                </p>

                <div className="space-y-4 text-white/70 text-sm sm:text-base leading-relaxed border-t border-white/10 pt-6">
                  <p>
                    Prashanth leads PRATIMA AI as CEO & Founder, shaping the organization’s operating methodology across applied intelligence, custom software engineering, and institutional learning platforms.
                  </p>
                  <p>
                    Under his leadership, PRATIMA AI operates on the core conviction that one unified engineering team should own the complete system vision — connecting real operational workflows to robust, maintainable AI software without fragmented vendor handoffs.
                  </p>
                </div>
              </div>

              <div className="mt-10 p-6 rounded-2xl bg-white/[0.03] border border-white/10">
                <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-2">
                  Leadership Focus
                </h3>
                <ul className="text-xs sm:text-sm text-white/70 space-y-2 list-disc list-inside">
                  <li>Enterprise AI opportunity & workflow strategy</li>
                  <li>Client agency growth & strategic partnerships</li>
                  <li>System definition & long-term maintainability guarantees</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-20 pt-12 border-t border-white/10">
            <h2 className="text-2xl font-light text-white mb-6">Discuss a partnership with PRATIMA AI</h2>
            <ContactActions compact />
          </div>
        </div>
      </main>
    </>
  );
}
