import Link from "next/link";
import { blogConfig } from "@/config/blog.config";

type Props = {
  title?: string;
  description?: string;
  buttonLabel?: string;
  buttonHref?: string;
  eyebrow?: string;
};

export function InlineCta(props: Props) {
  const c = blogConfig.article.inlineCta;
  const title = props.title ?? c.title;
  const description = props.description ?? c.description;
  const buttonLabel = props.buttonLabel ?? c.buttonLabel;
  const buttonHref = props.buttonHref ?? c.buttonHref;
  const eyebrow = props.eyebrow ?? c.eyebrow;

  return (
    <aside className="not-prose my-10 rounded-2xl border border-neutral-200 bg-blog-accent-muted/40 p-6">
      <p className="text-xs font-bold uppercase tracking-wider text-blog-accent">
        {eyebrow}
      </p>
      <h4 className="mt-2 font-display text-lg font-bold text-neutral-900">{title}</h4>
      <p className="mt-2 text-sm text-neutral-600">{description}</p>
      <Link
        href={buttonHref}
        className="mt-4 inline-flex rounded-full bg-neutral-900 px-4 py-2 text-sm font-semibold text-white hover:bg-neutral-800"
      >
        {buttonLabel}
      </Link>
    </aside>
  );
}