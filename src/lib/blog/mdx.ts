import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import type { ReactElement } from "react";
import { mdxComponents } from "@/components/blog/mdx-components";
import { createRehypeCollectHeadings } from "./rehype-collect-headings";
import { extractTocFromMdx } from "./toc";
import type { TocItem } from "./types";

export async function renderMdx(
  source: string
): Promise<{ content: ReactElement; headings: TocItem[] }> {
  const headings: TocItem[] = [];

  const { content } = await compileMDX({
    source,
    components: mdxComponents,
    options: {
      mdxOptions: {
        remarkPlugins: [remarkGfm],
        rehypePlugins: [
          rehypeSlug,
          createRehypeCollectHeadings(headings),
        ],
      },
    },
  });

  const toc = headings.length > 0 ? headings : extractTocFromMdx(source);
  return { content, headings: toc };
}