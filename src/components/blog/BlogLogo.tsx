import Image from "next/image";
import Link from "next/link";
import { blogConfig } from "@/config/blog.config";

export function BlogLogo() {
  return (
    <Link href="/blog" className="flex items-center gap-2.5">
      <Image
        src={blogConfig.logo.iconSrc}
        alt={blogConfig.siteName}
        width={32}
        height={32}
        className="rounded-lg"
      />
      <span className="font-display text-lg font-bold tracking-tight text-neutral-900">
        {blogConfig.logo.text}
      </span>
      <span className="text-sm font-medium text-neutral-400">
        / {blogConfig.header.blogLabel}
      </span>
    </Link>
  );
}