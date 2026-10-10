import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { MetaFunction } from "react-router";
import { Link } from "react-router";
import { ContactActions } from "~/components/ContactActions";
import { siteConfig } from "~/content/site";

export const meta: MetaFunction = () => [
  { title: "M Sanjeeva Reddy — Chief Technology Officer (CTO) | PRATIMA AI" },
  {
    name: "description",
    content:
      "M Sanjeeva Reddy is the Chief Technology Officer (CTO) at PRATIMA AI, architecting AI agent infrastructure, custom software engineering, and enterprise platform scale. Connect on LinkedIn: https://www.linkedin.com/in/sanjeeva-reddy-ai/",
  },
  { property: "og:title", content: "M Sanjeeva Reddy — Chief Technology Officer (CTO) | PRATIMA AI" },
  {
    property: "og:description",
    content:
      "M Sanjeeva Reddy is the Chief Technology Officer (CTO) at PRATIMA AI, leading AI agent architecture and custom software systems.",
  },
  { property: "og:image", content: `${siteConfig.siteUrl}/assets/sanjeeva.png` },
  { property: "og:url", content: `${siteConfig.siteUrl}/about/cto` },
  { property: "og:type", content: "profile" },
  { name: "twitter:card", content: "summary_large_image" },
  { tagName: "link", rel: "canonical", href: `${siteConfig.siteUrl}/about/cto` },
];

export default function CtoProfileRoute() {
  const ctoSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteConfig.siteUrl}/about/cto#person`,
    "name": "M Sanjeeva Reddy",
    "alternateName": ["Sanjeeva Reddy", "M. Sanjeeva Reddy"],
    "jobTitle": "Chief Technology Officer",
    "description": "Chief Technology Officer (CTO) at PRATIMA AI.",
    "worksFor": {
      "@type": "Organization",
      "name": "PRATIMA AI",
      "url": siteConfig.siteUrl,
    },
    "email": "sanjeevareddy@pratimaai.com",
    "sameAs": ["https://www.linkedin.com/in/sanjeeva-reddy-ai/"],
    "url": "https://www.linkedin.com/in/sanjeeva-reddy-ai/",
    "image": `${siteConfig.siteUrl}/assets/sanjeeva.png`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ctoSchema) }}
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
                  src="/assets/sanjeeva.png"
                  alt="M Sanjeeva Reddy — Chief Technology Officer (CTO) at PRATIMA AI"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="p-6 bg-[#111111] border-t border-white/10">
                <span className="inline-block px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-[#ffbe4a] text-[#090909] mb-2">
                  CTO
                </span>
                <h1 className="text-2xl sm:text-3xl font-bold text-white">M Sanjeeva Reddy</h1>
                <p className="text-xs text-white/60 mt-1">Chief Technology Officer (CTO) at PRATIMA AI</p>

                <div className="mt-4 flex flex-col gap-2">
                  <a
                    href="mailto:sanjeevareddy@pratimaai.com"
                    className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-white/80 hover:text-[#ffbe4a] hover:underline"
                  >
                    sanjeevareddy@pratimaai.com
                  </a>
                  <a
                    href="https://www.linkedin.com/in/sanjeeva-reddy-ai/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#ffbe4a] hover:underline"
                  >
                    View LinkedIn Profile <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            </div>

            {/* Profile Bio Details */}
            <div className="md:col-span-7 flex flex-col justify-between">
              <div>
                <p className="text-[#ffbe4a] text-xs font-mono uppercase tracking-[0.2em] mb-3">
                  Executive Engineering Profile
                </p>
                <h2 className="text-3xl sm:text-5xl font-light tracking-tight text-white mb-6 leading-tight">
                  M Sanjeeva Reddy
                </h2>
                <p className="text-lg font-medium text-white/90 mb-6">
                  Chief Technology Officer (CTO) at PRATIMA AI
                </p>

                <div className="space-y-4 text-white/70 text-sm sm:text-base leading-relaxed border-t border-white/10 pt-6">
                  <p>
                    M Sanjeeva Reddy serves as Chief Technology Officer (CTO) at PRATIMA AI, directing technical architecture, AI agent infrastructure, and enterprise software engineering.
                  </p>
                  <p>
                    He oversees the development of PRATIMA AI’s core technology stack — connecting custom web systems, intelligent automation pipelines, adaptive learning engines, and secure data workflows.
                  </p>
                </div>
              </div>

              <div className="mt-10 p-6 rounded-2xl bg-white/[0.03] border border-white/10">
                <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-2">
                  Technical Leadership Focus
                </h3>
                <ul className="text-xs sm:text-sm text-white/70 space-y-2 list-disc list-inside">
                  <li>AI agent orchestration & autonomous workflow pipelines</li>
                  <li>Strict TypeScript & modern React / Vite platform engineering</li>
                  <li>Adaptive LMS engines & integrated enterprise CRM portals</li>
                  <li>Security, Web Crypto API verification & cloud infrastructure</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-20 pt-12 border-t border-white/10">
            <h2 className="text-2xl font-light text-white mb-6">Discuss a technical requirement with PRATIMA AI</h2>
            <ContactActions compact />
          </div>
        </div>
      </main>
    </>
  );
}
