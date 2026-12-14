import type { MetadataRoute } from "next";
import { categories } from "@/calculators/categories";
import { CALCULATORS_PATH, calculatorPath, categoryHref } from "@/calculators/paths";
import { calculators } from "@/calculators/registry";
import { BLOG_PATH, blogPostPath } from "@/blog/paths";
import { allBlogPosts, blogSlugs } from "@/blog/posts";
import type { Locale } from "@/i18n/locales";
import { absoluteUrl } from "@/config/site";
import { GUIDES_PATH, guidePath, guides } from "@/guides/registry";
import { HREFLANG, localePath, LOCALES } from "@/i18n/locales";

/** One sitemap entry per locale for the path, each carrying hreflang alternates. */
function localizedEntries(path: string, lastModified?: string): MetadataRoute.Sitemap {
  const alternates = {
    languages: {
      "en-BD": absoluteUrl(localePath("en", path)),
      "bn-BD": absoluteUrl(localePath("bn", path)),
      "x-default": absoluteUrl(localePath("en", path)),
    },
  };
  return LOCALES.map((locale) => ({
    url: absoluteUrl(localePath(locale, path)),
    ...(lastModified ? { lastModified } : {}),
    alternates,
  }));
}

/**
 * Blog posts are listed only in the languages they are written in (a post
 * may be Bangla-only), each with hreflang alternates for those languages.
 */
function blogEntries(): MetadataRoute.Sitemap {
  return blogSlugs().flatMap((slug) => {
    const versions = allBlogPosts().filter((post) => post.slug === slug);
    const locales: Locale[] = versions.map((post) => post.locale);
    const path = blogPostPath(slug);
    const xDefault: Locale = locales.includes("en") ? "en" : "bn";
    const alternates = {
      languages: {
        ...Object.fromEntries(locales.map((l) => [HREFLANG[l], absoluteUrl(localePath(l, path))])),
        "x-default": absoluteUrl(localePath(xDefault, path)),
      },
    };
    return versions.map((post) => ({
      url: absoluteUrl(localePath(post.locale, path)),
      lastModified: post.updatedOn ?? post.publishedOn,
      alternates,
    }));
  });
}

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", CALCULATORS_PATH, GUIDES_PATH, "/about", "/methodology", "/privacy", "/terms"];
  const latestPost = allBlogPosts()
    .map((post) => post.updatedOn ?? post.publishedOn)
    .sort()
    .at(-1);
  return [
    ...pages.flatMap((path) => localizedEntries(path)),
    ...localizedEntries(BLOG_PATH, latestPost),
    ...blogEntries(),
    ...categories.flatMap((c) => localizedEntries(categoryHref(c.id))),
    ...calculators.flatMap((calc) => localizedEntries(calculatorPath(calc.slug), calc.updatedOn ?? calc.addedOn)),
    ...guides.flatMap((guide) => localizedEntries(guidePath(guide.slug), guide.updatedOn ?? guide.publishedOn)),
  ];
}
