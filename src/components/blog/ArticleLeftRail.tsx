import Link from "next/link";
import { blogConfig } from "@/config/blog.config";
import type { TocItem } from "@/lib/blog/types";
import { FixedAside } from "./FixedAside";
import { TableOfContents } from "./TableOfContents";

export function ArticleLeftRail({ items }: { items: TocItem[] }) {
  return (
    <FixedAside className="hidden lg:block">
      <div className="space-y-8 pr-3">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-500 hover:text-neutral-900"
        >
          <span aria-hidden>←</span>
          {blogConfig.article.allArticlesLabel}
        </Link>
        <TableOfContents items={items} variant="sidebar" />
      </div>
    </FixedAside>
  );
}