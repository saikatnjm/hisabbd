import type { Metadata } from "next";
import { pageMetadata } from "@/calculators/metadata";
import { absoluteUrl } from "@/config/site";
import { localePath, type Locale } from "@/i18n/locales";
import { ui } from "@/i18n/ui";
import { BLOG_FEED_PATH, BLOG_PATH, blogPostPath } from "./paths";
import { blogListing, blogPostLocales } from "./posts";
import { buildRssFeed } from "./rss";
import type { BlogPost } from "./types";

/** Index page titles and descriptions (checked like every other page's in blog.test.ts). */
export const BLOG_INDEX_SEO = {
  en: {
    title: "Blog: Money and Everyday Maths in Bangladesh",
    description:
      "Timely posts on Ramadan budgets, savings plans, salaries, exams and everyday sums in Bangladesh, each with free calculators. New posts every week.",
  },
  bn: {
    title: "ব্লগ: টাকা-পয়সা ও দৈনন্দিন হিসাবের লেখা",
    description:
      "রমজানের বাজেট, সঞ্চয়ের পরিকল্পনা, বেতন, পরীক্ষা আর দৈনন্দিন হিসাব নিয়ে সময়মতো লেখা, প্রতিটির সাথে ফ্রি ক্যালকুলেটর। প্রতি সপ্তাহে নতুন লেখা।",
  },
} as const;

/** Lets browsers and feed readers find the locale's RSS feed from any blog page. */
function withFeed(metadata: Metadata, locale: Locale): Metadata {
  return {
    ...metadata,
    alternates: {
      ...metadata.alternates,
      types: { "application/rss+xml": [{ url: localePath(locale, BLOG_FEED_PATH), title: ui[locale].blog.feedTitle }] },
    },
  };
}

export function blogIndexMetadata(locale: Locale): Metadata {
  return withFeed(pageMetadata({ ...BLOG_INDEX_SEO[locale], path: BLOG_PATH, locale }), locale);
}

/** Title, description, canonical, hreflang (only the languages the post exists in) and Open Graph article tags. */
export function blogPostMetadata(post: BlogPost): Metadata {
  const metadata = pageMetadata({
    title: post.seoTitle,
    description: post.description,
    path: blogPostPath(post.slug),
    locale: post.locale,
    locales: blogPostLocales(post.slug),
  });
  return withFeed(
    {
      ...metadata,
      keywords: post.keywords,
      openGraph: {
        ...metadata.openGraph,
        type: "article",
        publishedTime: post.publishedOn,
        modifiedTime: post.updatedOn ?? post.publishedOn,
      },
    },
    post.locale,
  );
}

/** A post's URL in a language it isn't written in: not indexed, canonical to the existing version. */
export function blogNotTranslatedMetadata(post: BlogPost): Metadata {
  return {
    title: post.seoTitle,
    description: post.description,
    robots: { index: false, follow: true },
    alternates: { canonical: localePath(post.locale, blogPostPath(post.slug)) },
  };
}

/** RSS response for a locale's feed (served from a force-static route, so it is a file at build time). */
export function blogFeedResponse(locale: Locale): Response {
  const t = ui[locale].blog;
  const xml = buildRssFeed({
    locale,
    title: t.feedTitle,
    description: t.feedDescription,
    siteUrl: absoluteUrl(localePath(locale, BLOG_PATH)),
    feedUrl: absoluteUrl(localePath(locale, BLOG_FEED_PATH)),
    posts: blogListing(locale),
    postUrl: (post) => absoluteUrl(localePath(post.locale, blogPostPath(post.slug))),
  });
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
