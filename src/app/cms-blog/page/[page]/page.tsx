import type { Metadata } from "next";
import { getPosts, withPlaceholder } from "../../lib/blog";
import { PostList, BASE, EmptyState } from "../../PostList";
import s from "../../blog.module.css";

// Site is a static export: render once at build time (a live revalidate=0 would make the route dynamic).
export const dynamic = "force-static";

const PER_PAGE = 12;

export async function generateStaticParams() {
  const { pagination } = await getPosts(1, PER_PAGE);
  // Page 1 lives at the index route.
  return withPlaceholder(
    Array.from({ length: Math.max(0, pagination.totalPages - 1) }, (_, i) => ({ page: String(i + 2) })),
    { page: "2" },
  );
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ page: string }> }): Promise<Metadata> {
  const { page } = await params;
  return { title: `Blog – page ${page}`, robots: { index: false }, alternates: { canonical: `${BASE}/page/${page}/` } };
}

export default async function BlogPage({ params }: { params: Promise<{ page: string }> }) {
  const n = Number((await params).page);
  if (!Number.isInteger(n) || n < 2) return <EmptyState />;
  const { data, pagination } = await getPosts(n, PER_PAGE);
  if (data.length === 0) return <EmptyState />;
  return (
    <main className={s.wrap}>
      <h1>Blog</h1>
      <PostList posts={data} pagination={pagination} />
    </main>
  );
}
