import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleFooterCta } from "@/components/blog/ArticleFooterCta";
import { ArticleHeader } from "@/components/blog/ArticleHeader";
import { ArticleSidebar } from "@/components/blog/ArticleSidebar";
import { RelatedPosts } from "@/components/blog/RelatedPosts";
import { TableOfContents } from "@/components/blog/TableOfContents";
import { TopicTags } from "@/components/blog/TopicTags";
import { blogConfig } from "@/config/blog.config";
import { renderMdx } from "@/lib/blog/mdx";
import {
  getAllPostsMeta,
  getPostBySlug,
  getRelatedPosts,
} from "@/lib/blog/posts";
import { extractTocFromMdx } from "@/lib/blog/toc";

type Params = Promise<{ slug: string }>;

export async function generateStaticParams() {
  return getAllPostsMeta().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  const ogImage = post.cover
    ? post.cover.startsWith("http")
      ? post.cover
      : `${blogConfig.siteUrl}${post.cover}`
    : `${blogConfig.siteUrl}/blog/covers/default.svg`;

  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.date,
      url: `${blogConfig.siteUrl}/blog/${post.slug}`,
      images: [{ url: ogImage }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [ogImage],
    },
  };
}

export default async function BlogPostPage({ params }: { params: Params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const { content } = await renderMdx(post.content);
  const toc = extractTocFromMdx(post.content);
  const related = getRelatedPosts(post, 3);

  return (
    <article className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
      <div className="grid gap-10 lg:grid-cols-[200px_minmax(0,1fr)_260px]">
        <div className="hidden lg:block">
          <TableOfContents items={toc} />
        </div>

        <div>
          <ArticleHeader post={post} />
          <div className="blog-prose mt-10">{content}</div>
          <TopicTags tags={post.tags ?? []} />
          <ArticleFooterCta />
          <RelatedPosts posts={related} />
        </div>

        <div className="hidden lg:block">
          <ArticleSidebar post={post} />
        </div>
      </div>
    </article>
  );
}