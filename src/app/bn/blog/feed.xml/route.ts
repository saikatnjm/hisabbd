import { blogFeedResponse } from "@/blog/metadata";

// Prerendered at build time into a static file, like sitemap.xml and llms.txt.
export const dynamic = "force-static";

export function GET(): Response {
  return blogFeedResponse("bn");
}
