import Link from "next/link";

type Props = {
  page: number;
  totalPages: number;
  tag: string | null;
};

function hrefFor(page: number, tag: string | null) {
  const params = new URLSearchParams();
  if (tag) params.set("tag", tag);
  if (page > 1) params.set("page", String(page));
  const q = params.toString();
  return q ? `/blog?${q}` : "/blog";
}

export function Pagination({ page, totalPages, tag }: Props) {
  if (totalPages <= 1) return null;

  const pages: (number | "ellipsis")[] = [];
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || Math.abs(i - page) <= 1) {
      pages.push(i);
    } else if (pages[pages.length - 1] !== "ellipsis") {
      pages.push("ellipsis");
    }
  }

  return (
    <nav
      className="mx-auto flex max-w-6xl items-center justify-center gap-2 px-4 py-12 sm:px-6"
      aria-label="Pagination"
    >
      {page > 1 ? (
        <Link
          href={hrefFor(page - 1, tag)}
          className="blog-pill"
          aria-label="Previous page"
        >
          Previous
        </Link>
      ) : (
        <span className="blog-pill cursor-not-allowed opacity-40">Previous</span>
      )}

      <div className="flex items-center gap-1">
        {pages.map((p, i) =>
          p === "ellipsis" ? (
            <span key={`e-${i}`} className="px-2 text-neutral-400">
              …
            </span>
          ) : (
            <Link
              key={p}
              href={hrefFor(p, tag)}
              className={`blog-pill min-w-[2.5rem] justify-center ${
                p === page ? "blog-pill-active" : ""
              }`}
              aria-current={p === page ? "page" : undefined}
            >
              {p}
            </Link>
          )
        )}
      </div>

      {page < totalPages ? (
        <Link
          href={hrefFor(page + 1, tag)}
          className="blog-pill"
          aria-label="Go to next page"
        >
          Next
        </Link>
      ) : (
        <span className="blog-pill cursor-not-allowed opacity-40">Next</span>
      )}
    </nav>
  );
}