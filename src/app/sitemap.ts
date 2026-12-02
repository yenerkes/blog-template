import type { MetadataRoute } from "next";
import { blogConfig } from "@/config/blog.config";
import { getAllPostsMeta } from "@/lib/blog/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPostsMeta();
  const base = blogConfig.siteUrl.replace(/\/$/, "");

  return [
    {
      url: `${base}/blog`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...posts.map((post) => ({
      url: `${base}/blog/${post.slug}`,
      lastModified: new Date(post.date),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}