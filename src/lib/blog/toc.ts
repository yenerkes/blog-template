import GithubSlugger from "github-slugger";
import type { TocItem } from "./types";

/** MDX ham metninden h2/h3 başlıklarını çıkarır (`rehype-slug` ile aynı id'ler). */
export function extractTocFromMdx(content: string): TocItem[] {
  const slugger = new GithubSlugger();
  const items: TocItem[] = [];
  const lines = content.split("\n");

  for (const line of lines) {
    const h2 = line.match(/^##\s+(.+)$/);
    if (h2) {
      const title = h2[1].replace(/#+\s*$/, "").trim();
      items.push({ id: slugger.slug(title), title, level: 2 });
      continue;
    }
    const h3 = line.match(/^###\s+(.+)$/);
    if (h3) {
      const title = h3[1].replace(/#+\s*$/, "").trim();
      items.push({ id: slugger.slug(title), title, level: 3 });
    }
  }

  return items;
}