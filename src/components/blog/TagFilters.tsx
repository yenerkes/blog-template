"use client";

import Link from "next/link";
import { useState } from "react";
import { blogConfig } from "@/config/blog.config";
import { tagQueryParam } from "@/lib/blog/format";
import type { TagCount } from "@/lib/blog/tags";

type Props = {
  tags: TagCount[];
  activeTag: string | null;
};

export function TagFilters({ tags, activeTag }: Props) {
  const limit = blogConfig.index.visibleTags;
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? tags : tags.slice(0, limit);
  const hiddenCount = Math.max(0, tags.length - limit);

  return (
    <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-2 px-4 pb-6 sm:px-6">
      <Link
        href="/blog"
        className={`blog-pill ${!activeTag ? "blog-pill-active" : ""}`}
      >
        All Guides
      </Link>
      {visible.map(({ tag }) => (
        <Link
          key={tag}
          href={`/blog?tag=${tagQueryParam(tag)}`}
          className={`blog-pill capitalize ${
            activeTag?.toLowerCase() === tag.toLowerCase() ? "blog-pill-active" : ""
          }`}
        >
          {tag}
        </Link>
      ))}
      {!expanded && hiddenCount > 0 && (
        <button
          type="button"
          onClick={() => setExpanded(true)}
          className="blog-pill text-neutral-500"
        >
          +{hiddenCount} topics
        </button>
      )}
    </div>
  );
}