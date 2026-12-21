import type { PostSummary } from "./blog";
import type { HubPost } from "@/app/blog/BlogHubClient";

const CATEGORY_IDS = ["operations", "qr", "guides", "product", "comparison"] as const;

/** Maps a Bunzy CMS post to the card shape the blog hub grid renders. */
export function toHubPost(post: PostSummary, index: number): HubPost {
  const tags = post.tags.map((t) => t.toLowerCase());
  return {
    id: 1000 + index, // never collides with the numeric ids in blog.json
    title: post.title,
    slug: `/blog/${post.slug}`,
    description: post.excerpt,
    datePublished: post.publishedAt.slice(0, 10),
    cat: CATEGORY_IDS.find((c) => tags.includes(c)) ?? "guides",
    tagLabel: post.tags[0] ?? "Article",
    author: post.author.name,
    readTime: `${post.readingMinutes} min`,
  };
}
