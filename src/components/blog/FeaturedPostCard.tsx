import Image from "next/image";
import Link from "next/link";
import { blogConfig } from "@/config/blog.config";
import { formatDate, formatReadingTime } from "@/lib/blog/format";
import type { PostMeta } from "@/lib/blog/types";

const fallbackCover = "/blog/covers/default.svg";

export function FeaturedPostCard({ post }: { post: PostMeta }) {
  const cover = post.cover ?? fallbackCover;
  const primaryTag = post.tags?.[0];

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group mx-auto block max-w-6xl px-4 sm:px-6"
    >
      <article className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm transition-shadow hover:shadow-md">
        <div className="grid md:grid-cols-[minmax(0,340px)_1fr]">
          <div className="relative aspect-[4/3] bg-neutral-100 md:aspect-auto md:min-h-[280px]">
            <Image
              src={cover}
              alt=""
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 340px"
              priority
            />
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wide">
              <span className="text-blog-accent">{blogConfig.index.featuredBadge}</span>
              {primaryTag && (
                <span className="rounded-full bg-neutral-100 px-2 py-0.5 text-neutral-600 normal-case">
                  {primaryTag}
                </span>
              )}
            </div>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-neutral-900 group-hover:text-neutral-700 sm:text-3xl">
              {post.title}
            </h2>
            <p className="mt-3 line-clamp-3 text-neutral-600">{post.description}</p>
            <div className="mt-6 flex items-center justify-between gap-4 text-sm text-neutral-500">
              <span>
                {formatDate(post.date)} · {formatReadingTime(post.readingTime)}
              </span>
              <span className="font-semibold text-neutral-900">
                {blogConfig.index.readGuideLabel} ↗
              </span>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}