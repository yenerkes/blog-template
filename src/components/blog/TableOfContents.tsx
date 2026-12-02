"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { blogConfig } from "@/config/blog.config";
import type { TocItem } from "@/lib/blog/types";

function ListIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden
      className="text-neutral-400"
    >
      <path
        d="M2 4h12M2 8h12M2 12h8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function useActiveHeading(items: TocItem[]) {
  const [activeId, setActiveId] = useState<string | null>(items[0]?.id ?? null);

  useEffect(() => {
    if (items.length === 0) return;

    let observer: IntersectionObserver | null = null;

    const attach = () => {
      observer?.disconnect();
      observer = new IntersectionObserver(
        (entries) => {
          const visible = entries.filter((e) => e.isIntersecting);
          if (visible.length === 0) return;
          visible.sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top
          );
          const top = visible[0]?.target.id;
          if (top) setActiveId(top);
        },
        {
          rootMargin: "-96px 0px -60% 0px",
          threshold: [0, 0.25, 1],
        }
      );

      for (const item of items) {
        const el = document.getElementById(item.id);
        if (el) observer.observe(el);
      }
    };

    attach();
    const retry = window.setTimeout(attach, 500);
    return () => {
      window.clearTimeout(retry);
      observer?.disconnect();
    };
  }, [items]);

  return activeId;
}

function TocList({
  items,
  activeId,
  onNavigate,
}: {
  items: TocItem[];
  activeId: string | null;
  onNavigate?: () => void;
}) {
  return (
    <ul className="mt-4 space-y-1 border-l border-neutral-200">
      {items.map((item) => {
        const active = activeId === item.id;
        return (
          <li key={item.id}>
            <Link
              href={`#${item.id}`}
              onClick={onNavigate}
              className={`-ml-px block border-l-2 py-1.5 pr-2 text-[13px] leading-snug transition-colors ${
                item.level === 3 ? "pl-5" : "pl-4"
              } ${
                active
                  ? "border-blog-accent font-medium text-blog-accent"
                  : "border-transparent text-neutral-600 hover:border-neutral-300 hover:text-neutral-900"
              }`}
            >
              {item.title}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

type Props = {
  items: TocItem[];
  variant?: "sidebar" | "mobile";
};

export function TableOfContents({ items, variant = "sidebar" }: Props) {
  const activeId = useActiveHeading(items);
  const title = blogConfig.article.tocTitle;

  if (variant === "mobile") {
    if (items.length === 0) return null;
    return (
      <nav
        className="mb-8 rounded-2xl border border-neutral-200 bg-white p-4 lg:hidden"
        aria-label={title}
      >
        <div className="flex items-center gap-2">
          <ListIcon />
          <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-500">
            {title}
          </p>
        </div>
        <div className="mt-1 max-h-56 overflow-y-auto">
          <TocList items={items} activeId={activeId} />
        </div>
      </nav>
    );
  }

  return (
    <div aria-label={title}>
      <div className="flex items-center gap-2">
        <ListIcon />
        <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-500">
          {title}
        </p>
      </div>
      {items.length === 0 ? (
        <p className="mt-4 text-sm text-neutral-500">
          No sections yet — add ## headings in your MDX.
        </p>
      ) : (
        <TocList items={items} activeId={activeId} />
      )}
    </div>
  );
}