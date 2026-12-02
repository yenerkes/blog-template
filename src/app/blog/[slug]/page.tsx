import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleFooterCta } from "@/components/blog/ArticleFooterCta";
import { ArticleHeader } from "@/components/blog/ArticleHeader";
import { ArticleLeftRail } from "@/components/blog/ArticleLeftRail";
import { ArticleRightRail } from "@/components/blog/ArticleRightRail";
import { RelatedPosts } from "@/components/blog/RelatedPosts";
import { TableOfContents } from "@/components/blog/TableOfContents";
import { TopicTags } from "@/components/blog/TopicTags";
import { ArticleSidebar } from "@/components/blog/ArticleSidebar";
import { blogConfig } from "@/config/blog.config";
import { renderMdx } from "@/lib/blog/mdx";
import {
  getAllPostsMeta,
  getPostBySlug,
  getRelatedPosts,
} from "@/lib/blog/posts";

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

  const { content, headings } = await renderMdx(post.content);
  const related = getRelatedPosts(post, 3);

  return (
    <article className="blog-container py-8 lg:py-10">
      <TableOfContents items={headings} variant="mobile" />

      <div className="grid items-start gap-10 lg:grid-cols-[240px_minmax(0,1fr)] xl:grid-cols-[260px_minmax(0,1fr)_280px] xl:gap-12">
        <ArticleLeftRail items={headings} />

        <div className="min-w-0 flex-1">
          <ArticleHeader post={post} />
          <div className="blog-prose mt-8">{content}</div>
          <TopicTags tags={post.tags ?? []} />
          <ArticleFooterCta />
          <div className="mt-10 space-y-8 xl:hidden">
            <ArticleSidebar post={post} compact />
            <RelatedPosts posts={related} />
          </div>
        </div>

        <ArticleRightRail related={related} />
      </div>
    </article>
  );
}