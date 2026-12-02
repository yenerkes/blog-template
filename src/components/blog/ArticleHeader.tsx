import Image from "next/image";
import Link from "next/link";
import { blogConfig } from "@/config/blog.config";
import { formatDate, formatReadingTime, tagQueryParam } from "@/lib/blog/format";
import type { PostMeta } from "@/lib/blog/types";

export function ArticleHeader({ post }: { post: PostMeta }) {
  const author = post.author ?? blogConfig.defaultAuthor;
  const primaryTag = post.tags?.[0];

  return (
    <header className="border-b border-neutral-200 pb-8">
      <Link
        href="/blog"
        className="text-sm font-medium text-neutral-500 hover:text-neutral-900 lg:hidden"
      >
        ← {blogConfig.article.allArticlesLabel}
      </Link>

      <div className="mt-4 lg:mt-0">
        {primaryTag && (
          <Link
            href={`/blog?tag=${tagQueryParam(primaryTag)}`}
            className="blog-pill capitalize"
          >
            {primaryTag}
          </Link>
        )}
      </div>

      <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
        {post.title}
      </h1>
      <p className="mt-4 text-lg text-neutral-600">{post.description}</p>

      <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-neutral-500">
        <div className="flex items-center gap-2">
          <Image
            src={author.avatar ?? blogConfig.logo.iconSrc}
            alt=""
            width={32}
            height={32}
            className="rounded-full"
          />
          <span className="font-medium text-neutral-800">{author.name}</span>
        </div>
        {post.category && (
          <span className="rounded-full bg-neutral-100 px-2 py-0.5 text-xs font-medium text-neutral-600">
            {post.category}
          </span>
        )}
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        <span>{formatReadingTime(post.readingTime)}</span>
      </div>
    </header>
  );
}