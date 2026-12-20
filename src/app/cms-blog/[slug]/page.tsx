import type { Metadata } from "next";
import Image from "next/image";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { getAllPosts, getPost, withPlaceholder } from "../lib/blog";
import { BASE, EmptyState } from "../PostList";
import s from "../blog.module.css";
import { JsonLdScript } from "@/components/JsonLd";
import { breadcrumbJsonLd, SITE_URL } from "@/lib/seo";

// Bunzy emits canonicals under its own base path (/blog/...). Until this route
// is moved to /blog, canonical must be the URL that actually exists.
const canonicalFor = (slug: string) => `${SITE_URL}${BASE}/${slug}/`;

// Site is a static export: render once at build time (a live revalidate=0 would make the route dynamic).
export const dynamic = "force-static";

export const dynamicParams = false;

export async function generateStaticParams() {
  return withPlaceholder((await getAllPosts()).map((p) => ({ slug: p.slug })), { slug: "_" });
}

/** Pandoc-style anchors: `## Heading {#slug}` -> <h2 id="slug">Heading</h2>. */
type MdNode = { type: string; value?: string; depth?: number; children?: MdNode[]; data?: Record<string, unknown> };
const ANCHOR = /\s*\{#([A-Za-z0-9_-]+)\}\s*$/;

function remarkHeadingId() {
  return (tree: MdNode) => {
    for (const node of tree.children ?? []) {
      if (node.type !== "heading" || !node.children?.length) continue;
      const last = node.children[node.children.length - 1];
      if (last.type !== "text" || !last.value) continue;
      const m = ANCHOR.exec(last.value);
      if (!m) continue;
      last.value = last.value.slice(0, m.index);
      node.data = { ...node.data, hProperties: { ...(node.data?.hProperties as object), id: m[1] } };
    }
  };
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const post = await getPost((await params).slug);
  if (!post) return { title: "Post not found", robots: { index: false } };
  const { seo } = post;
  return {
    title: seo.metaTitle,
    description: seo.metaDescription,
    alternates: { canonical: canonicalFor(post.slug) },
    openGraph: {
      type: "article",
      title: seo.metaTitle,
      description: seo.metaDescription,
      url: canonicalFor(post.slug),
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      ...(seo.ogImage ? { images: [seo.ogImage] } : {}),
    },
    twitter: {
      card: seo.ogImage ? "summary_large_image" : "summary",
      title: seo.metaTitle,
      description: seo.metaDescription,
      ...(seo.ogImage ? { images: [seo.ogImage] } : {}),
    },
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const post = await getPost((await params).slug);
  if (!post) return <EmptyState />; // placeholder route only (dynamicParams = false blocks real unknown slugs)

  return (
    <main className={s.wrap}>
      <script
        type="application/ld+json"
        // Escape "<" so a "</script>" inside CMS text cannot break out of the tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(post.seo.jsonLd).replace(/</g, "\\u003c") }}
      />
      <JsonLdScript
        data={breadcrumbJsonLd([
          { name: "Home", url: `${SITE_URL}/` },
          { name: "Blog", url: `${SITE_URL}${BASE}/` },
          { name: post.title, url: canonicalFor(post.slug) },
        ])}
      />
      <article lang={post.language}>
        <p>
          <a href={`${BASE}/`}>← Blog</a>
        </p>
        <h1>{post.title}</h1>
        <p className={s.muted}>
          {post.author.link ? <a href={post.author.link}>{post.author.name}</a> : post.author.name} ·{" "}
          <time dateTime={post.publishedAt}>
            {new Date(post.publishedAt).toLocaleDateString(post.language, { dateStyle: "long" })}
          </time>{" "}
          · {post.readingMinutes} min
        </p>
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
        <div className={s.prose}>
          <ReactMarkdown remarkPlugins={[remarkGfm, remarkHeadingId]}>{post.markdown}</ReactMarkdown>
        </div>
        {post.faq.length > 0 && (
          <section className={s.prose}>
            <h2>{post.labels.faq}</h2>
            {post.faq.map((f, i) => (
              <details key={i}>
                <summary>{f.question}</summary>
                <p>{f.answer}</p>
              </details>
            ))}
          </section>
        )}
      </article>
    </main>
  );
}
