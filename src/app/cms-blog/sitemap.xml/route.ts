import { SITE_URL } from "@/lib/seo/site";
import { getAllPosts } from "../lib/blog";

// Site is a static export: render once at build time.
export const dynamic = "force-static";

const esc = (v: string) => v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export async function GET() {
  const posts = await getAllPosts();
  const urls = [
    `<url><loc>${SITE_URL}/cms-blog/</loc></url>`,
    ...posts.map(
      (p) => `<url><loc>${esc(`${SITE_URL}/cms-blog/${p.slug}/`)}</loc><lastmod>${esc(p.updatedAt)}</lastmod></url>`,
    ),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
