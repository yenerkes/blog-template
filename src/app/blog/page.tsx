import type { Metadata } from "next";
import { BottomCta } from "@/components/blog/BottomCta";
import { BlogHero } from "@/components/blog/BlogHero";
import { FeaturedPostCard } from "@/components/blog/FeaturedPostCard";
import { Pagination } from "@/components/blog/Pagination";
import { PostGrid } from "@/components/blog/PostGrid";
import { TagFilters } from "@/components/blog/TagFilters";
import { blogConfig } from "@/config/blog.config";
import { collectTags } from "@/lib/blog/tags";
import {
  filterPostsByTag,
  getAllPostsMeta,
  getFeaturedPost,
  paginatePosts,
} from "@/lib/blog/posts";

type SearchParams = Promise<{ tag?: string; page?: string }>;

export const metadata: Metadata = {
  title: `${blogConfig.siteName} Blog`,
  description: blogConfig.heroDescription,
  openGraph: {
    title: `${blogConfig.siteName} Blog`,
    description: blogConfig.heroDescription,
    url: `${blogConfig.siteUrl}/blog`,
  },
};

export default async function BlogIndexPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const tag = params.tag?.trim() ?? null;
  const page = Math.max(1, parseInt(params.page ?? "1", 10) || 1);

  const allPosts = getAllPostsMeta();
  const filtered = filterPostsByTag(allPosts, tag);
  const tags = collectTags(allPosts);

  const showFeatured = !tag && page === 1;
  const featured = showFeatured ? getFeaturedPost() : undefined;
  const listBase = featured
    ? filtered.filter((p) => p.slug !== featured.slug)
    : filtered;

  const { items, totalPages, page: safePage } = paginatePosts(
    listBase,
    page,
    blogConfig.index.postsPerPage
  );

  return (
    <>
      <BlogHero />
      <TagFilters tags={tags} activeTag={tag} />
      {featured && (
        <div className="pb-8">
          <FeaturedPostCard post={featured} />
        </div>
      )}
      <PostGrid posts={items} />
      <Pagination page={safePage} totalPages={totalPages} tag={tag} />
      <BottomCta />
    </>
  );
}