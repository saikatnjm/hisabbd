import { describe, expect, it } from "vitest";
import { categories } from "@/calculators/categories";
import { calculators } from "@/calculators/registry";
import { guides } from "@/guides/registry";
import { parseFrontMatter } from "./frontmatter";
import { inlineText, markdownLinks, markdownWordCount, parseInline, parseMarkdown } from "./markdown";
import { BLOG_INDEX_SEO } from "./metadata";
import { blogListing, loadBlogPosts, parsePostFile } from "./posts";
import { buildRssFeed, escapeXml, rssDate } from "./rss";
import type { BlogPost } from "./types";
import { isKnownSitePath, validateBlogPosts, type BlogSiteIndex } from "./validate";

const site: BlogSiteIndex = {
  calculatorSlugs: calculators.map((c) => c.slug),
  guideSlugs: guides.map((g) => g.slug),
  categoryIds: categories.map((c) => c.id),
};

describe("content/blog", () => {
  const { posts, errors } = loadBlogPosts();

  it("has at least one post and every file parses", () => {
    expect(errors).toEqual([]);
    expect(posts.length).toBeGreaterThan(0);
  });

  it("every post meets the blog rules (src/blog/validate.ts)", () => {
    expect(validateBlogPosts(posts, site)).toEqual([]);
  });

  it("post titles don't repeat a calculator's or guide's title", () => {
    const taken = new Set([
      ...calculators.flatMap((c) => [c.seo.title, c.seoBn.title]),
      ...guides.flatMap((g) => [g.seo.title, g.seoBn.title]),
    ]);
    expect(posts.filter((p) => taken.has(p.seoTitle)).map((p) => p.slug)).toEqual([]);
  });

  it("index pages list every post once, in each language", () => {
    const slugs = new Set(posts.map((p) => p.slug));
    for (const locale of ["en", "bn"] as const) {
      expect(blogListing(locale).map((p) => p.slug).sort()).toEqual([...slugs].sort());
    }
  });
});

describe("blog index SEO", () => {
  it("titles and descriptions fit like every other page's", () => {
    expect(BLOG_INDEX_SEO.en.title.length).toBeLessThanOrEqual(60);
    expect(BLOG_INDEX_SEO.bn.title.length).toBeLessThanOrEqual(60);
    expect(BLOG_INDEX_SEO.en.description.length).toBeGreaterThanOrEqual(100);
    expect(BLOG_INDEX_SEO.en.description.length).toBeLessThanOrEqual(165);
    expect(BLOG_INDEX_SEO.bn.description.length).toBeGreaterThanOrEqual(90);
    expect(BLOG_INDEX_SEO.bn.description.length).toBeLessThanOrEqual(175);
  });
});

describe("parseFrontMatter", () => {
  it("reads plain, quoted and array values and returns the body", () => {
    const result = parseFrontMatter('---\ntitle: Hello: world\nseoTitle: "Quoted, “text”"\nkeywords: ["a", "খ"]\n---\n\nBody line\n');
    expect(result).toEqual({
      ok: true,
      data: { title: "Hello: world", seoTitle: "Quoted, “text”", keywords: ["a", "খ"] },
      body: "Body line\n",
    });
  });

  it("rejects missing or broken front matter", () => {
    expect(parseFrontMatter("no front matter").ok).toBe(false);
    expect(parseFrontMatter("---\ntitle: x\n").ok).toBe(false);
    expect(parseFrontMatter('---\nkeywords: ["a", 1]\n---\n').ok).toBe(false);
    expect(parseFrontMatter("---\njust text\n---\n").ok).toBe(false);
    expect(parseFrontMatter("---\na: 1\na: 2\n---\n").ok).toBe(false);
  });

  it("accepts Windows line endings", () => {
    expect(parseFrontMatter("---\r\ntitle: x\r\n---\r\nbody").ok).toBe(true);
  });
});

describe("parsePostFile", () => {
  const source = '---\ntitle: "শিরোনাম"\ndescription: d\npublishedOn: 2026-12-13\nkeywords: ["ক", "k"]\nrelated: ["age-calculator"]\n---\nBody';

  it("takes slug and language from the file name and defaults seoTitle to title", () => {
    const result = parsePostFile("my-post.bn.md", source);
    expect(result.ok && result.post).toMatchObject({ slug: "my-post", locale: "bn", seoTitle: "শিরোনাম", body: "Body" });
  });

  it("rejects bad names, unknown languages and unknown keys", () => {
    expect(parsePostFile("My Post.bn.md", source).ok).toBe(false);
    expect(parsePostFile("my-post.fr.md", source).ok).toBe(false);
    expect(parsePostFile("my-post.md", source).ok).toBe(false);
    expect(parsePostFile("my-post.bn.md", source.replace("title:", "titel:")).ok).toBe(false);
  });
});

describe("parseInline", () => {
  it("parses bold, italic, code and links, nested", () => {
    expect(parseInline("a **b [c](/x)** *d* `e`")).toEqual([
      { type: "text", text: "a " },
      { type: "strong", children: [{ type: "text", text: "b " }, { type: "link", href: "/x", children: [{ type: "text", text: "c" }] }] },
      { type: "text", text: " " },
      { type: "em", children: [{ type: "text", text: "d" }] },
      { type: "text", text: " " },
      { type: "code", text: "e" },
    ]);
  });

  it("leaves unmatched markers, maths and escapes as text", () => {
    expect(parseInline("5 * 3 = 15")).toEqual([{ type: "text", text: "5 * 3 = 15" }]);
    expect(parseInline("\\*not italic\\*")).toEqual([{ type: "text", text: "*not italic*" }]);
    expect(parseInline("[no link]")).toEqual([{ type: "text", text: "[no link]" }]);
    expect(parseInline("<b>x</b>")).toEqual([{ type: "text", text: "<b>x</b>" }]);
  });
});

describe("parseMarkdown", () => {
  it("parses headings, paragraphs, lists, notes, tables and dividers", () => {
    const blocks = parseMarkdown(
      [
        "## Title",
        "line one",
        "line two",
        "",
        "- a",
        "  continued",
        "- b",
        "",
        "1. first",
        "2. second",
        "",
        "> note",
        "> more",
        "",
        "| Item | Price |",
        "| --- | ---: |",
        "| Rice | ৳80 |",
        "",
        "---",
        "### Sub",
      ].join("\n"),
    );
    expect(blocks.map((b) => b.type)).toEqual(["heading", "paragraph", "list", "list", "note", "table", "divider", "heading"]);
    const paragraph = blocks[1];
    expect(paragraph?.type === "paragraph" && inlineText(paragraph.children)).toBe("line one line two");
    expect(blocks[2]).toMatchObject({ ordered: false, items: [[{ text: "a continued" }], [{ text: "b" }]] });
    expect(blocks[3]).toMatchObject({ ordered: true });
    expect(blocks[5]).toMatchObject({ align: ["left", "right"], rows: [[[{ text: "Rice" }], [{ text: "৳80" }]]] });
  });

  it("flags a # H1 and starts a paragraph after a bold line", () => {
    expect(parseMarkdown("# Big")[0]?.type).toBe("h1");
    expect(parseMarkdown("**bold** start")[0]?.type).toBe("paragraph");
  });

  it("collects links and counts words (Bangla too)", () => {
    const blocks = parseMarkdown("আমার [প্রথম লেখা](/blog/a) আর [দুই](https://example.com)।\n\n- ৳5,000 জমা");
    expect(markdownLinks(blocks)).toEqual(["/blog/a", "https://example.com"]);
    expect(markdownWordCount(blocks)).toBe(7);
  });
});

describe("validateBlogPosts", () => {
  const body = `${"শব্দ ".repeat(400)}\n\n[বয়স](/calculators/age-calculator) আর [গাইড](/guides/${site.guideSlugs[0]})।`;
  const good: BlogPost = {
    slug: "test-post",
    locale: "bn",
    title: "পরীক্ষার লেখা",
    seoTitle: "পরীক্ষার লেখা: একটি যথেষ্ট লম্বা শিরোনাম",
    description: "এটি একটি পরীক্ষার বিবরণ, যা নব্বই অক্ষরের বেশি লম্বা হতে হবে যাতে সার্চ ফলাফলে ঠিকঠাক দেখায় আর পাঠক বুঝতে পারেন লেখাটা কী নিয়ে।",
    publishedOn: "2026-12-13",
    keywords: ["বয়স", "age"],
    related: ["age-calculator"],
    body,
  };

  it("accepts a valid post", () => {
    expect(validateBlogPosts([good], site)).toEqual([]);
  });

  it("reports the problems of a bad post", () => {
    const errors = validateBlogPosts(
      [
        {
          ...good,
          locale: "en",
          seoTitle: "Short",
          description: "Too short.",
          publishedOn: "2026-02-30",
          keywords: ["only english"],
          related: ["nope"],
          body: "# Title\n\n[x](/bn/calculators/age-calculator) [y](/calculators/missing) [z](http://insecure.example)",
        },
      ],
      site,
    );
    for (const fragment of [
      "needs a Bangla version",
      "seoTitle",
      "description",
      "publishedOn",
      "keywords",
      'related calculator "nope"',
      "the title is the H1",
      "words",
      "without /bn",
      "/calculators/missing",
      "https://",
      "links to 0 page(s)",
    ]) {
      expect(errors.join("\n")).toContain(fragment);
    }
  });

  it("knows which site paths exist", () => {
    const posts = new Set(["a"]);
    expect(isKnownSitePath("/calculators/age-calculator", site, posts)).toBe(true);
    expect(isKnownSitePath("/blog/a#part", site, posts)).toBe(true);
    expect(isKnownSitePath("/blog", site, posts)).toBe(true);
    expect(isKnownSitePath("/blog/b", site, posts)).toBe(false);
    expect(isKnownSitePath("/calculators/age-calculator/extra", site, posts)).toBe(false);
  });
});

describe("RSS", () => {
  it("formats plain dates as RFC 822 in Dhaka time", () => {
    expect(rssDate("2026-12-13")).toBe("Sun, 13 Dec 2026 00:00:00 +0600");
    expect(rssDate("2027-02-01")).toBe("Mon, 01 Feb 2027 00:00:00 +0600");
  });

  it("escapes XML", () => {
    expect(escapeXml(`a & b < "c" 'd'`)).toBe("a &amp; b &lt; &quot;c&quot; &apos;d&apos;");
  });

  it("builds a feed with one item per post", () => {
    const post: BlogPost = {
      slug: "p",
      locale: "bn",
      title: "শিরোনাম & আরও",
      seoTitle: "শিরোনাম",
      description: "বিবরণ",
      publishedOn: "2026-12-13",
      keywords: ["ক"],
      related: [],
      body: "",
    };
    const xml = buildRssFeed({
      locale: "bn",
      title: "Feed",
      description: "D",
      siteUrl: "https://x.test/bn/blog",
      feedUrl: "https://x.test/bn/blog/feed.xml",
      posts: [post],
      postUrl: () => "https://x.test/bn/blog/p",
    });
    expect(xml).toContain("<language>bn-bd</language>");
    expect(xml).toContain("<title>শিরোনাম &amp; আরও</title>");
    expect(xml).toContain('<guid isPermaLink="true">https://x.test/bn/blog/p</guid>');
    expect(xml).toContain("<lastBuildDate>Sun, 13 Dec 2026 00:00:00 +0600</lastBuildDate>");
    expect(xml.match(/<item>/g)).toHaveLength(1);
  });
});
