import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { breadcrumbJsonLd, generateFAQSchema, generateOrganizationSchema, generatePageMetadata, SITE_URL } from "@/lib/seo";
import { templates, templateCsv, templatePath, TEMPLATES_UPDATED } from "@/data/templates";
import "../templates.css";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => templates.map(({ slug }) => ({ slug }));

const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return templates.find((t) => t.slug === slug) ?? notFound();
};

export async function generateMetadata({ params }: Props) {
  const t = await find(params);
  return generatePageMetadata({ title: t.title, description: t.description, path: templatePath(t.slug) });
}

export default async function TemplatePage({ params }: Props) {
  const t = await find(params);
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: t.h1,
      description: t.description,
      url: `${SITE_URL}${templatePath(t.slug)}`,
      inLanguage: "en",
      dateModified: TEMPLATES_UPDATED,
      publisher: generateOrganizationSchema({ standalone: false }),
    },
    breadcrumbJsonLd([
      { name: "Home", url: `${SITE_URL}/` },
      { name: "Templates", url: `${SITE_URL}/templates/` },
      { name: t.name, url: `${SITE_URL}${templatePath(t.slug)}` },
    ]),
    generateFAQSchema(t.faqs.map((x) => ({ question: x.q, answer: x.a }))),
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Navbar variant="blog" />
      <main id="main-content" className="tpl">
        <article className="tpl-wrap">
          <nav className="tpl-crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link> / <Link href="/templates/">Templates</Link> / {t.name}
          </nav>
          <h1>{t.h1}</h1>
          <p>{t.intro}</p>
          <p className="tpl-date">
            By the FeedSolve team. Last updated <time dateTime={TEMPLATES_UPDATED}>13 December 2026</time>.
          </p>

          <h2>{t.question}</h2>
          <p>{t.answer}</p>

          <h2>{t.name}: fields to include</h2>
          <div className="tpl-card">
            {t.fields.map((x) => (
              <div key={x.label} className="tpl-field">
                <strong>{x.label}{x.required ? " (required)" : ""}</strong>
                <span>{x.hint}</span>
              </div>
            ))}
          </div>
          <div className="tpl-actions">
            <a className="btn-outline" href={templateCsv(t)} download={`${t.slug}-template.csv`}>Download CSV columns</a>
          </div>

          <h2>Filled example</h2>
          <p className="tpl-date">Sample values for illustration only.</p>
          <dl className="tpl-card">
            {t.fields.map((x, i) => (
              <div key={x.label} className="tpl-field">
                <dt><strong>{x.label}</strong></dt>
                <dd>{t.example[i]}</dd>
              </div>
            ))}
          </dl>

          <h2>Tips for using it</h2>
          <ul className="tpl-tips">
            {t.tips.map((x) => <li key={x}>{x}</li>)}
          </ul>

          <h2>Run it online with FeedSolve</h2>
          <p>
            Share a link or QR code. People submit without logging in, choosing a category and describing the issue, with
            contact details optional. Each submission gets a tracking code and your team works it to resolution.{" "}
            <Link className="tpl-link" href={t.product.href}>{t.product.label}</Link>
          </p>
          {t.guide && (
            <p><Link className="tpl-link" href={t.guide.href}>{t.guide.label}</Link></p>
          )}
          <div className="tpl-actions">
            <Link className="btn-primary teal" href="/pricing/">See plans and free trial</Link>
          </div>

          <h2>Questions</h2>
          {t.faqs.map((x) => (
            <details key={x.q}>
              <summary>{x.q}</summary>
              <p>{x.a}</p>
            </details>
          ))}

          <h2>More templates</h2>
          <ul className="tpl-tips">
            {templates.filter((o) => o.slug !== t.slug).map((o) => (
              <li key={o.slug}><Link className="tpl-link" href={templatePath(o.slug)}>{o.name}</Link></li>
            ))}
          </ul>
        </article>
      </main>
      <Footer variant="blog" />
    </>
  );
}
