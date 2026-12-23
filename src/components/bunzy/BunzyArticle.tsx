import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, ChevronRight, Clock } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { JsonLdScript } from "@/components/JsonLd";
import { ReadingProgress, TocList } from "@/app/blog/[slug]/BlogPostInteractive";
import blogData from "@/data/blog.json";
import { toPublicPost } from "@/lib/blog/public";
import { getRelatedPosts } from "@/lib/blog/related";
import { breadcrumbJsonLd, SITE_URL } from "@/lib/seo";
import { OG_IMAGE_URL } from "@/lib/seo/site";
import type { Post } from "@/lib/bunzy/blog";
import s from "./bunzy.module.css";

const localPosts = blogData.map(toPublicPost);

/** Pandoc-style anchors: `## Heading {#slug}`. */
const ANCHOR = /\s*\{#([A-Za-z0-9_-]+)\}\s*$/;

type MdNode = { type: string; value?: string; depth?: number; children?: MdNode[]; data?: Record<string, unknown> };

const textOf = (node: MdNode): string => node.value ?? (node.children ?? []).map(textOf).join("");
const slugify = (text: string) =>
  text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "");

/** Gives every top-level heading an id: its {#anchor} if present, else a slug. */
function remarkHeadingId() {
  return (tree: MdNode) => {
    for (const node of tree.children ?? []) {
      if (node.type !== "heading" || !node.children?.length) continue;
      const last = node.children[node.children.length - 1];
      const m = last.type === "text" && last.value ? ANCHOR.exec(last.value) : null;
      if (m) last.value = last.value!.slice(0, m.index);
      const id = m ? m[1] : slugify(textOf(node));
      node.data = { ...node.data, hProperties: { ...(node.data?.hProperties as object), id } };
    }
  };
}

/** Table of contents from the `##` headings, with the same ids as remarkHeadingId. */
function tableOfContents(markdown: string) {
  const prose = markdown.replace(/^(```|~~~)[\s\S]*?^\1/gm, "");
  return [...prose.matchAll(/^##[ \t]+(.+?)[ \t]*$/gm)].map(([, raw]) => {
    const anchor = ANCHOR.exec(raw);
    const label = raw
      .replace(ANCHOR, "")
      .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
      .replace(/[*`]/g, "");
    return { id: anchor ? anchor[1] : slugify(label), label };
  });
}

export function bunzyMetadata(post: Post): Metadata {
  const { seo } = post;
  // Every page needs a social image (scripts/check-seo.mjs fails the build without one).
  const image = seo.ogImage || post.thumbnailUrl || OG_IMAGE_URL;
  return {
    title: seo.metaTitle,
    description: seo.metaDescription,
    alternates: { canonical: seo.canonicalUrl },
    openGraph: {
      type: "article",
      title: seo.metaTitle,
      description: seo.metaDescription,
      url: seo.canonicalUrl,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.metaTitle,
      description: seo.metaDescription,
      images: [image],
    },
  };
}

export function BunzyArticle({ post }: { post: Post }) {
  const toc = tableOfContents(post.markdown);
  const related = getRelatedPosts(
    { id: 0, meta: { slug: `/blog/${post.slug}`, primary_keyword: post.seo.focusKeyword || post.title } },
    localPosts
  );
  const date = new Date(post.publishedAt).toLocaleDateString(post.language, { dateStyle: "medium", timeZone: "UTC" });

  return (
    <>
      {/* seo.jsonLd already carries BlogPosting (+ FAQPage when there is a FAQ). */}
      <JsonLdScript data={post.seo.jsonLd} />
      <JsonLdScript
        data={breadcrumbJsonLd([
          { name: "Home", url: `${SITE_URL}/` },
          { name: "Blog", url: `${SITE_URL}/blog/` },
          { name: post.title, url: post.seo.canonicalUrl },
        ])}
      />
      <ReadingProgress />
      <Navbar variant="blog" />

      <main id="main-content">
        <article className="article-wrap" lang={post.language} data-cms="bunzy">
          <header className="article-hero-area">
            <div className="article-breadcrumb">
              <Link href="/">Home</Link>
              <ChevronRight size={13} />
              <Link href="/blog/">Blog</Link>
              <ChevronRight size={13} />
              <span>{post.title.split(" ").slice(0, 4).join(" ")}</span>
            </div>
            <div className="article-tag-badge">{post.tags[0] ?? "Article"}</div>
            <h1 className="article-title">{post.title}</h1>
            <p className="article-subtitle">{post.excerpt}</p>
            <div className="article-meta">
              <div className="author-wrap">
                <div className="author-avatar-lg" style={{ background: "var(--teal-btn)" }}>
                  {post.author.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <div className="author-written-by">Written by</div>
                  {post.author.link ? (
                    <a href={post.author.link} className="author-name-text">{post.author.name}</a>
                  ) : (
                    <span className="author-name-text">{post.author.name}</span>
                  )}
                </div>
              </div>
              <div className="article-stats">
                <div className="article-stat">
                  <Calendar size={14} /> <time dateTime={post.publishedAt}>{date}</time>
                </div>
                <div className="article-stat"><Clock size={14} /> {post.readingMinutes} min read</div>
              </div>
            </div>
          </header>

          <div className="article-content">
            {post.thumbnailUrl && (
              <Image src={post.thumbnailUrl} alt="" width={1200} height={630} priority className={s.hero} />
            )}
            {post.keyTakeaways.length > 0 && (
              <section className={s.callout}>
                <h2>{post.labels.keyTakeaways}</h2>
                <ul>
                  {post.keyTakeaways.map((t, i) => (
                    <li key={i}>{t}</li>
                  ))}
                </ul>
              </section>
            )}
            <div className={`prose ${s.markdown}`}>
              {/* The post title is the page's only h1. */}
              <ReactMarkdown remarkPlugins={[remarkGfm, remarkHeadingId]} components={{ h1: "h2" }}>
                {post.markdown}
              </ReactMarkdown>
              {post.faq.length > 0 && (
                <section>
                  <h2>{post.labels.faq}</h2>
                  {post.faq.map((f, i) => (
                    <details key={i}>
                      <summary>{f.question}</summary>
                      <p>{f.answer}</p>
                    </details>
                  ))}
                </section>
              )}
            </div>
            <div className="article-cta-box">
              <h3>Ready to fix your feedback loop?</h3>
              <p>Set up your first complaint board in under 2 minutes. Free 7-day trial.</p>
              <a href="https://app.feedsolve.com/signup" className="btn-primary teal" target="_blank" rel="noopener noreferrer">
                Try FeedSolve Free <ArrowRight size={15} />
              </a>
            </div>
          </div>

          <aside className="article-sidebar">
            {toc.length > 0 && (
              <div className="sidebar-card">
                <div className="sidebar-card-title">In this article</div>
                <TocList items={toc} />
              </div>
            )}
            {related.length > 0 && (
              <div className="sidebar-card">
                <div className="sidebar-card-title">Related posts</div>
                {related.map((other) => (
                  <Link key={other.id} href={`${other.meta.slug}/`} className="related-post">
                    <div className="rp-body">
                      <h4>{other.meta.title}</h4>
                      <span>{other.readTime} read</span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </aside>
        </article>
      </main>

      <Footer variant="blog" />
    </>
  );
}
