import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { generatePageMetadata, landingBreadcrumb, SITE_URL } from "@/lib/seo";
import { templates, templatePath } from "@/data/templates";
import "./templates.css";

export const metadata = generatePageMetadata({
  title: "Complaint and Feedback Form Templates",
  description: "Form templates for complaints, suggestions, maintenance requests and feedback, each with the fields to ask and a CSV download.",
  path: "/templates/",
});

export default function TemplatesHub() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(landingBreadcrumb("Templates", `${SITE_URL}/templates/`)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            itemListElement: templates.map((t, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: t.name,
              url: `${SITE_URL}${templatePath(t.slug)}`,
            })),
          }),
        }}
      />
      <Navbar variant="blog" />
      <main id="main-content" className="tpl">
        <div className="tpl-wrap">
          <h1>Complaint and feedback form templates</h1>
          <p>Pick a template to see which fields to ask, download the columns as a CSV, or run it as an online form with a tracking code.</p>
          <div className="tpl-grid">
            {templates.map((t) => (
              <Link key={t.slug} href={templatePath(t.slug)} className="tpl-card">
                <h2>{t.name}</h2>
                <p>{t.fields.length} fields, CSV download</p>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer variant="blog" />
    </>
  );
}
