import type { Metadata } from "next";
import { getPosts, getTags, slugifyTag } from "./lib/blog";
import { PostList, BASE } from "./PostList";
import Link from "next/link";
import s from "./blog.module.css";
import { JsonLdScript } from "@/components/JsonLd";
import { breadcrumbJsonLd, SITE_URL } from "@/lib/seo";

// Site is a static export: render once at build time (a live revalidate=0 would make the route dynamic).
export const dynamic = "force-static";

export const PER_PAGE = 12;

export const metadata: Metadata = {
  title: "Blog",
  alternates: { canonical: `${BASE}/` },
};

export default async function BlogIndex() {
  const [{ data, pagination }, tags] = await Promise.all([getPosts(1, PER_PAGE), getTags()]);
  return (
    <main className={s.wrap}>
      <JsonLdScript
        data={breadcrumbJsonLd([
          { name: "Home", url: `${SITE_URL}/` },
          { name: "Blog", url: `${SITE_URL}${BASE}/` },
        ])}
      />
      <h1>Blog</h1>
      {tags.length > 0 && (
        <p className={s.tags}>
          {tags.map((t) => (
            <Link key={t.tag} href={`${BASE}/tag/${slugifyTag(t.tag)}/`}>
              {t.tag} ({t.count})
            </Link>
          ))}
        </p>
      )}
      <PostList posts={data} pagination={pagination} />
    </main>
  );
}
