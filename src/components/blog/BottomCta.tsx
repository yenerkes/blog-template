import Link from "next/link";
import { blogConfig } from "@/config/blog.config";

export function BottomCta() {
  const c = blogConfig.bottomCta;
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="overflow-hidden rounded-2xl bg-neutral-900 px-8 py-10 text-white sm:px-12">
        <p className="text-xs font-bold uppercase tracking-wider text-neutral-400">
          {c.eyebrow}
        </p>
        <h3 className="mt-2 max-w-xl font-display text-2xl font-bold sm:text-3xl">
          {c.title}
        </h3>
        <p className="mt-3 max-w-lg text-neutral-300">{c.description}</p>
        <Link
          href={c.buttonHref}
          className="mt-6 inline-flex rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-neutral-900 hover:bg-neutral-100"
        >
          {c.buttonLabel}
        </Link>
      </div>
    </section>
  );
}