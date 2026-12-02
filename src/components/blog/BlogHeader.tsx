import Link from "next/link";
import { blogConfig } from "@/config/blog.config";
import { BlogLogo } from "./BlogLogo";
import { SearchDialogTrigger } from "./SearchDialog";

export function BlogHeader() {
  const cta = blogConfig.header.cta;
  return (
    <header className="sticky top-0 z-30 shrink-0 border-b border-neutral-200/80 bg-blog-bg/90 backdrop-blur-md">
      <div className="blog-container flex h-16 items-center justify-between gap-4">
        <BlogLogo />
        <nav className="flex items-center gap-2 sm:gap-3">
          <Link
            href="/blog"
            className="hidden text-sm font-medium text-neutral-600 hover:text-neutral-900 sm:inline"
          >
            {blogConfig.header.allArticlesLabel}
          </Link>
          <SearchDialogTrigger />
          {cta.external ? (
            <a
              href={cta.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-neutral-900 px-4 py-2 text-sm font-semibold text-white hover:bg-neutral-800"
            >
              {cta.label}
              <span aria-hidden>↗</span>
            </a>
          ) : (
            <Link
              href={cta.href}
              className="inline-flex items-center gap-1.5 rounded-full bg-neutral-900 px-4 py-2 text-sm font-semibold text-white hover:bg-neutral-800"
            >
              {cta.label}
              <span aria-hidden>↗</span>
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}