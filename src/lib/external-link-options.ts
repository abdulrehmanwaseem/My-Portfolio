import type { Options } from "rehype-external-links";

import { scrawlkitPath } from "@/utils/url";

// Links to my own product are followed, and keep the referrer so its
// analytics still show where a visitor came from.
export const externalLinkOptions: Options = {
  target: "_blank",
  rel: ({ properties }) =>
    scrawlkitPath(String(properties.href)) === null
      ? "nofollow noopener noreferrer"
      : "noopener",
};
