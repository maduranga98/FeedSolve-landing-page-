import Image from "next/image";
import Link from "next/link";
import type { Pagination, PostSummary } from "./lib/blog";
import s from "./blog.module.css";

export const BASE = "/cms-blog";

export function PostList({
  posts,
  pagination,
  basePath = BASE,
}: {
  posts: PostSummary[];
  pagination: Pagination;
  basePath?: string;
}) {
  if (posts.length === 0) return <p className={s.muted}>No posts yet.</p>;
  return (
    <>
      <ul className={s.list}>
        {posts.map((p) => (
          <li key={p.slug} className={s.card}>
            {p.thumbnailUrl && (
              <Image src={p.thumbnailUrl} alt="" width={640} height={360} className={s.thumb} />
            )}
            <h2>
              <Link href={`${BASE}/${p.slug}/`}>{p.title}</Link>
            </h2>
            <p>{p.excerpt}</p>
            <p className={s.muted}>
              {p.author.name} · {new Date(p.publishedAt).toLocaleDateString("en", { dateStyle: "medium" })} ·{" "}
              {p.readingMinutes} min
            </p>
          </li>
        ))}
      </ul>
      {pagination.totalPages > 1 && (
        <nav className={s.pager} aria-label="Pagination">
          {pagination.page > 1 && (
            <Link href={pagination.page === 2 ? `${basePath}/` : `${basePath}/page/${pagination.page - 1}/`}>
              ← Newer
            </Link>
          )}
          {pagination.page < pagination.totalPages && (
            <Link href={`${basePath}/page/${pagination.page + 1}/`}>Older →</Link>
          )}
        </nav>
      )}
    </>
  );
}

/** Shown on the placeholder routes that exist only so an empty CMS still exports. */
export function EmptyState() {
  return (
    <main className={s.wrap}>
      <h1>Nothing here yet</h1>
      <p className={s.muted}>
        <Link href={`${BASE}/`}>Back to the blog</Link>
      </p>
    </main>
  );
}
