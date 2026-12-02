import Image from "next/image";
import Link from "next/link";
import { blogConfig } from "@/config/blog.config";
import { tagQueryParam } from "@/lib/blog/format";
import type { PostMeta } from "@/lib/blog/types";

export function ArticleSidebar({
  post,
  compact = false,
}: {
  post: PostMeta;
  compact?: boolean;
}) {
  const s = blogConfig.article.sidebar;
  const primaryTag = post.tags?.[0];

  const brandCard = (
    <div className="rounded-2xl border border-neutral-200 bg-white p-5">
      <div className="flex items-center gap-3">
        <Image
          src={blogConfig.logo.iconSrc}
          alt=""
          width={40}
          height={40}
          className="rounded-lg"
        />
        <div>
          <h4 className="font-display font-bold text-neutral-900">{s.title}</h4>
          <a
            href={s.url}
            className="text-sm font-medium text-blog-accent hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            {s.urlLabel}
          </a>
        </div>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-neutral-600">{s.description}</p>
      {primaryTag && (
        <Link
          href={`/blog?tag=${tagQueryParam(primaryTag)}`}
          className="blog-pill mt-4 capitalize"
        >
          {primaryTag}
        </Link>
      )}
    </div>
  );

  if (compact) {
    return brandCard;
  }

  return (
    <aside className="sticky top-24 space-y-6">
      {brandCard}
      <div className="rounded-2xl border border-neutral-200 bg-neutral-900 p-5 text-white">
        <p className="text-xs text-neutral-400">{blogConfig.header.cta.label}</p>
        <h4 className="mt-2 font-display font-bold">Stay in the loop</h4>
        <p className="mt-2 text-sm text-neutral-300">
          {blogConfig.article.inlineCta.description}
        </p>
        <Link
          href={blogConfig.article.inlineCta.buttonHref}
          className="mt-4 inline-flex rounded-full bg-white px-4 py-2 text-sm font-semibold text-neutral-900"
        >
          Start free trial
        </Link>
      </div>
    </aside>
  );
}