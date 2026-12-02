import { blogConfig } from "@/config/blog.config";
import { HeroSearch } from "./SearchDialog";

export function BlogHero() {
  return (
    <section className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_320px] lg:items-start lg:py-14">
      <div>
        <span className="inline-flex rounded-full bg-blog-accent-muted px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-blog-accent">
          {blogConfig.eyebrow}
        </span>
        <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-neutral-900 sm:text-5xl">
          {blogConfig.heroTitle}
        </h1>
        <p className="mt-4 max-w-xl text-lg text-neutral-600">
          {blogConfig.heroDescription}
        </p>
      </div>
      <div className="lg:pt-8">
        <HeroSearch />
      </div>
    </section>
  );
}