import type { PostMeta } from "./types";

export function searchPosts(posts: PostMeta[], query: string): PostMeta[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return posts.filter((p) => {
    const haystack = [
      p.title,
      p.description,
      p.category ?? "",
      ...(p.tags ?? []),
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  });
}