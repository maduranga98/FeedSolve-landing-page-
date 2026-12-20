import "server-only";

/**
 * Bunzy blog API client. Server-only: the API key never reaches the browser.
 * Because the site is a static export, these calls run at build time.
 */

/** Live-fetch (revalidate 0) is not possible on a static export; routes use dynamic = "force-static" and read the CMS at build time. */
export const revalidate = 0;

export type Author = { name: string; avatarUrl?: string; link?: string };

export type PostSummary = {
  slug: string;
  title: string;
  excerpt: string;
  tags: string[];
  readingMinutes: number;
  thumbnailUrl?: string;
  author: Author;
  publishedAt: string;
  updatedAt: string;
};

export type Post = PostSummary & {
  markdown: string;
  language: string;
  keyTakeaways: string[];
  faq: { question: string; answer: string }[];
  labels: { keyTakeaways: string; faq: string };
  seo: {
    metaTitle: string;
    metaDescription: string;
    canonicalUrl: string;
    ogImage?: string;
    focusKeyword?: string;
    jsonLd: Record<string, unknown>;
  };
};

/** The API rejects limit > 50 (400). */
const MAX_LIMIT = 50;

export type Pagination = { page: number; limit: number; total: number; totalPages: number };
export type PostsPage = { data: PostSummary[]; pagination: Pagination };
export type TagCount = { tag: string; count: number };

function config() {
  const key = process.env.BUNZY_BLOG_API_KEY;
  const base = process.env.BUNZY_BLOG_API_URL ?? "https://app.bunzy.io";
  if (!key) throw new Error("BUNZY_BLOG_API_KEY is not set");
  return { key, url: `${base.replace(/\/$/, "")}/api/v1` };
}

async function request(path: string): Promise<Response> {
  const { key, url } = config();
  return fetch(`${url}${path}`, {
    headers: { Authorization: `Bearer ${key}`, Accept: "application/json" },
    cache: "no-store",
  });
}

async function json<T>(res: Response, what: string): Promise<T> {
  if (!res.ok) {
    let detail = "";
    try {
      detail = ((await res.json()) as { error?: { message?: string } }).error?.message ?? "";
    } catch {}
    throw new Error(`Bunzy ${what} failed (${res.status}) ${detail}`.trim());
  }
  return (await res.json()) as T;
}

export async function getPosts(page = 1, limit = 12, tag?: string): Promise<PostsPage> {
  const q = new URLSearchParams({ page: String(page), limit: String(limit) });
  if (tag) q.set("tag", tag);
  return json<PostsPage>(await request(`/posts?${q}`), "getPosts");
}

/** Returns null when the slug does not exist (404). */
export async function getPost(slug: string): Promise<Post | null> {
  const res = await request(`/posts/${encodeURIComponent(slug)}`);
  if (res.status === 404) return null;
  return json<Post>(res, "getPost");
}

export async function getTags(): Promise<TagCount[]> {
  return json<TagCount[]>(await request("/tags"), "getTags");
}

/** Every published post summary, following pagination. */
export async function getAllPosts(tag?: string): Promise<PostSummary[]> {
  const out: PostSummary[] = [];
  for (let page = 1; ; page++) {
    const res = await getPosts(page, MAX_LIMIT, tag);
    out.push(...res.data);
    if (page >= res.pagination.totalPages) return out;
  }
}

/**
 * `output: "export"` rejects an empty generateStaticParams(), which is what an
 * empty CMS produces. Fall back to one placeholder param; its page 404s.
 */
export function withPlaceholder<T>(params: T[], placeholder: T): T[] {
  return params.length > 0 ? params : [placeholder];
}

/** URL-safe tag slug ("complaint management software" -> "complaint-management-software"). */
export const slugifyTag = (tag: string) =>
  tag.toLowerCase().normalize("NFKD").replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-+|-+$/g, "") || "tag";
