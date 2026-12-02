"use client";

import Link from "next/link";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { blogConfig } from "@/config/blog.config";
import { formatDate } from "@/lib/blog/format";
import { searchPosts } from "@/lib/blog/search";
import type { PostMeta } from "@/lib/blog/types";

type SearchUiContextValue = {
  open: boolean;
  setOpen: (v: boolean) => void;
  toggle: () => void;
  close: () => void;
};

const SearchUiContext = createContext<SearchUiContextValue | null>(null);

function useSearchUi() {
  const ctx = useContext(SearchUiContext);
  if (!ctx) throw new Error("SearchDialogRoot must wrap the blog layout");
  return ctx;
}

export function SearchDialogTrigger() {
  const { toggle } = useSearchUi();
  return (
    <button
      type="button"
      onClick={toggle}
      className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-sm text-neutral-600 hover:border-neutral-300"
      aria-label="Open search"
    >
      <span className="opacity-70">⌕</span>
      <span className="hidden sm:inline">Search</span>
      <kbd className="hidden rounded border border-neutral-200 px-1.5 text-[10px] text-neutral-400 sm:inline">
        {blogConfig.search.shortcutHint}
      </kbd>
    </button>
  );
}

export function HeroSearch() {
  const { setOpen } = useSearchUi();
  return (
    <button
      type="button"
      onClick={() => setOpen(true)}
      className="flex w-full items-center gap-3 rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-left text-neutral-500 shadow-sm hover:border-neutral-300"
      aria-label="Open blog search"
    >
      <span>⌕</span>
      <span className="flex-1 text-sm">{blogConfig.search.placeholder}</span>
      <kbd className="rounded border border-neutral-200 px-1.5 text-[10px]">
        {blogConfig.search.shortcutHint}
      </kbd>
    </button>
  );
}

export function SearchDialogRoot({
  children,
  posts,
}: {
  children: React.ReactNode;
  posts: PostMeta[];
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const toggle = useCallback(() => setOpen((v) => !v), []);
  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
  }, []);

  const ui = useMemo(
    () => ({ open, setOpen, toggle, close }),
    [open, toggle, close]
  );

  const results = useMemo(
    () => (query.length < 2 ? [] : searchPosts(posts, query).slice(0, 8)),
    [posts, query]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        toggle();
      }
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggle, close]);

  return (
    <SearchUiContext.Provider value={ui}>
      {children}
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-neutral-900/40 p-4 pt-[15vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Search blog"
          onClick={close}
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="border-b border-neutral-100 p-3">
              <input
                autoFocus
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={blogConfig.search.placeholder}
                className="w-full border-0 bg-transparent px-2 py-2 text-sm outline-none"
              />
            </div>
            <ul className="max-h-80 overflow-y-auto p-2">
              {query.length < 2 && (
                <li className="px-3 py-6 text-center text-sm text-neutral-500">
                  Type at least 2 characters…
                </li>
              )}
              {query.length >= 2 && results.length === 0 && (
                <li className="px-3 py-6 text-center text-sm text-neutral-500">
                  No results.
                </li>
              )}
              {results.map((post) => (
                <li key={post.slug}>
                  <Link
                    href={`/blog/${post.slug}`}
                    onClick={close}
                    className="block rounded-xl px-3 py-3 hover:bg-neutral-50"
                  >
                    <p className="font-semibold text-neutral-900">{post.title}</p>
                    <p className="mt-0.5 text-xs text-neutral-500">
                      {formatDate(post.date)}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </SearchUiContext.Provider>
  );
}