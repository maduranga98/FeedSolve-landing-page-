import type { Metadata } from "next";
import { getAllPosts, getTags, getPosts, slugifyTag, withPlaceholder } from "../../lib/blog";
import { JsonLdScript } from "@/components/JsonLd";
import { breadcrumbJsonLd, SITE_URL } from "@/lib/seo";
import { PostList, BASE, EmptyState } from "../../PostList";
import s from "../../blog.module.css";

// Site is a static export: render once at build time (a live revalidate=0 would make the route dynamic).
export const dynamic = "force-static";

export const dynamicParams = false;

export async function generateStaticParams() {
  return withPlaceholder((await getTags()).map((t) => ({ slug: slugifyTag(t.tag) })), { slug: "_" });
}

async function tagName(slug: string): Promise<string> {
  const match = (await getTags()).find((t) => slugifyTag(t.tag) === slug);
  return match?.tag ?? slug;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const slug = (await params).slug;
  const tag = await tagName(slug);
  return {
    title: `Posts tagged “${tag}”`,
    robots: slug === "_" ? { index: false } : undefined,
    alternates: { canonical: `${SITE_URL}${BASE}/tag/${slug}/` },
  };
}

export default async function TagPage({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug;
  const tag = await tagName(slug);
  const first = await getPosts(1, 50, tag);
  if (first.data.length === 0) return <EmptyState />;
  // Tag pages show every match on one page (no per-tag pagination routes).
  const posts = first.pagination.totalPages > 1 ? await getAllPosts(tag) : first.data;
  return (
    <main className={s.wrap}>
      <JsonLdScript
        data={breadcrumbJsonLd([
          { name: "Home", url: `${SITE_URL}/` },
          { name: "Blog", url: `${SITE_URL}${BASE}/` },
          { name: tag, url: `${SITE_URL}${BASE}/tag/${slug}/` },
        ])}
      />
      <h1>Tagged: {tag}</h1>
      <PostList posts={posts} pagination={{ ...first.pagination, page: 1, totalPages: 1 }} />
    </main>
  );
}
