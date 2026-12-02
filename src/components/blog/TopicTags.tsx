import Link from "next/link";
import { blogConfig } from "@/config/blog.config";
import { tagQueryParam } from "@/lib/blog/format";

export function TopicTags({ tags }: { tags: string[] }) {
  if (tags.length === 0) return null;

  return (
    <section className="mt-10">
      <h4 className="text-sm font-semibold text-neutral-900">
        {blogConfig.article.topicsTitle}
      </h4>
      <div className="mt-3 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <Link
            key={tag}
            href={`/blog?tag=${tagQueryParam(tag)}`}
            className="blog-pill capitalize"
          >
            {tag}
          </Link>
        ))}
      </div>
    </section>
  );
}