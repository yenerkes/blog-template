import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: [
    "next-mdx-remote",
    "@mdx-js/mdx",
    "github-slugger",
    "reading-time",
    "yaml",
    "remark-gfm",
    "rehype-slug",
  ],
};

export default nextConfig;