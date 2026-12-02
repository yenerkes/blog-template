import Image from "next/image";
import Link from "next/link";
import { blogConfig } from "@/config/blog.config";

export function BlogFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-neutral-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-3">
            <Image
              src={blogConfig.logo.iconSrc}
              alt=""
              width={40}
              height={40}
              className="rounded-lg"
            />
            <div>
              <p className="font-display font-bold text-neutral-900">
                {blogConfig.siteName}
              </p>
              <p className="text-sm text-neutral-500">{blogConfig.footer.tagline}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {blogConfig.footer.links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-neutral-600 hover:text-neutral-900"
              >
                {link.label}
              </Link>
            ))}
            {blogConfig.footer.social.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-600 hover:text-neutral-900"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
        <p className="mt-8 text-sm text-neutral-500">
          {blogConfig.footer.copyright(year)}
        </p>
      </div>
    </footer>
  );
}