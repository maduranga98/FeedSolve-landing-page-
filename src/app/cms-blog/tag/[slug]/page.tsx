import type { Metadata } from "next";
import { getAllPosts, getTags, getPosts, withPlaceholder } from "../../lib/blog";
import { PostList, BASE, EmptyState } from "../../PostList";
import s from "../../blog.module.css";

// Site is a static export: render once at build time (a live revalidate=0 would make the route dynamic).
export const dynamic = "force-static";

export const dynamicParams = false;

export async function generateStaticParams() {
  return withPlaceholder((await getTags()).map((t) => ({ slug: t.tag })), { slug: "_" });
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const tag = decodeURIComponent((await params).slug);
  return { title: `Posts tagged “${tag}”`, robots: tag === "_" ? { index: false } : undefined, alternates: { canonical: `${BASE}/tag/${encodeURIComponent(tag)}/` } };
}

export default async function TagPage({ params }: { params: Promise<{ slug: string }> }) {
  const tag = decodeURIComponent((await params).slug);
  const first = await getPosts(1, 50, tag);
  if (first.data.length === 0) return <EmptyState />;
  // Tag pages show every match on one page (no per-tag pagination routes).
  const posts = first.pagination.totalPages > 1 ? await getAllPosts(tag) : first.data;
  return (
    <main className={s.wrap}>
      <h1>Tagged: {tag}</h1>
      <PostList posts={posts} pagination={{ ...first.pagination, page: 1, totalPages: 1 }} />
    </main>
  );
}
