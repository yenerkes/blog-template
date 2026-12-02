import { BlogFooter } from "@/components/blog/BlogFooter";
import { BlogHeader } from "@/components/blog/BlogHeader";
import { SearchDialogRoot } from "@/components/blog/SearchDialog";
import { getAllPostsMeta } from "@/lib/blog/posts";

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  const posts = getAllPostsMeta();
  return (
    <SearchDialogRoot posts={posts}>
      <div className="flex min-h-screen flex-col">
        <BlogHeader />
        <main className="flex-1">{children}</main>
        <BlogFooter />
      </div>
    </SearchDialogRoot>
  );
}