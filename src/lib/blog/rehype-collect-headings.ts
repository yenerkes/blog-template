import type { Root, Element, Text } from "hast";
import type { Plugin } from "unified";
import type { TocItem } from "./types";

function textOf(node: Element): string {
  const parts: string[] = [];
  const walk = (n: { type?: string; value?: string; children?: unknown[] }) => {
    if (n.type === "text" && typeof n.value === "string") {
      parts.push(n.value);
    }
    if (Array.isArray(n.children)) {
      for (const child of n.children) {
        walk(child as Text & Element);
      }
    }
  };
  walk(node);
  return parts.join("").trim();
}

function walkTree(node: { type?: string; tagName?: string; properties?: Record<string, unknown>; children?: unknown[] }, headings: TocItem[]) {
  if (node.type === "element" && (node.tagName === "h2" || node.tagName === "h3")) {
    const id = node.properties?.id;
    if (typeof id === "string" && id) {
      headings.push({
        id,
        title: textOf(node as Element),
        level: node.tagName === "h2" ? 2 : 3,
      });
    }
  }
  if (Array.isArray(node.children)) {
    for (const child of node.children) {
      walkTree(child as Parameters<typeof walkTree>[0], headings);
    }
  }
}

/** `rehype-slug` sonrası h2/h3 id'lerini toplar — TOC ile birebir aynı. */
export function createRehypeCollectHeadings(
  headings: TocItem[]
): Plugin<[], Root> {
  return () => (tree) => {
    walkTree(tree, headings);
  };
}