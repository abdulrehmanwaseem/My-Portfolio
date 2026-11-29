export function urlToName(url: string) {
  return url.replace(/(^\w+:|^)\/\//, "");
}

/** The path of a link to my own product, or null for any other link. */
export function scrawlkitPath(href: string) {
  try {
    const url = new URL(href);
    return url.hostname === "scrawlkit.com" ? url.pathname : null;
  } catch {
    return null;
  }
}

export function addQueryParams(
  urlString: string,
  query: Record<string, string>
): string {
  try {
    const url = new URL(urlString);

    for (const [key, value] of Object.entries(query)) {
      url.searchParams.set(key, value);
    }

    return url.toString();
  } catch {
    return urlString;
  }
}
