import type { PostMeta } from "./types";

export type TagCount = { tag: string; count: number };

export function collectTags(posts: PostMeta[]): TagCount[] {
  const map = new Map<string, number>();
  for (const post of posts) {
    for (const tag of post.tags ?? []) {
      const key = tag.toLowerCase();
      map.set(key, (map.get(key) ?? 0) + 1);
    }
  }
  return [...map.entries()]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}

export function displayTag(tag: string): string {
  return tag;
}