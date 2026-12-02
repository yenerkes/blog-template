import Link from "next/link";
import { formatDate, formatReadingTime } from "@/lib/blog/format";
import type { PostMeta } from "@/lib/blog/types";

export function PostCard({ post }: { post: PostMeta }) {
  const primaryTag = post.tags?.[0];

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group block rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm transition hover:border-neutral-300 hover:shadow-md"
    >
      {primaryTag && (
        <span className="text-xs font-medium text-neutral-500">{primaryTag}</span>
      )}
      <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-neutral-400">
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        <span>·</span>
        <span>{formatReadingTime(post.readingTime)}</span>
      </div>
      <h3 className="mt-2 font-display text-lg font-bold text-neutral-900 group-hover:text-neutral-700">
        {post.title}
      </h3>
      <p className="mt-2 line-clamp-2 text-sm text-neutral-600">{post.description}</p>
    </Link>
  );
}