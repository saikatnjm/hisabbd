# Blog

The blog (`/bn/blog`, `/blog`) carries dated, timely posts: the Ramadan budget, a new-year savings plan, exam season, the budget, the tax deadline. It exists to grow search traffic with one useful post a week.

## Blog post or guide?

| | Guide (`src/guides`) | Blog post (`content/blog`) |
| --- | --- | --- |
| Question | One evergreen question ("how is EMI calculated?") | A moment or a plan ("Ramadan 2027 bazar budget") |
| Calculators | Leads to exactly one | Points to several, plus guides |
| Format | TSX components, EN + BN required | Markdown file; Bangla required, English optional |
| Dates | Reviewed and updated | Dated; update or retire when the moment passes |

If a topic is really one evergreen question that a guide already answers, improve the guide instead of writing a post (one page per intent, AGENTS.md rule 10).

## How it works

```
content/blog/<slug>.bn.md        a post in Bangla (required)
content/blog/<slug>.en.md        the same post in English (optional)
src/blog/
  posts.ts        reads content/blog at build time (node:fs, server only): allBlogPosts, getBlogPost, blogListing…
  frontmatter.ts  the tiny front matter reader (key: value, JSON strings and arrays)
  markdown.ts     the Markdown subset parser (pure, tested) → markdown-view.tsx renders it as React
  validate.ts     the rules below; blog.test.ts runs them on content/blog
  metadata.ts     page metadata (canonical, hreflang, Open Graph article, RSS link) and the RSS response
  rss.ts          RSS 2.0 builder
src/app/(en)/blog, src/app/bn/blog   index, [slug] and feed.xml routes (all static)
src/components/pages/blog-pages.tsx  index, post and "not translated yet" pages
```

- **No registry to edit.** Adding the file adds the post to both index pages, both RSS feeds, the sitemap and the related calculators' pages ("ব্লগে পড়ুন: …", the newest two per calculator).
- **Bangla-only posts.** `/bn/blog/<slug>` is the post. `/blog/<slug>` still exists, so the language switch never 404s: it says the post is in Bangla, links to it, and is `noindex` with its canonical set to the Bangla URL. The English index and feed list the post in Bangla. hreflang and the sitemap list only the languages a post exists in.
- **No dependency.** Markdown is parsed by `src/blog/markdown.ts` and rendered as React elements, never as raw HTML, so a post cannot inject markup or scripts.
- **Feeds:** `/bn/blog/feed.xml` and `/blog/feed.xml`, linked from every blog page's `<head>` and from the index.
- **Social image:** posts use the shared `/og.png` for now. Per-post images (like guides') would need the OG script in `scripts/og`.

## Writing a post

Create `content/blog/<slug>.bn.md`. The slug is lowercase-with-dashes, in English letters, and names the topic (add the year only for a yearly topic: `ramadan-bazar-budget-2027`).

```markdown
---
title: "H1 and card title, in Bangla"
seoTitle: "<title> without the site name, 20–60 characters (optional; defaults to title)"
description: "Meta description, card text and RSS summary: 90–175 characters in Bangla"
publishedOn: 2026-12-13
keywords: ["বাংলা সার্চ", "english search", "banglish search"]
related: ["unit-price-calculator", "percentage-calculator"]
---

Opening paragraph: the direct answer or the key date/number first.

## A question-shaped heading

Body text with [links to calculators](/calculators/unit-price-calculator) and
[guides](/guides/percentage-calculation). Write site links WITHOUT /bn.

| Item | Amount |
| --- | ---: |
| Rice | ৳800 |

> A one-paragraph summary or a key note.
```

Supported Markdown: `##`/`###` headings, paragraphs, `-` and `1.` lists, `>` notes, tables (`---:` right-aligns a column), `---`, `**bold**`, `*italic*`, `` `code` ``, `[text](/path)` and `[text](https://…)`. No raw HTML and no `#` H1 (the title is the H1). Optional `updatedOn: YYYY-MM-DD` after a substantive edit.

For an English version, add `<slug>.en.md` with the same slug (description 100–165 characters).

### Rules (checked by `npm run test`, see `src/blog/validate.ts`)

1. A Bangla version exists for every slug.
2. `seoTitle` 20–60 characters, no "HisabBD"; description within the lengths above; titles unique within a language and not reused from a calculator or guide.
3. `publishedOn` (and `updatedOn`) are real dates.
4. Keywords include at least one Bangla and one English/Banglish search.
5. `related` names at least one existing calculator.
6. The body has at least 350 words, no `#` H1, at least 2 links to calculators or guides, every site link resolves, and external links use `https://`.

### Editorial rules (for review; tests can't check these)

- **Start from a real search** in Bangla, English and Banglish, and put it in the title, first paragraph and keywords. Record it in `docs/growth-plan.md` (Blog section).
- **Time it:** calendar topics (Ramadan, Eid, Boishakh, the budget, exam results, the tax deadline) go live 4–6 weeks before their peak.
- **Never guess a regulation, rate or price.** Cite and date it, or make it the reader's input ("put in your bank's current rate"). Example prices and rates are labelled as examples. Moon-sighting dates say "চাঁদ দেখা সাপেক্ষে" and "আনুমানিক".
- **Worked numbers must match the site's calculators** (compute them with the calculator's `logic.ts`, not by hand).
- **Useful on its own:** a worked example, a table or checklist, and a clear next step to a calculator. No filler, no keyword stuffing, no near-duplicate posts.
- **Privacy and identity:** say that inputs stay on the device; Bangla first; ৳ and lakh grouping (`৳1,00,000`); Western digits in Bangla text (`docs/i18n.md`).

## Weekly publishing

The owner decided posts publish directly, with no pull-request review. A scheduled task on the owner's machine (`hisabbd-weekly-blog-post`, Mondays 10:00) writes one Bangla post a week in a scratch worktree and pushes it straight to `main`, which Vercel deploys. Because nobody reviews it first, every run must pass all of these before it pushes, and skips the week otherwise:

1. **Real demand, original topic:** before writing, collect evidence that people search for it, and record it in the Growth plan row:
   - Google autocomplete (bn, BD) lists the main phrase or a year variant of it (`https://suggestqueries.google.com/complete/search?client=firefox&hl=bn&gl=bd&q=…` returns the suggestions as JSON);
   - Google Trends (Bangladesh, 5 years) shows interest next to the anchor term "রোজা কবে" (method in growth-plan.md → Demand check; needs a browser, so a run without one records autocomplete and page one only);
   - page one of Google has a gap HisabBD can fill (a calculation, a worked example, a cited rule).

   No evidence, no post. Use the commonest phrasing found in the title and keywords. The topic must not already be answered by a post, guide or calculator page (one page per intent).
2. **Correct facts:** every rule-dependent claim from a fetched source, named and dated in the text; worked numbers computed with the calculator's own `logic.ts`.
3. **Independent check:** a separate reviewer agent re-fetches the sources, checks every fact, and confirms the post is useful and not a duplicate.
4. **Green build:** `npm run lint`, `typecheck`, `test` (the blog rules above) and `build` all pass, and the built page and feed show the post.

The commit adds only the post and the Growth plan row. A thin or wrong post hurts the whole site's standing with Google, so a skipped week is always better than a weak post.
