import { blogConfig } from "@/config/blog.config";
import type { PostMeta } from "@/lib/blog/types";
import { PostCard } from "./PostCard";

export function PostGrid({ posts, excludeSlug }: { posts: PostMeta[]; excludeSlug?: string }) {
  const items = excludeSlug ? posts.filter((p) => p.slug !== excludeSlug) : posts;

  return (
    <section className="mx-auto max-w-6xl px-4 sm:px-6">
      <h2 className="font-display text-xl font-bold text-neutral-900">
        {blogConfig.index.latestSectionTitle}
      </h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {items.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </section>
  );
}