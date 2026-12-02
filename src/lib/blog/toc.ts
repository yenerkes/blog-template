import type { TocItem } from "./types";

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

/** MDX ham metninden h2/h3 başlıklarını çıkarır (rehype-slug ile uyumlu id'ler). */
export function extractTocFromMdx(content: string): TocItem[] {
  const items: TocItem[] = [];
  const lines = content.split("\n");
  for (const line of lines) {
    const h2 = line.match(/^##\s+(.+)$/);
    if (h2) {
      const title = h2[1].replace(/#+\s*$/, "").trim();
      items.push({ id: slugifyHeading(title), title, level: 2 });
      continue;
    }
    const h3 = line.match(/^###\s+(.+)$/);
    if (h3) {
      const title = h3[1].replace(/#+\s*$/, "").trim();
      items.push({ id: slugifyHeading(title), title, level: 3 });
    }
  }
  return items;
}