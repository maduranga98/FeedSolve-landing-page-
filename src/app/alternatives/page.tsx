import { generatePageMetadata } from "@/lib/seo/metadata";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { alternatives, categoryLabels } from "@/data/alternatives";
import { ArrowRight, ChevronRight, Search } from "lucide-react";
import FaqList from "@/components/FaqList";
import { type FAQItem, generateFAQSchema } from "@/lib/seo";

const SITE_URL = "https://feedsolve.com";

export const metadata = generatePageMetadata({
  title: "Feedback Software Alternatives Compared",
  description:
    "Alternatives to Medallia, Qualtrics, Zonka, Typeform, Zendesk and more: honest guides on where FeedSolve wins and where each tool still fits.",
  path: "/alternatives/",
});

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
    {
      "@type": "ListItem",
      position: 2,
      name: "Alternatives",
      item: `${SITE_URL}/alternatives/`,
    },
  ],
};

const faqs: FAQItem[] = [
  {
    question: "Why would a small business switch from a help desk or survey tool to FeedSolve?",
    answer:
      "Help desks are usually priced per agent seat, and survey tools mostly collect responses. FeedSolve is built for complaint resolution: it collects each complaint in one place, assigns an owner and tracks it to resolution. Its plans are flat-priced with no per-agent seats.",
  },
  {
    question: "How much does FeedSolve cost compared with the alternatives?",
    answer:
      "FeedSolve costs $19, $49 or $79 per month depending on the plan, with about 20% off annual billing and no per-agent seats. Every plan starts with a free 7-day trial. Check the current price of any tool you compare, as pricing models differ.",
  },
  {
    question: "What should I check before switching complaint tools?",
    answer:
      "List how many staff, locations and monthly submissions you handle, then work out the yearly cost of each tool for that volume, including any setup fee. Check that the tool assigns an owner to each complaint and shows whether it was resolved. Our guides cover where each tool still fits.",
  },
];

export default function AlternativesHub() {
  const categories = Object.keys(categoryLabels).filter((c) =>
    alternatives.some((a) => a.category === c)
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateFAQSchema(faqs)) }}
      />
      <Navbar variant="blog" />
      <main>
        <section
          style={{ background: "var(--navy)", padding: "92px 32px 64px" }}
        >
          <div className="container">
            <div
              className="article-breadcrumb"
              style={{ color: "rgba(255,255,255,0.7)", marginBottom: 18 }}
            >
              <Link href="/" style={{ color: "rgba(255,255,255,0.8)" }}>
                Home
              </Link>
              <ChevronRight size={13} />
              <span>Alternatives</span>
            </div>
            <div
              className="section-label"
              style={{
                color: "var(--teal-text)",
                borderColor: "rgba(255,255,255,0.14)",
              }}
            >
              <Search size={13} /> Alternatives hub
            </div>
            <h1 style={{ color: "white", maxWidth: 780, marginTop: 16 }}>
              Alternatives to Popular Feedback &amp; Complaint Tools
            </h1>
            <p
              style={{
                color: "rgba(255,255,255,0.72)",
                fontSize: 18,
                lineHeight: 1.65,
                maxWidth: 760,
                marginTop: 16,
              }}
            >
              Honest, category-by-category guides for teams outgrowing - or
              priced out of - their current feedback tool. Where FeedSolve wins
              for SMB complaint resolution, where each tool still fits, and
              what to check before you switch. If you are weighing a
              single-purpose anonymous suggestion box, start with the{" "}
              <Link
                href="/alternatives/suggestion-ox/"
                style={{ color: "var(--teal-on-navy)", fontWeight: 600 }}
              >
                Suggestion Ox alternative
              </Link>{" "}
              guide.
            </p>
          </div>
        </section>

        <section style={{ padding: "70px 32px", background: "var(--bg)" }}>
          <div className="container">
            {categories.map((cat) => (
              <div key={cat} style={{ marginBottom: 48 }}>
                <h2
                  style={{
                    color: "var(--navy)",
                    fontSize: 22,
                    marginBottom: 18,
                  }}
                >
                  {categoryLabels[cat]}
                </h2>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns:
                      "repeat(auto-fill, minmax(280px, 1fr))",
                    gap: 18,
                  }}
                >
                  {alternatives
                    .filter((a) => a.category === cat)
                    .map((a) => (
                      <Link
                        key={a.slug}
                        href={`/alternatives/${a.slug}/`}
                        style={{
                          background: "white",
                          border: "1px solid var(--border)",
                          borderRadius: 16,
                          padding: 22,
                          textDecoration: "none",
                          display: "flex",
                          flexDirection: "column",
                          gap: 10,
                          boxShadow: "0 10px 28px rgba(30, 53, 87, 0.06)",
                        }}
                      >
                        <h3
                          style={{
                            color: "var(--navy)",
                            fontSize: 18,
                            margin: 0,
                          }}
                        >
                          Best {a.name} Alternative
                        </h3>
                        <p
                          style={{
                            color: "var(--text-mid)",
                            fontSize: 14,
                            lineHeight: 1.6,
                            margin: 0,
                            display: "-webkit-box",
                            WebkitLineClamp: 3,
                            WebkitBoxOrient: "vertical",
                            overflow: "hidden",
                          }}
                        >
                          {a.metaDescription}
                        </p>
                        <span
                          style={{
                            color: "var(--teal-text)",
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 6,
                            fontWeight: 700,
                            fontSize: 14,
                            marginTop: "auto",
                          }}
                        >
                          Read the guide <ArrowRight size={14} />
                        </span>
                      </Link>
                    ))}
                </div>
              </div>
            ))}

            <div
              style={{
                background: "white",
                border: "1px solid var(--border)",
                borderRadius: 16,
                padding: "24px 28px",
                marginTop: 8,
              }}
            >
              <p
                style={{
                  color: "var(--text-mid)",
                  fontSize: 15,
                  lineHeight: 1.7,
                  margin: 0,
                }}
              >
                Prefer head-to-head feature tables? See our{" "}
                <Link
                  href="/compare/"
                  style={{ color: "var(--teal-text)", fontWeight: 700 }}
                >
                  detailed comparison pages
                </Link>{" "}
                for FeedSolve vs Google Forms, Typeform, Zonka Feedback, and
                JotForm. Leaving a help desk instead? Start with the{" "}
                <Link
                  href="/alternatives/zendesk/"
                  style={{ color: "var(--teal-text)", fontWeight: 700 }}
                >
                  Zendesk alternative for complaint management
                </Link>
                .
              </p>
            </div>
          </div>
        </section>
        <section style={{ padding: "70px 32px" }}>
          <div className="container" style={{ maxWidth: 820 }}>
            <h2 style={{ color: "var(--navy)", fontSize: 22, marginBottom: 18 }}>
              Questions about switching
            </h2>
            <FaqList faqs={faqs} />
          </div>
        </section>
      </main>
      <Footer variant="blog" />
    </>
  );
}
