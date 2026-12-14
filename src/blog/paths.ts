/** Blog index, e.g. "/blog" (Bangla: "/bn/blog" via localePath). */
export const BLOG_PATH = "/blog";

/** RSS feed of a locale's blog: "/blog/feed.xml" (Bangla: "/bn/blog/feed.xml" via localePath). */
export const BLOG_FEED_PATH = `${BLOG_PATH}/feed.xml`;

/** URL path for a post, e.g. "ramadan-bazar-budget" → "/blog/ramadan-bazar-budget". */
export function blogPostPath(slug: string): string {
  return `${BLOG_PATH}/${slug}`;
}
