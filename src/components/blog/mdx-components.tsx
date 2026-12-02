import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import { InlineCta } from "./InlineCta";

function FaqItem({
  question,
  children,
}: {
  question: string;
  children: React.ReactNode;
}) {
  return (
    <div className="not-prose my-6 rounded-2xl border border-neutral-200 bg-white p-5">
      <h3 className="text-base font-semibold text-neutral-900">{question}</h3>
      <div className="mt-2 text-[15px] leading-relaxed text-neutral-600">{children}</div>
    </div>
  );
}

export const mdxComponents: MDXComponents = {
  a: ({ href, children, ...props }) => {
    const isExternal = href?.startsWith("http");
    if (isExternal) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href ?? "#"} {...props}>
        {children}
      </Link>
    );
  },
  table: (props) => (
    <div className="not-prose my-8 overflow-x-auto rounded-2xl border border-neutral-200">
      <table className="w-full min-w-[640px] border-collapse text-left text-sm" {...props} />
    </div>
  ),
  thead: (props) => <thead className="border-b border-neutral-200 bg-neutral-50" {...props} />,
  th: (props) => (
    <th className="px-4 py-3 font-semibold text-neutral-900" {...props} />
  ),
  td: (props) => (
    <td className="border-t border-neutral-100 px-4 py-3 text-neutral-700" {...props} />
  ),
  InlineCta,
  FaqItem,
};