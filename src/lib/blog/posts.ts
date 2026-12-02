import fs from "fs";
import path from "path";
import { parseFrontmatter } from "./frontmatter";
import readingTime from "reading-time";
import type { Post, PostFrontmatter, PostMeta } from "./types";
import { blogConfig } from "@/config/blog.config";

const CONTENT_DIR = path.join(process.cwd(), "src/content/blog");

function slugFromFilename(filename: string): string {
  return filename.replace(/\.mdx?$/, "");
}

function parseMeta(filename: string, raw: string): PostMeta | null {
  const { data, content } = parseFrontmatter(raw);
  const fm = data as PostFrontmatter;
  if (!fm.title || !fm.date) return null;

  const slug = fm.slug ?? slugFromFilename(filename);
  const stats = readingTime(content);
  const minutes = fm.readingTime ?? Math.max(1, Math.ceil(stats.minutes));

  return {
    ...fm,
    slug,
    readingTime: minutes,
    author: fm.author ?? blogConfig.defaultAuthor,
    tags: fm.tags ?? [],
    featured: fm.featured ?? false,
  };
}

export function getPostFilenames(): string[] {
  if (!fs.existsSync(CONTENT_DIR)) return [];
  return fs
    .readdirSync(CONTENT_DIR)
    .filter((f) => f.endsWith(".mdx") || f.endsWith(".md"));
}

export function getAllPostsMeta(): PostMeta[] {
  const files = getPostFilenames();
  const posts = files
    .map((file) => {
      const raw = fs.readFileSync(path.join(CONTENT_DIR, file), "utf8");
      return parseMeta(file, raw);
    })
    .filter((p): p is PostMeta => p !== null);

  return posts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function getPostBySlug(slug: string): Post | null {
  const files = getPostFilenames();
  for (const file of files) {
    const raw = fs.readFileSync(path.join(CONTENT_DIR, file), "utf8");
    const meta = parseMeta(file, raw);
    if (meta?.slug === slug) {
      const { content } = parseFrontmatter(raw);
      return { ...meta, content };
    }
  }
  return null;
}

export function getFeaturedPost(): PostMeta | undefined {
  return getAllPostsMeta().find((p) => p.featured);
}

export function getRelatedPosts(post: PostMeta, limit = 3): PostMeta[] {
  const all = getAllPostsMeta().filter((p) => p.slug !== post.slug);
  if (post.relatedSlugs?.length) {
    const bySlug = post.relatedSlugs
      .map((s) => all.find((p) => p.slug === s))
      .filter((p): p is PostMeta => !!p);
    if (bySlug.length >= limit) return bySlug.slice(0, limit);
  }
  const tagSet = new Set(post.tags ?? []);
  const scored = all
    .map((p) => ({
      p,
      score: (p.tags ?? []).filter((t) => tagSet.has(t)).length,
    }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || +new Date(b.p.date) - +new Date(a.p.date));

  if (scored.length >= limit) return scored.slice(0, limit).map((x) => x.p);
  const rest = all.filter((p) => !scored.some((s) => s.p.slug === p.slug));
  return [...scored.map((x) => x.p), ...rest].slice(0, limit);
}

export function paginatePosts(
  posts: PostMeta[],
  page: number,
  perPage: number
): { items: PostMeta[]; totalPages: number; page: number } {
  const totalPages = Math.max(1, Math.ceil(posts.length / perPage));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * perPage;
  return {
    items: posts.slice(start, start + perPage),
    totalPages,
    page: safePage,
  };
}

export function filterPostsByTag(posts: PostMeta[], tag: string | null): PostMeta[] {
  if (!tag) return posts;
  const normalized = tag.toLowerCase();
  return posts.filter((p) =>
    (p.tags ?? []).some((t) => t.toLowerCase() === normalized)
  );
}