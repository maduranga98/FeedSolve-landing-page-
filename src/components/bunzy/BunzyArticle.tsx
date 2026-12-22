import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { JsonLdScript } from "@/components/JsonLd";
import { breadcrumbJsonLd, SITE_URL } from "@/lib/seo";
import { OG_IMAGE_URL } from "@/lib/seo/site";
import type { Post } from "@/lib/bunzy/blog";
import s from "./bunzy.module.css";

/** Pandoc-style anchors: `## Heading {#slug}` -> <h2 id="slug">Heading</h2>. */
type MdNode = { type: string; value?: string; children?: MdNode[]; data?: Record<string, unknown> };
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
  return (
    <main className={s.wrap}>
      {/* seo.jsonLd already carries BlogPosting (+ FAQPage when there is a FAQ). */}
      <JsonLdScript data={post.seo.jsonLd} />
      <JsonLdScript
        data={breadcrumbJsonLd([
          { name: "Home", url: `${SITE_URL}/` },
          { name: "Blog", url: `${SITE_URL}/blog/` },
          { name: post.title, url: post.seo.canonicalUrl },
        ])}
      />
      <article lang={post.language} data-cms="bunzy">
        <p>
          <Link href="/blog/">← Blog</Link>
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

/** Posts that appear on the /blog hub (server-rendered links keep them crawlable). */
export function BunzyHubList({ posts }: { posts: { slug: string; title: string; excerpt: string }[] }) {
  if (posts.length === 0) return null;
  return (
    <section className={s.hubList} aria-label="Latest articles">
      <ul>
        {posts.map((p) => (
          <li key={p.slug}>
            <Link href={`/blog/${p.slug}/`}>{p.title}</Link>
            <p className={s.muted}>{p.excerpt}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
