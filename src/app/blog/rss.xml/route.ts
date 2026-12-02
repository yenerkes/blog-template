import { blogConfig } from "@/config/blog.config";
import { getAllPostsMeta } from "@/lib/blog/posts";

export async function GET() {
  const posts = getAllPostsMeta().slice(0, 50);
  const base = blogConfig.siteUrl.replace(/\/$/, "");

  const items = posts
    .map(
      (post) => `
    <item>
      <title><![CDATA[${post.title}]]></title>
      <link>${base}/blog/${post.slug}</link>
      <guid isPermaLink="true">${base}/blog/${post.slug}</guid>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
      <description><![CDATA[${post.description}]]></description>
    </item>`
    )
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${blogConfig.siteName} Blog</title>
    <link>${base}/blog</link>
    <description>${blogConfig.heroDescription}</description>
    ${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  });
}