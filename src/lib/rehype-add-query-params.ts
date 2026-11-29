import { visit } from "unist-util-visit";

import type { UnistNode, UnistTree } from "@/types/unist";
import { addQueryParams, scrawlkitPath } from "@/utils/url";

export function rehypeAddQueryParams(params: Record<string, string>) {
  return (tree: UnistTree) => {
    visit(tree, (node: UnistNode) => {
      if (
        node.type !== "element" ||
        node?.tagName !== "a" ||
        !node?.properties?.href
      ) {
        return;
      }

      const href = node.properties?.href as string | undefined;

      if (
        !href ||
        href.startsWith("/") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:") ||
        href.startsWith("#")
      ) {
        return;
      }

      // Scrawlkit's inner pages keep the URL in its sitemap, so a crawler
      // is sent to the page itself and not a tagged copy. Its homepage is tagged.
      if ((scrawlkitPath(href) ?? "/") !== "/") {
        return;
      }

      node.properties.href = addQueryParams(href, params);
    });
  };
}
