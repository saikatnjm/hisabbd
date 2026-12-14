import { HTML_LANG, type Locale } from "@/i18n/locales";
import { dayOfWeek, parsePlainDate } from "@/lib/plain-date";
import type { BlogPost } from "./types";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/**
 * RSS date (RFC 822) for a plain date. Posts have no time of day; midnight in
 * Dhaka (+0600) is used so the day is right for Bangladeshi readers.
 */
export function rssDate(iso: string): string {
  const date = parsePlainDate(iso);
  if (!date) return "";
  const day = String(date.day).padStart(2, "0");
  return `${WEEKDAYS[dayOfWeek(date)]}, ${day} ${MONTHS[date.month - 1]} ${date.year} 00:00:00 +0600`;
}

export function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export interface RssFeedInput {
  locale: Locale;
  title: string;
  description: string;
  /** Absolute URL of the blog index. */
  siteUrl: string;
  /** Absolute URL of this feed. */
  feedUrl: string;
  posts: readonly BlogPost[];
  /** Absolute URL of a post (in the post's own language). */
  postUrl: (post: BlogPost) => string;
}

/** RSS 2.0 feed, newest post first. Pure: the route passes in the posts and URLs. */
export function buildRssFeed({ locale, title, description, siteUrl, feedUrl, posts, postUrl }: RssFeedInput): string {
  const latest = posts.map((post) => post.updatedOn ?? post.publishedOn).sort().at(-1);
  const items = posts.map((post) => {
    const url = escapeXml(postUrl(post));
    return [
      "    <item>",
      `      <title>${escapeXml(post.title)}</title>`,
      `      <link>${url}</link>`,
      `      <guid isPermaLink="true">${url}</guid>`,
      `      <description>${escapeXml(post.description)}</description>`,
      `      <pubDate>${rssDate(post.publishedOn)}</pubDate>`,
      ...post.keywords.slice(0, 3).map((keyword) => `      <category>${escapeXml(keyword)}</category>`),
      "    </item>",
    ].join("\n");
  });
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    "  <channel>",
    `    <title>${escapeXml(title)}</title>`,
    `    <link>${escapeXml(siteUrl)}</link>`,
    `    <description>${escapeXml(description)}</description>`,
    `    <language>${HTML_LANG[locale]}-bd</language>`,
    `    <atom:link href="${escapeXml(feedUrl)}" rel="self" type="application/rss+xml"/>`,
    ...(latest ? [`    <lastBuildDate>${rssDate(latest)}</lastBuildDate>`] : []),
    ...items,
    "  </channel>",
    "</rss>",
    "",
  ].join("\n");
}
