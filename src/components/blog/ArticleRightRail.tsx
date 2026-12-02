import Image from "next/image";
import Link from "next/link";
import { blogConfig } from "@/config/blog.config";
import type { PostMeta } from "@/lib/blog/types";
import { FixedAside } from "./FixedAside";
import { RelatedPosts } from "./RelatedPosts";

export function ArticleRightRail({ related }: { related: PostMeta[] }) {
  const s = blogConfig.article.sidebar;
  const cta = blogConfig.header.cta;

  return (
    <FixedAside className="hidden xl:block">
      <div className="space-y-6">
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
              {cta.external ? (
                <a
                  href={cta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-blog-accent hover:underline"
                >
                  {s.urlLabel}
                </a>
              ) : (
                <Link
                  href={cta.href}
                  className="text-sm font-medium text-blog-accent hover:underline"
                >
                  {s.urlLabel}
                </Link>
              )}
            </div>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-neutral-600">{s.description}</p>
          {cta.external ? (
            <a
              href={cta.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-neutral-900 px-4 py-2 text-sm font-semibold text-white hover:bg-neutral-800"
            >
              {cta.label}
            </a>
          ) : (
            <Link
              href={cta.href}
              className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-neutral-900 px-4 py-2 text-sm font-semibold text-white hover:bg-neutral-800"
            >
              {cta.label}
            </Link>
          )}
        </div>

        <RelatedPosts posts={related} compact />
      </div>
    </FixedAside>
  );
}