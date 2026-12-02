import Link from "next/link";
import { blogConfig } from "@/config/blog.config";

export function ArticleFooterCta() {
  const c = blogConfig.article.footerCta;
  return (
    <section className="mt-12 rounded-2xl bg-neutral-900 px-6 py-8 text-white sm:px-8">
      <p className="text-xs font-bold uppercase tracking-wider text-neutral-400">
        {c.eyebrow}
      </p>
      <h3 className="mt-2 font-display text-xl font-bold">{c.title}</h3>
      <p className="mt-2 text-neutral-300">{c.description}</p>
      <Link
        href={c.buttonHref}
        className="mt-4 inline-flex rounded-full bg-white px-5 py-2 text-sm font-semibold text-neutral-900"
      >
        {c.buttonLabel}
      </Link>
    </section>
  );
}