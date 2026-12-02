import Link from "next/link";
import { blogConfig } from "@/config/blog.config";
import type { PostMeta } from "@/lib/blog/types";

export function RelatedPosts({ posts }: { posts: PostMeta[] }) {
  if (posts.length === 0) return null;

  return (
    <section className="mt-12 border-t border-neutral-200 pt-10">
      <h4 className="font-display text-lg font-bold text-neutral-900">
        {blogConfig.article.relatedTitle}
      </h4>
      <ul className="mt-4 space-y-3">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link
              href={`/blog/${post.slug}`}
              className="group block rounded-xl border border-neutral-200 bg-white p-4 hover:border-neutral-300"
            >
              <p className="font-semibold text-neutral-900 group-hover:text-neutral-700">
                {post.title}
              </p>
              <p className="mt-1 line-clamp-2 text-sm text-neutral-600">
                {post.description}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}