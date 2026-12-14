# Growth and search plan (Nov 2026 – Jul 2027)

How HisabBD gets indexed, ranks for what people in Bangladesh actually search, and grows repeat visitors. Written 28 October 2026 against the live site `https://bd-hisab.vercel.app`.

Items are numbered so agents can pick one up ("implement C2", "do Q1"). Shipped items are marked ✅ and listed under Status. Every new calculator must still follow the hard rules in [`../AGENTS.md`](../AGENTS.md): privacy, both languages, pure logic, and no guessed regulations.

## Blog: one post a week (started 13 Dec 2026)

Dated, timely posts at `/bn/blog` (Bangla first, English optional); format and rules in [`blog.md`](blog.md). A weekly scheduled task writes each new post and publishes it directly to main after checking its own work (see blog.md → Weekly publishing). Pick topics 4–6 weeks before their peak.

Every post needs demand evidence before it is written (blog.md → Weekly publishing, check 1). Record it in the row.

| ID | Post | Target queries (evidence) | Status |
| --- | --- | --- | --- |
| B1 ✅ | `ramadan-bazar-budget-2027`: Ramadan 2027 bazar list and budget (list, unit prices, +10%, zakat) | রমজানের বাজার লিস্ট, রোজার বাজার লিস্ট, bazar list (index 152, see below; autocomplete has "রমজানের বাজার লিস্ট ২০২৬"; page one is Facebook, YouTube and thin lists, none does the budget maths) | Live 13 Dec 2026, retitled 14 Dec to "বাজার লিস্ট"; peak late Jan – early Feb 2027 |
| B2 ✅ | `monthly-savings-plan-2027`: how much to save from salary, emergency fund, DPS/FDR/Sanchayapatra | টাকা সঞ্চয় করার উপায়, আয়ের কতটা সঞ্চয় করা উচিত (সঞ্চয় 463; "People also ask" has the second; page one is MetLife and Prothom Alo with generic tips) | Live 13 Dec 2026, retitled 14 Dec; peak January. Harder to rank: strong competitors |
| B7 | Ramadan and Eid ul-Fitr 2027: when they start and how many days are left (date difference calculator; dates only as "subject to moon sighting", cited) | রোজা কবে ২০২৭, ঈদুল ফিতর ২০২৭ কত দিন বাকি (index 100, weekly peaks of 46–100 before each Ramadan; no HisabBD page has this intent) | **Next.** Publish early January 2027 |
| B3 | Eid ul-Fitr 2027 budget and salami: shopping, travel, bonus (salary, discount, expense split) | ঈদ বোনাস 15, ঈদের সালামি 16 (low; autocomplete is mostly salami cards and captions, not budgets) | Optional; early Feb 2027 only if B7 does well |
| B4 ✗ | ~~SSC 2027 GPA~~ | ssc gpa calculator 115 | Dropped: `/guides/ssc-hsc-gpa-calculation` and the calculator already answer it (one page per intent). Refresh that guide before the results instead |
| B5 | Pohela Boishakh 1434: Bangla date, halkhata and the new-year budget | বাংলা তারিখ 1,277 (evergreen, already served by `/bn/calculators/bangla-date-converter`); "পহেলা বৈশাখ ১৪৩৪" has no autocomplete yet | Re-check in February; publish early March 2027 only if demand shows |
| B6 | Budget FY2027-28: what changed for salaried people (only from the published budget, cited) | করমুক্ত আয়সীমা (autocomplete shows a version for every year) | Publish the week the budget is placed (June) |
| B8 | 9th pay scale: what a grade's new salary means in hand (only after the gazette, cited) | নবম পে স্কেল 71 over 5 years but 194 over the last 12 months, rising; autocomplete asks for a "বেতন ক্যালকুলেটর" | Only once the gazette is published |

### Demand check (14 Dec 2026)

There is no Search Console data per query yet and no paid keyword tool, so demand comes from three free signals:

1. **Google autocomplete** (bn, BD) shows which phrasings people actually type, and their year variants.
2. **Google Trends** (Bangladesh, last 5 years) compares terms. Trends shows only relative numbers, so every comparison includes the same anchor, "রোজা কবে". Index = the term's 5-year average ÷ the anchor's × 100.
3. **Page one of Google** shows whether HisabBD can offer something better than what ranks now.

| Term | Index | Term | Index |
| --- | --- | --- | --- |
| age calculator | 3,472 | ssc gpa calculator | 115 |
| বাংলা তারিখ | 1,277 | রোজা কবে (anchor) | 100 |
| সঞ্চয় | 463 | নবম পে স্কেল | 71 (194 last 12 months) |
| bmi calculator, gpa calculator | 367 | জমির হিসাব | 68 |
| loan calculator | 283 | salary calculator | 30 |
| বয়স ক্যালকুলেটর | 200 | dps calculator | 17 |
| zakat | 170 | ঈদের সালামি / ঈদ বোনাস | 16 / 15 |
| bazar list | 152 | এক ভরি সমান কত গ্রাম / বিকাশ ক্যাশ আউট চার্জ / যাকাত ক্যালকুলেটর | 9 / 6 / 6 |

Long Bangla phrases ("রমজানের বাজার লিস্ট", "সঞ্চয় করার উপায়", "সঞ্চয়পত্রের মুনাফা", "করমুক্ত আয়সীমা", "বিদ্যুৎ বিল হিসাব") read 0 in Trends. Trends drops low-volume terms, so 0 means "small", not "none": autocomplete still lists them. What this means:

- **Calculators bring the traffic.** English calculator names are searched far more than any blog topic (age calculator 3,472). Titles and pages for the calculators matter more than the blog.
- **Use the short, common phrasing** in titles: "বাজার লিস্ট", not "বাজার বাজেট"; "টাকা সঞ্চয় করার উপায়", not "সঞ্চয়ের পরিকল্পনা". Add the Banglish form ("bazar list") as a keyword.
- **Date questions peak hard and HisabBD can answer them.** Hence B7.

## First Search Console read (11 Dec 2026)

Last 3 months: 3,410 impressions, 1 click, average position 22.1; 2,260 impressions from Bangladesh. The sitemap shows
"Couldn't fetch" (last read 8 Nov) although `/sitemap.xml` returns 200 with all 160 URLs, and Google lists 31 pages
indexed, 129 not. Most queries are hidden; the visible ones are exact number lookups ("weight 50 height 162",
"bmi 22.67", "50000 5 percent interest per year", "1 lakh 1.5 interest per month"), so pages near page one now answer
those directly:

| Page | Was | Change |
| --- | --- | --- |
| `/guides/bmi-explained` | 664 impressions, position 15.4 | A BMI chart (150–180 cm × 45–90 kg, from the calculator's own logic); titles lead with "BMI chart" / "বিএমআই চার্ট" |
| `/calculators/interest-calculator` | 400 impressions, position 24.9; "interest rate calculator" at 7.9 | A quick table of yearly and monthly simple interest on ৳50,000 and ৳1,00,000 at 5–12%; English title leads with "Interest Rate Calculator" |
| `/bn/guides/percentage-calculation` | "শতাংশ বের করার নিয়ম" at 9.5 | Bangla description starts with "শতাংশ কিভাবে বের করে" |

Next read: early January 2027. Discount guide (345 impressions, position 15.9) had too few visible queries to act on.

## Next: HSC results, more guides, search and answer engines (written 29 Oct 2026)

**Core-value gate.** Nothing below ships unless it passes all five checks:

1. A HisabBD calculator answers the question, or the page leads to one on its first screen.
2. Every rule it states (grades, dates, fees, GPA requirements) cites an official source with a checked-on date. No rumours and no "expected" figures.
3. It is written Bangla-first, with equal English.
4. No input leaves the device, and no result appears in a URL or an analytics event.
5. It is static and fast on a phone.

**Why this order.** HSC 2026 results are published on **Saturday 31 Oct 2026 at 11:00**. The date was moved from 29 Oct ([Daily Star](https://www.thedailystar.net/news/education/news/hsc-2026-results-october-31-how-check-your-results-online-and-sms-4308776)). Re-evaluation applications run **1–7 Nov**. The site is **not indexed yet**: a `site:` search on 29 Oct returned nothing. Search therefore can't catch the results-day peak, and that traffic has to come from sharing (D1). Search and AI answers pay off later, during the admission season (Nov 2026 – Feb 2027) and around the 2027 SSC and HSC results. The pages built now are for those.

### Before results (29–31 Oct)

| ID | Who | What |
| --- | --- | --- |
| H0 | Owner, today | T1: verify Google Search Console and Bing Webmaster Tools, submit `/sitemap.xml` (108 URLs) and request indexing for the SSC/HSC GPA calculator and guide in both languages. Bing counts twice, because its index also feeds ChatGPT search, Copilot and DuckDuckGo. |
| H1 | Agent | Refresh the SSC/HSC GPA calculator and guide for results season. Add a dated "HSC 2026 results" note that links to the official result sites and the board's re-evaluation notice. Add a FAQ for "my result's GPA differs from my own calculation" (the 4th subject and the 5.00 cap), then set `updatedOn`. Keep the evergreen title, with no "2026" in it. **Link to the official notice instead of copying SMS formats:** news reports disagree on the short code (16140 vs 16222), which is exactly the kind of error we don't repeat. |
| H2 | Owner, 31 Oct from 11:00 | D1: one helpful post per HSC or admission Facebook group, with a worked example ("GPA 4.83 with your 4th subject? Here's how it's calculated") and the calculator link. Answer replies; don't repost. |

### Re-evaluation window (1–7 Nov)

| ID | What | Target queries |
| --- | --- | --- |
| H3 | Guide 21: "খাতা চ্যালেঞ্জ: আবেদন করবেন কি? এক গ্রেড বাড়লে জিপিএ কত বাড়ে" / "HSC re-evaluation: will a higher grade change your GPA?". Worked examples from the calculator (what one grade up does to the GPA, with and without the 4th subject, and at the 5.00 cap). Dates, fee and process come only from the board notice. Links go to and from the GPA calculator and the GPA guide. Live by 1 Nov, and update it every year. | এইচএসসি খাতা চ্যালেঞ্জ, পুনঃনিরীক্ষা, hsc rescrutiny, board challenge |

### Admission season (Nov 2026 – Feb 2027)

| ID | What | Target queries |
| --- | --- | --- |
| H4 ✅ (folded) | **No separate page.** Checked 29 Oct: the marks → grade table is already in the GPA guide, and the separate pass rule for written, MCQ and practical parts has no official source (only Q&A sites), so a separate page would be thin and would split one intent. Instead, the GPA guide's grade-table heading now reads "কত নম্বর পেলে A+…", its short answer gives the marks for A+, A and A-, and the calculator has the matching keywords. Revisit if Search Console shows grading queries landing on the wrong page. | কত নম্বর পেলে A+, hsc grading system, grade point table |
| H5 | Guide 23: "ভর্তিতে জিপিএ কীভাবে লাগে". Covers combined SSC+HSC GPA, GPA without the 4th subject (the calculator already shows it) and per-subject grade minimums. Its table is filled **only** from published 2026-27 circulars: DU applications open 11 Nov, and medical waits for the DGME notice. Bump `dateModified` as each circular arrives. It leads into N13. | ভর্তির জন্য জিপিএ কত লাগে, চতুর্থ বিষয় ছাড়া জিপিএ, medical admission gpa requirement |
| H6 | N13 admission score calculator: build one preset per circular as each is published (see §6). | — |
| H7 | Guide 24, optional: HSC GPA to percentage or CGPA for applications abroad. The honest answer is that no official conversion exists, so show what applicants are asked for and say to use transcript marks. Do it only if it can be sourced and Trends shows demand. Otherwise drop it. | hsc gpa to percentage |
| H8 | Guide 25: "স্কুলে ভর্তির বয়স: 1 জানুয়ারি অনুযায়ী বয়স হিসাব" → Age calculator. Write it only from the 2027 school admission policy (Nov–Dec lottery season). | ভর্তির বয়স হিসাব, class 1 admission age |

Also in season: the next general BCS circular is the **52nd**, planned for November 2026 with no exact date yet ([Prothom Alo, 24 Sep 2026](https://en.prothomalo.com/youth/education/su7x69iyig)). The 50th came out in Nov 2025, and the 51st was a special BCS for doctors (circular 24 Sep 2026), which the job-age guide already cites. When the 52nd circular publishes, check its age limit and reference date against the BCS preset in `src/calculators/job-age/logic.ts` and the guide, then bump `updatedOn`. The electricity guide is built (appliance units; see Status).

**Guide cadence:** at most 2 guides a week. Each is 600–1,200 words, passes `seo-criteria.test.ts` and opens with a quick answer (L2). On a young domain, 25 strong guides beat 100 thin ones: Google's scaled-content rules penalise volume without substance.

### Search and answer engines

| Engine | How it finds pages | What we do |
| --- | --- | --- |
| Google, including AI Overviews and Gemini | Search Console, sitemap, links | H0/T1, links (D1–D5) |
| Bing, which also powers ChatGPT search, Copilot, DuckDuckGo and Yahoo | Webmaster Tools, sitemap, IndexNow | H0/T1, L1 |
| Brave Search | Its own index. No webmaster tools or sitemap submission; it finds pages through links and opted-in Brave users' visits | Links and real visits (D1, D4) |
| Perplexity, ChatGPT, Claude | Their own search crawlers plus the indexes above | Already allowed: `robots.txt` allows `*` |

| ID | Who | What |
| --- | --- | --- |
| L1 | Agent | (= T10) IndexNow: a key file in `public/` and a CI step after each production deploy that submits changed URLs (from the sitemap's `lastModified`). Bing and Yandex recrawl within hours instead of weeks. No runtime dependency. |
| L2 ✅ (guides) | Agent | **Built for all 21 guides:** a required `answer` / `answerBn` in `GuideMeta`, shown first under "The short answer" / "সংক্ষেপে উত্তর" and used as the `Article` `abstract`; `seo-criteria.test.ts` checks every guide has one. Calculator pages still to do; their tool already sits at the top. The original brief: **Answer-first pages.** Add a shared `QuickAnswer` block at the top of every guide and calculator content page: a 2–3 sentence direct answer containing the key number. Use question-shaped H2s in the words people search, one self-contained idea per paragraph, tables for scales and rates, a worked example, and a "Sources (checked <date>)" list. Add a test that every guide has a quick answer in both languages. AI engines quote self-contained passages, and Google uses them for featured snippets. Do the HSC pages first, then the other 20 guides. |
| L3 | Owner | Decide on AI *training* crawlers (GPTBot, ClaudeBot, Google-Extended, CCBot). Search and answer crawlers are already allowed. **Recommendation: keep allowing them.** The pages are public and free and hold no user data, and being in models' knowledge helps "HisabBD" brand recall. |
| L4 ✅ | Agent | **Built** as `/llms.txt`, prerendered from the registries (`src/lib/seo/llms-txt.ts`), with each guide's short answer. The original brief: `public/llms.txt`, a plain-text index of every calculator and guide in both languages, generated from the registries at build time. It's cheap, but no major engine has confirmed using it, so it comes after L1 and L2. |
| L5 | Owner → agent | (= T7) A contact page, a "How we check our numbers" methodology section and `sameAs` links to an official Facebook page. Engines weigh who stands behind education and money answers. Blocked on a public email. |
| L6 | Owner | Measure AI referrals with a saved GA4 exploration on session source (chatgpt.com, perplexity.ai, copilot.microsoft.com, gemini.google.com). No new events, so privacy is unchanged. |

### Not doing (fails the core-value gate)

- "HSC result 2026 check / marksheet / result by roll" pages. We have no tool for this, can't be more accurate than the boards, and news sites own those searches. H1's single link to the official site is enough.
- Rumour or "expected" pages (result dates, GPA cutoffs before the circulars are out).
- A year in evergreen titles, mass "GPA for N subjects" pages, or AI-spun bulk posts.
- Anything that puts grades or GPAs in URLs or analytics. Share-as-image (S1) already covers sharing.

### Order

| When | Items |
| --- | --- |
| 29–30 Oct | H0 (owner), H1, L1 |
| 31 Oct | H2 |
| by 1 Nov | H3 |
| 29 Oct | ✅ H4 folded into the GPA guide, ✅ L2 for all guides, ✅ L4 |
| 1–7 Nov | Board challenge guide: add the fee and process once the board notice publishes |
| Nov, when published | 52nd BCS circular → job-age refresh |
| from 11 Nov | H5 and H6 as circulars publish (DU applications open 11 Nov) |
| Nov–Dec | H8, L2 for calculator pages, L5; H7 only if it passes the gate |
| Weekly | Search Console and Bing: indexed pages and the GPA pages' queries; AI referrals (L6) |

## Ten traffic plans (written 1 Nov 2026, revised after keyword research; all shipped 1 Nov 2026)

Chosen against the core-value gate above. Keyword research ran as four parallel agents (Sonnet for finance and health, Haiku for converters and a gap scan) using live search results; there are no volume tools, so demand is judged from who ranks, Bangla Q&A and news coverage, and textbook use. Each plan ships as one commit on `main`.

| # | Plan | Target searches (from research) | Evidence and decision |
| --- | --- | --- | --- |
| P1 ✅ | Board challenge guide: the official 2026 fee and process | এইচএসসি খাতা চ্যালেঞ্জ ফি, board challenge 2026 | Applications 1–7 Nov; ৳150 per paper confirmed by Prothom Alo and The Daily Star |
| P2 ✅ | Pregnancy due date calculator | ডেলিভারির তারিখ, প্রেগন্যান্সি ক্যালকুলেটর, কত সপ্তাহ, edd calculator | Only Indian Bangla tools rank. Bangla title leads with “ডেলিভারির তারিখ”. No cycle-length adjustment (no authoritative source) |
| P3 ✅ | Simple and compound interest (সরল ও চক্রবৃদ্ধি মুনাফা) | চক্রবৃদ্ধি মুনাফা নির্ণয়, সরল মুনাফার সূত্র, compound interest calculator | Class 8–10 textbook topic: the ranking pages have no calculator, and the calculators are Indian (₹). Use textbook notation (I = Pnr, C = P(1 + r)ⁿ) and a year-by-year table |
| P4 ✅ | Weight converter: মণ, সের, ছটাক, তোলা ↔ kg, g, lb | ১ মণ কত কেজি, ছটাক কত গ্রাম | Strong Bangla demand, one weak Bangla tool. Show both the 40 kg market মণ and the traditional 37.32 kg |
| P5 ✅ | Height converter: feet-inches ↔ cm, m (plus হাত, গজ) | 5 ফুট 4 ইঞ্চি কত সেমি, feet to cm | Job circulars (police, BGB) give height in feet-inches. Medium demand, no Bangla tool |
| P6 ✅ | Fever check and °F ↔ °C converter | জ্বর কত হলে, ১০০ ডিগ্রি জ্বর কত সেলসিয়াস | The fever intent beats a bare converter. Threshold 38 °C / 100.4 °F (NHS), cited; no diagnosis |
| P7 ✅ | Calorie calculator (BMR and daily calories) | ক্যালরি ক্যালকুলেটর, দৈনিক কত ক্যালরি দরকার, BMR calculator | Mifflin–St Jeor (Am J Clin Nutr 1990), with activity multipliers labelled as a convention. Adults only. No Bangladeshi competitor |
| P8 ✅ | Rod (steel bar) weight calculator | রডের ওজন হিসাব, rod weight calculator bangladesh | Gap scan's top pick (construction). Weight follows from steel's density (d²/162 kg per metre), and prices are user-entered |
| P9 ✅ | Calculator pages list every guide for them; guides hub grouped by topic | (internal links) | More pages per visit; each guide linked from more places |
| P10 ✅ | “How we check our numbers” page: every rule-dependent figure with its source and checked date, generated from the data files | (trust for health and money pages) | Health calculators added this round need visible methodology |

**Backlog from the research (not this round):**

| Idea | Why later | When |
| --- | --- | --- |
| Fitra calculator | The Islamic Foundation sets the rate yearly; make it a dated input | Publish mid-January 2027 |
| Ovulation / fertile window | A mode of the pregnancy page, with a “not contraception” note | After P2 data |
| Infant vaccine dates (EPI) | Strong demand, but the 2026 schedule is changing (typhoid vaccine); needs the official DGHS table | When the official table is found |
| Faraiz (inheritance) | Highest demand, but the rules need scholarly and legal review | After a reviewed rule set |
| Tax rebate | Blocked with N8 on the Finance Act Schedule 2 text | Before the July 2027 filing |
| Brick, sand and cement estimate | Mortar ratios and dry-volume factors are conventions; needs an engineering source | After P8 |

**Skipped:** taka to dollar (needs live rates), sehri and iftar times (must come from the Islamic Foundation timetable, not computed), gas and WASA bills (no published tariff tables found), loan prepayment (each bank's own fees), and average or ratio pages (too thin).

## Round 3: tools people come back to (started 2 Nov 2026)

Research ran in parallel (competitor scan, seasonal calendar, mess and cash keywords) and building ran in parallel too: Sonnet agents built calculators in separate git worktrees while the lead built others, then the lead reviewed, fixed and shipped each one. The aim this round is repeat visits: monthly and daily tools, plus work-related calculators for a large mobile audience.

| Shipped | What | Why it brings people back |
| --- | --- | --- |
| ✅ Mess meal calculator | Meal rate, each member's cost and balance, the manager's cash | A monthly ritual in student and worker messes; no Bangla web tool found |
| ✅ Cash counter | Notes and coins by denomination → total | Daily use for shops and cash handlers |
| ✅ Overtime pay | Labour Act 2006 s.108, twice the ordinary rate; divisor entered by the user because no official text sets one | Monthly payday check for garment and factory workers |
| ✅ Ovulation calculator | NHS 10–16 days before the next period, next three periods | Monthly; pairs with the pregnancy calculator |
| ✅ Homepage picks | Leads with Bangladesh-specific tools | First screen shows what makes HisabBD different |
| ✅ Job exit benefit (Labour Act gratuity and compensation) | Retrenchment, discharge, termination, resignation under the 2026 text; day divisor entered by the user | A one-off but high-stakes question |
| ✅ Earned leave (Labour Act s.117) | Accrual by establishment type, caps, carry-forward, encashment under s.11 and s.119 | Yearly, and on leaving a job |
| ✅ Expense split | Equal shares and who pays whom, in whole paisa | Every trip and picnic |
| ✅ Work & Wages category | Salary, overtime, leave, job exit, job age; category pages rewritten | A landing page for Labour Act searches |
| ✅ Gratuity guide | The s.2(10) formula, the six-month rule, 30 or 45 days, when it is paid | A distinct search: “gratuity calculation” |
| ✅ Government retirement date (PRL) | Civil Service Act 2018 ss.43, 44, 47; the exact day is an openly stated assumption | Countdown people check again; the agent found the 1974 Act repealed |
| ✅ Labour Act 2026 amendment guide | What changed for pay and leave, quoted from Act No. 43 of 2026 | Timely: the law took effect on 10 April 2026 |
| ✅ Work hours and overtime hours | In/out times and breaks → hours worked, overtime beyond 8 a day (s.100), the week against 48 and 60 (s.102); night shifts handled | A weekly or monthly check before payday; feeds the overtime pay calculator |
| ✅ Flat rate to real interest rate | NGO and bank flat-rate loans, monthly or weekly, optional upfront fee → real reducing-balance and effective rates (bisection solver). No MRA cap stated: the circular could not be read | “flat rate to reducing rate”, “এনজিও ঋণের কিস্তি”; a check before every loan |
| ✅ Time calculator (hours and minutes) | Add or subtract durations → hours and minutes, decimal hours, minutes, days | “ঘণ্টা মিনিট যোগ”, “time calculator”; pairs with work hours and overtime |
| ✅ Unit price comparison | 2–10 packs → price per kg, litre or piece (hali = 4, dozen = 12), cheapest and saving | “কোনটা সস্তা”, “কেজি প্রতি দাম”; every shopping trip |
| ✅ House rent law guide | Premises Rent Control Act 1991 quoted section by section (standard rent s.15, advance s.10, receipts s.13, eviction s.18); common myths checked against the text | “বাড়ি ভাড়া আইন”; tenants and landlords, especially near January rent rises |

**Watch list: build the same day the official text appears** (from the seasonal research, 2 Nov 2026):

| Trigger | Page | Status |
| --- | --- | --- |
| DU 2026-27 admission circular (applications open 11 Nov) | Guide: dates, units, minimum GPA; then a GPA-marks calculator | Dates and exam marks reported; GPA rules not yet published |
| MBBS 2026-27 DGME circular | Merit marks calculator | Not published |
| DSHE school admission policy 2027 | Class 1 age-on-1-January calculator | Reports conflict on the age range; wait for the policy |
| Ministry of Public Administration holiday list 2027 | Holidays and long-weekend planner | Re-checked 2 Nov 2026: not published; only third-party projections (2026's came on 10 Nov 2025) |
| 52nd BCS circular | Job-age calculator update and guide | Re-checked 2 Nov 2026: not published |
| Islamic Foundation fitra rate 2027 | Fitra calculator | Expected near Ramadan (about 8 Feb 2027) |
| NBR 2026-27 income tax circular (Schedule 2) | Income tax calculator | Blocked: Finance Act 2026 passed, but press reports conflict on the threshold (৳3.5, 3.75 or 4 lakh); needs the Act or NBR PDF |
| Official Bangladesh EPI routine schedule (DGHS or WHO WIISE table) | Baby vaccine date calculator | Researched 2 Nov: not machine-readable; reports conflict on typhoid vaccine timing (9 vs 15 months). Owner: save the DGHS card or WHO table PDF into the repo |
| BDS/PWD brick size and a mortar dry-volume factor | Brick, sand and cement estimator | Researched 2 Nov: only a 2017 news report for the BSTI size; no authoritative dry factor. Owner: provide the specification text |

## Status (updated 1 Nov 2026)

### Shipped on `main`, 1 Nov 2026 (one commit per plan)

| Plan | Commit | Live at |
| --- | --- | --- |
| P1 Board challenge 2026 fee and process | `93f4c6f` | `/guides/board-challenge-gpa` |
| P2 Pregnancy due date calculator | `d87869b` | `/calculators/pregnancy-calculator` |
| P3 Simple and compound interest | `fe876b4` | `/calculators/interest-calculator` |
| P4 Weight converter (মণ, সের) | `01a7919` | `/calculators/weight-converter` |
| P5 Height converter | `b345bfb` | `/calculators/height-converter` |
| P6 Fever temperature converter | `dfeebef` | `/calculators/temperature-converter` |
| P7 Calorie calculator | `d879cd2` | `/calculators/calorie-calculator` |
| P8 Rod weight calculator | `65b79cb` | `/calculators/rod-weight-calculator` |
| P9 All guides on calculator pages; hub grouped by topic | `0d65f51` | `/guides` |
| P10 How we check our numbers | this commit | `/methodology` |

The site went from 24 to 31 calculators (62 calculator pages with Bangla), plus `/methodology` in both languages. Every new page has worked examples pinned by tests, dated sources where a rule or medical guidance applies, Bangla and English content, at least two inbound links, preview images, and an entry in the browser tests.

## Status (29 Oct 2026)

### Built on branch `feat/calculator-answers-electricity-guide` (not yet merged)

| Item | What | Where |
| --- | --- | --- |
| C2 (22) | Guide: how many units an AC, fan or fridge uses, from watts and hours, and what those units add to a bill under the June 2026 slabs. It targets "এসি চালালে কত ইউনিট বিদ্যুৎ খরচ হয়", which the calculator page didn't cover. Example bills are pinned by tests in `electricity/logic.test.ts`; slab rates come from the tariff data. Appliance watts are labelled as examples. | `/guides/electricity-units-appliances`, `src/guides/electricity-units-appliances/` |
| L2 (calculators) | **Decided against a short-answer box on calculator pages.** The tool is already first, and FAQ #1 is the direct answer, marked up as `FAQPage`; a box would repeat it on the same page. Instead `/llms.txt` now carries each calculator's first FAQ. | `src/lib/seo/llms-txt.ts` |
| N8 | Income tax checked 29 Oct. Confirmed: Finance Act 2026 (Act No. 96, 30 June 2026) s.160 puts the AY 2026-27 to 2030-31 rates in its Schedule 2 Part 1, and Parliament passed the revised ৳4 lakh general threshold (Manab Zamin, 30 Jun 2026; the ৳3.75 lakh figure was the original proposal). **Still blocked:** Schedule 2 is printed separately and not on bdlaws, and nbr.gov.bd blocks automated downloads (403), including the 2026-27 income tax circular. The women/65+ threshold (৳4.25 vs 4.5 lakh) and the minimum tax still conflict in secondary sources. **Owner:** download the NBR circular PDF in a browser and add it to the repo, and the agent can build N8 from it. | |

### Shipped in PR #9 (`feat/grading-guide-quick-answers`)

| Item | What | Where |
| --- | --- | --- |
| L2 (guides) | Short answer at the top of all 21 guides in both languages, as `Article` `abstract` too; a test requires one per guide; the duplicate "short answer" sections in three guides were removed or renamed | `src/guides/*/meta.ts`, `components/pages/guide-page.tsx` |
| L4 | `/llms.txt` from the registries, with every calculator and guide in both languages | `src/app/llms.txt/route.ts`, `src/lib/seo/llms-txt.ts` |
| H4 (folded) | "কত নম্বর পেলে A+" targeted in the GPA guide's grade-table heading and short answer, plus calculator keywords; no separate page (see H4) | `src/guides/ssc-hsc-gpa-calculation/` |
| – | Facts corrected: the next general BCS is the 52nd (Nov 2026, date not set) | this file |

### Shipped in PR #8 (`plan/hsc-results-seo-geo`)

| Item | What | Where |
| --- | --- | --- |
| H1 | SSC/HSC GPA calculator: "Results and board challenge" section (official result site, HSC 2026 dates with source) and a board-challenge FAQ in both languages; the GPA guide links to the new guide and is marked updated 29 Oct | `src/calculators/ssc-hsc-gpa/`, `src/guides/ssc-hsc-gpa-calculation/` |
| H3 | Guide 21: board challenge. It opens with a short answer and covers how much one grade higher adds, three worked examples (pinned by tests in `ssc-hsc-gpa/logic.test.ts`), what is re-checked, and dated sources. **No fee is stated**: the 2026 notice wasn't out on 29 Oct. Once it is, add the fee and process from it and set `updatedOn` | `/guides/board-challenge-gpa`, `src/guides/board-challenge-gpa/` |
| L1 / T10 | IndexNow after every production deploy; run it by hand once with "all" ticked after merging | `scripts/indexnow.mjs`, `.github/workflows/indexnow.yml`, `public/<key>.txt` |

### Shipped: merged in PR #1 and live on bd-hisab.vercel.app (verified 28 Oct 2026)

| Item | What is live | Where |
| --- | --- | --- |
| N1 | Government Job Age Calculator: age on the circular date, BCS (21–32) / other jobs (18–32) / custom presets, relaxation years, eligible birth-date window, borderline warning, "Rules last reviewed" date | `/calculators/government-job-age-calculator`, `/bn/…` |
| N2 | SSC & HSC GPA Calculator: 5.00 board scale, 4th-subject bonus, 5.00 cap, fail on a main-subject F | `/calculators/ssc-hsc-gpa-calculator`, `/bn/…` |
| N3 | Land Area Calculator: decimal/katha/bigha/acre/sq ft/… conversion, area from sides (rectangle, four sides, triangle), editable katha size | `/calculators/land-calculator`, `/bn/…` |
| N4 | Taka Amount in Words: English (lakh/crore and million) and Bangla words, Bangla digits, copy per line | `/calculators/amount-in-words`, `/bn/…` |
| T3 | One root layout per locale: Bangla pages ship `<html lang="bn">` in the server HTML | `src/app/(en)/layout.tsx`, `src/app/bn/layout.tsx` |
| T4 | Unknown URLs (English and `/bn`) return a real 404, `noindex`, with a Bangla line and a link to `/bn` | `src/app/global-not-found.tsx` |
| T5 | Optional `updatedOn` in meta → "Rules last reviewed" line + sitemap `lastModified` | job-age calculator uses it |
| T7 (part) | `Organization` JSON-LD linked from `WebSite` as `publisher` | home pages |
| T8 | Embeddable calculators for other websites: `noindex`, no analytics, frameable only there, shares link to the full page; embed code under "Add this calculator to your website" on every calculator page | `/embed/<en\|bn>/<slug>` |
| T9 | Web app manifest (add to home screen) | `/manifest.webmanifest` |
| C1 (part) | Age Calculator Bangla title targets "জন্ম তারিখ দিয়ে সঠিক বয়স বের করুন" | `/bn/calculators/age-calculator` |
| – | Related links: Age → Job Age; GPA → SSC/HSC GPA; GPA pages point SSC/HSC students to the new calculator | |
| – | Sitemap grew from 40 to 48 URLs (24 pages × 2 locales) | `/sitemap.xml` |

### Shipped: merged in PR #2 and live (verified: `/guides` 200, sitemap 56 URLs)

| Item | What is live | Where |
| --- | --- | --- |
| C2 (1–3) | Guides hub + three guides (Bangla-first, English too): government job age limit, SSC/HSC GPA with 4th subject, land measurement units. `Article` JSON-LD, sitemap entries, "Guides" in header and footer nav, "Read the guide" links on their calculators. | `/guides`, `/guides/<slug>`, `/bn/guides/…`; code in `src/guides/` |
| Q1 | Browser smoke tests (Playwright 1.64.1, Chromium): every calculator in both locales, home search, embeds and framing headers, guides, 404s, sitemap: `docker compose run --rm e2e` | `e2e/`, `playwright.config.ts` |
| Q2 | Stray `hisabbd-bangla-i18n.patch` removed | |

### Shipped: merged in PR #3

N9 Bangla date converter, N11 VAT calculator, guides 4–7 and Q4 CI (details below).

### Shipped: merged in PR #4 (personalization)

### Built on branch `feat/electricity-guides-categories` (not yet merged)

| Item | What | Where |
| --- | --- | --- |
| N12 | Electricity Bill Calculator from BERC's June 2026 orders (with the 4 June rollback): lifeline, progressive slabs, demand charge, prepaid rebate; meter rent and VAT "as reported" and editable; units, meter-reading and recharge modes | `/calculators/electricity-bill-calculator` |
| C2 (15–20) | 6 more guides: discount, profit/loss (markup vs margin), gross-to-net salary, days between dates, cheque amount in words, gold bhori/gram (20 in total) | `/guides/…` |
| C5 | Category pages as landing pages: own search titles/descriptions, an intro, the category's guides, `ItemList` JSON-LD; refreshed category descriptions; SEO test covers categories | `src/calculators/categories.ts`, `components/pages/category-page.tsx` |
| C6 | "Useful right now" on the home page: seasonal calculators (HSC/SSC results, Ramadan, Pohela Boishakh, budget) chosen from the visitor's date | `src/calculators/seasonal.ts`, `components/home/seasonal-picks.tsx` |
| N13 | Admission scores: still blocked. DU 2026-27 uses 100 exam + 20 GPA marks, but the GPA formula isn't officially published (sources conflict; checked 29 Oct). Re-check when DU applications open on 11 Nov | |

### Shipped: merged in PR #6 (zakat, gold, guides, SEO tests)

### Built on branch `feat/zakat-gold-guides-seo` (merged as PR #6)

| Item | What | Where |
| --- | --- | --- |
| N6 | Zakat Calculator: all common assets minus debts, silver or gold nisab (user choice, user-entered BAJUS prices), 2.5%, careful non-fatwa wording; live ~3 months before Ramadan 1448 | `/calculators/zakat-calculator` |
| N7 | Gold Price & Bhori Calculator: bhori/ana/roti/point ↔ grams, price with making charge, VAT included by default (fixed ৳2,500/bhori since FY2026-27) | `/calculators/gold-calculator` |
| C2 (8–14) | 7 more guides: Sanchayapatra profit, FDR vs DPS, bKash cash-out charge, VAT calculation, zakat nisab, BMI explained, Bangla calendar (14 in total) | `/guides/…` |
| Q7 | SEO criteria as tests (`seo-criteria.test.ts`): title and description lengths, unique titles, Bangla keywords, FAQs in both languages, at least 2 *shown* inbound links. Fixed what it found (Bangla date converter had 0 inbound links; BMI, land, amount in words and VAT had 1; some reverse links were hidden past the 3 shown) | `src/calculators/seo-criteria.test.ts` |

### Shipped: merged in PR #5 (share, savings, MFS)

### Built on branch `feat/share-savings-mfs` (merged as PR #5)

| Item | What | Where |
| --- | --- | --- |
| N5 | Sanchayapatra Profit Calculator: official IRD/NSD tiered rates (effective 1 Jul 2025, still in force Oct 2026), source tax 10% editable; FDR and DPS calculators with user-entered bank rates, source tax (Income Tax Act 2023) and FY2026-27 excise bands | `/calculators/sanchayapatra-calculator`, `/calculators/fdr-calculator`, `/calculators/dps-calculator` |
| N10 | bKash & Nagad Cash Out Charge Calculator: presets from the providers' own pages (checked 28 Oct 2026), two modes (charge for an amount, max cash for a balance) | `/calculators/mfs-cash-out-charge-calculator` |
| T6 | Per-page social preview images (1200×630, EN + BN) for every calculator, guide and home, rendered with real Chromium so Bangla shapes correctly; a test fails if one is missing | `public/og/`, `scripts/og/`, `npm run og` |
| S1 | "Share as image": a branded 1080×1080 result card drawn on the device, shared through the share sheet or downloaded | `src/lib/result-card.ts`, `ResultActions` |
| S2 | "Print or save as PDF" with a print stylesheet (calculator, inputs, result and page address only) | `ResultActions`, `print:hidden`, `globals.css` |
| Q6 | Age and Date Difference Bangla text converted to Western digits | |
| – | SEO landing-page criteria made a standing rule (AGENTS.md hard rule 10); new calculators linked from at least two existing pages (EMI, salary, VAT, amount in words) | |

### Built on branch `feat/personalization` (merged as PR #4)

| Item | What | Where |
| --- | --- | --- |
| P1 | Remembered settings per calculator: units, modes, scales, presets, katha size. Settings only, never personal values. Reset keeps them. | `src/lib/preferences.ts`, `usePreference` |
| P2 | "Your recent calculations" under every calculator (last 5: summary, time ago, Use again, remove, clear, save on/off) and on the homepage (latest 4). On by default; stays on the device. | `src/lib/calculation-history.ts`, `components/calculator/recent-calculations.tsx`, `components/home/home-recent-calculations.tsx` |
| P3 | Privacy pages (EN/BN) rewritten for local history and settings, with controls: save on/off and "Clear everything saved on this device" | `/privacy`, `components/layout/local-data-controls.tsx` |
| – | Browser tests: a unit survives a reload; history saved, used again, shown on home, cleared; turning saving off stops new entries | `e2e/personalization.spec.ts` |

### PR #3 details

| Item | What | Where |
| --- | --- | --- |
| N9 | Bangla Date Converter: today's Bangla date (আজকের বাংলা তারিখ), Gregorian ↔ Bangla on the revised 2019 calendar, season, weekday, Bangla-digit and Western forms; sourced (Dhaka Tribune 2019, Daily Star 2020) | `/calculators/bangla-date-converter`, `/bn/…` |
| N11 | VAT Calculator: add or remove VAT, Standard 15% plus reduced 10/7.5/5% presets for some goods and services (NBR VAT FAQ; PwC Tax Summaries reviewed 31 Jul 2026) or custom; paisa-exact; warns about the "15% of gross" mistake | `/calculators/vat-calculator`, `/bn/…` |
| C2 (4–7) | Four more guides: age from date of birth, CGPA, how EMI is calculated (with a full amortisation example and a flat-rate comparison), percentages. Worked numbers checked against the calculators. Seven guides in total. | `/guides/…` |
| Q4 | GitHub Actions CI on every pull request and push to `main`: `npm run check` plus the Playwright suite in the pinned image; traces uploaded on failure | `.github/workflows/ci.yml` |
| – | Smoke suite now 42 tests (16 calculators × 2 locales + site checks); pre-filled fields are cleared before the empty-submit check | `e2e/` |
| – | Docs: VAT and Bangla date specs, CI section, the digit convention corrected (older Age and Date Difference Bangla pages still use Bangla digits; convert them on next edit) | `docs/` |

### Open

| Item | Status / blocker |
| --- | --- |
| T1 Search Console / Bing, T2 custom domain, D1–D6 distribution | ⏳ **Owner action** (accounts, domain, posting) |
| T7 contact page + methodology | ⏳ Needs a public contact email from the owner |
| N8 Income tax | ⏳ Needs the official Finance Act 2026 / NBR slab text by ~10 Nov 2026, else July 2027 |
| N13 Admission score calculators (new) | ⏳ Blocked: 2026-27 circulars not yet confirmed (checked 28 Oct, see §6 N13 notes) |
| Refresh seasonal windows yearly (Ramadan 1449 dates) | ⏳ Before Jan 2028 |
| Q5 Branch protection on `main` requiring the CI checks | ⏳ **Owner action** (GitHub → Settings → Branches) |

## 1. Summary

The site is technically sound but **not yet visible in search**. A `site:` search returned nothing. Demand in its space is strong and seasonal, and it is crowded with new, often inaccurate calculator sites. HisabBD's edge is **accuracy with cited sources, full Bangla, speed and privacy**. The plan has four steps:

1. **Get indexed this week** (Phase 0).
2. **Ship calculators timed to Bangladesh's calendar**: BCS circular (1 Nov), HSC results and university admissions (Oct–Feb), tax deadline (30 Nov), Ramadan/zakat (~Feb 2027), Pohela Boishakh (14 Apr), SSC results and the budget (May–Jul).
3. **Win Bangla queries first.** Bangla search results have fewer good answers than English ones.
4. **Distribute where Bangladeshi users actually are**: Facebook groups, WhatsApp shares, university and job-prep communities.

### Next steps, in order (as of 28 Oct 2026)

N1–N4 and T3 shipped, so the bottleneck is now **getting indexed and getting the first links**.

| # | Action | Who | Item |
| --- | --- | --- | --- |
| 1 | Verify Google Search Console and Bing, submit `/sitemap.xml`, request indexing for `/`, `/bn` and the 4 new calculators in both locales | Owner | T1 |
| 2 | On BCS circular day (~1 Nov) post the job-age calculator in BCS-prep Facebook groups; post the SSC/HSC GPA calculator in HSC/admission groups now | Owner | D1 |
| 3 | Decide on a custom domain **before** outreach builds more links to `vercel.app` | Owner | T2 |
| 4 | Get the official AY 2026-27 slab text, or decide to skip tax until July 2027 (decide by ~10 Nov) | Owner → agent | N8 |
| 5 | ✅ Guides 1–3 + hub and smoke tests (PR #2, live); ✅ guides 4–7, Bangla date converter, VAT calculator and CI (branch `feat/date-vat-guides-ci`) | Agent | C2, Q1, N9, N11, Q4 |
| 6 | Admission score calculators: researched 28 Oct; ⏳ blocked until the 2026-27 circulars publish (see §6 N13 notes) | Agent | N13 |
| 7 | Next agent batch: T6 social images; savings certificates/FDR/DPS (N5) and MFS charges (N10) with dated official sources; Q6 digit cleanup | Agent | T6, N5, N10, Q6 |
| 8 | Require the CI checks before merging to `main` | Owner | Q5 |

## 2. Current state (audited 28 Oct 2026; re-checked after PR #1 deployed)

| Check | Status |
| --- | --- |
| Pages live, 200, static, cached on Vercel | ✅ |
| `robots.txt` allows everything and points to the sitemap | ✅ |
| `sitemap.xml`: 48 URLs (24 pages × 2 locales) with hreflang alternates; embeds excluded | ✅ (was 40) |
| Canonical + hreflang `en-BD` / `bn-BD` / `x-default` on every page | ✅ |
| JSON-LD: `Organization` + `WebSite` (home); `WebApplication`, `BreadcrumbList`, `FAQPage` (calculators) | ✅ (`Organization` added) |
| Bangla titles and descriptions on `/bn` pages | ✅ |
| `<html lang>` on `/bn` pages in the server HTML | ✅ `"bn"` (was `"en"`) |
| Unknown URLs | ✅ HTTP 404, `noindex` |
| Web app manifest | ✅ `/manifest.webmanifest` |
| GA4 loaded | ✅ (not loaded in embeds) |
| `google-site-verification` / `msvalidate.01` meta tags | ❌ absent (unless verified another way): T1 |
| Appears in search results (`site:bd-hisab.vercel.app`) | ❌ no results as of 28 Oct: T1 |
| Domain | ⚠️ `*.vercel.app` subdomain: weak brand, and moving later costs ranking: T2 |
| Contact / author / methodology info (trust signals for money and health topics) | ⚠️ About page only; no contact: T7 |
| Per-calculator social images | ⚠️ one shared `og.png`: T6 |

## 3. Demand analysis

> **Limits:** I had no access to keyword-volume tools, Google Trends data or Search Console for this site. The demand below is inferred from news cycles, the official calendar and how many competing calculator sites have appeared. **Validate it with Google Trends (region: Bangladesh, last 12 months)** by comparing the pairs in §3.4, and with Search Console data after about 4 weeks of indexing.

### 3.1 Calendar-driven spikes (verified dates)

| When | Event | Searches it drives | HisabBD response |
| --- | --- | --- | --- |
| 31 Oct 2026 (moved from 29 Oct) | HSC 2026 results published; re-evaluation applications 1–7 Nov | "HSC GPA calculator", "জিপিএ বের করার নিয়ম", 4th-subject rules | N2 |
| Nov 2026, date not set | 52nd BCS circular planned (the 50th came out in Nov 2025; the 51st was a special BCS for doctors, Sep 2026); government job entry age limit is 32 (2026 law) | "BCS age calculator", "চাকরির বয়স ক্যালকুলেটর", "age on circular date" | N1 + existing Age Calculator |
| Nov 2026 – Feb 2027 | University admission season | GPA requirements, GPA/CGPA conversions | N2, guides |
| 30 Nov 2026 | Individual income tax return deadline, AY 2026-27 | "income tax calculator 2026-27", "আয়কর ক্যালকুলেটর", rebate | N8 (only if sourced in time) |
| ~8 Feb 2027 (approx.) | Ramadan 1448 begins | "zakat calculator", "যাকাত হিসাব", nisab, gold price per bhori | N6, N7 (ship by 15 Jan) |
| 14 Apr 2027 | Pohela Boishakh 1434 | "আজকের বাংলা তারিখ", Bangla date converter | N9 (ship by 1 Apr) |
| May – Jul 2027 | SSC results | SSC GPA | N2 refresh |
| Early Jun 2027 | National budget / Finance Act; new rates from 1 Jul | Tax slabs 2027-28, savings certificate rates | N8 for AY 2027-28, N5 rate refresh |

### 3.2 Evergreen Bangladesh-specific demand

These are searches people make all year. Competitors already target all of them, which shows demand, but their quality is uneven.

- **Land measurement** (জমির হিসাব: শতাংশ, কাঠা, বিঘা, একর, বর্গফুট; area from side lengths). Large and stable demand, mostly in Bangla. → N3
- **Amount in words** (টাকা কথায়, for cheques, invoices and stamps; lakh/crore wording). → N4
- **Savings schemes** (Sanchayapatra/সঞ্চয়পত্র, FDR, DPS). Rates change by government order, and competitors disagree on current figures. → N5
- **Mobile financial service charges** (bKash/Nagad/Rocket cash-out per Tk 1,000). The reported mid-2026 bKash rate is Tk 14.90 via a Priyo Agent up to a Tk 25,000 monthly limit, otherwise Tk 18.50. → N10
- **Gold** (bhori ↔ gram, karat, value at the current BAJUS price). → N7
- **VAT** (15% standard, inclusive/exclusive). → N11
- **Age** ("জন্ম তারিখ দিয়ে বয়স বের করা"), **CGPA**, **EMI** are already covered. Improve these through titles and guides (C1, C2).

### 3.3 Competition

Many new Bangladesh calculator sites have appeared in 2026, several of them on `vercel.app`: bdmoneycalculator.online, costnest.site, tool.teamzlab.com/bd, arthonitee.com, taxhishab.com, emicalculator.bd, bdtaxguide.com, ayakor.com, rebat.vercel.app and others. Observations:

- **They contradict each other on rule-dependent numbers.** Some income tax calculators use a ৳3,75,000 tax-free threshold and others ৳4,00,000 for AY 2026-27. Savings certificate rates differ by source and date.
- Most are English-first, with Bangla added as an afterthought.
- Few cite primary sources or show an "as of" date.

**Positioning:** "The calculator that shows its source." Every rule-dependent number shows an *as-of date and a link to the official order*, and the user can override it. This follows the existing AGENTS rule ("no guessed regulations") and earns trust that thin sites can't.

### 3.4 Google Trends comparisons to run (Bangladesh, 12 months)

1. `বয়স ক্যালকুলেটর` vs `age calculator` (which language dominates)
2. `জমির হিসাব` vs `land calculator` vs `শতাংশ`
3. `cgpa calculator` vs `সিজিপিএ`
4. `income tax calculator` vs `আয়কর` (Nov peak size)
5. `যাকাত ক্যালকুলেটর` vs `zakat calculator` (Ramadan lead time)
6. `সঞ্চয়পত্র` vs `fdr calculator` vs `dps calculator`
7. `টাকা কথায়` vs `number to words`

Record the peak weeks. Shift the ship dates in §8 so each page is live **4–6 weeks before** its peak, which is roughly how long indexing and initial ranking take for a young domain.

## 4. Phase 0: indexing foundations (this week)

**T1. Search engines.**
- Google Search Console: add a URL-prefix property for the production URL. Verify via the HTML tag by setting the `GOOGLE_SITE_VERIFICATION` env var (the code already supports it) and redeploying, or use a DNS Domain property once a custom domain exists.
- Submit `/sitemap.xml`. Use URL Inspection → Request indexing for `/`, `/bn`, `/calculators`, and the age, CGPA, GPA, EMI and percentage pages in both locales.
- Bing Webmaster Tools: import from GSC (also feeds DuckDuckGo and Yahoo) and set `BING_SITE_VERIFICATION`.
- After 7 days, check GSC → Pages for "Discovered – currently not indexed". A young site often needs external links (§6) before Google crawls it.

**T2. Custom domain (decide now).**
- Options: a `.com` (e.g. hisabbd.com, if available) or `.com.bd` (local trust signal, but registration requires paperwork). Pick one you'll keep for years.
- In Vercel, add the domain as primary and set `bd-hisab.vercel.app` to **redirect (308)** to it. Set `NEXT_PUBLIC_SITE_URL`, redeploy, and add the new GSC property. Use GSC's Change of Address tool only if the old property was verified.
- Every link and share made before the move points at `vercel.app`, so move **before** distribution (§6).

## 5. Technical SEO backlog

| ID | Change | Why | Where |
| --- | --- | --- | --- |
| T3 ✅ | **Shipped.** Each locale has its own root layout (`src/app/(en)/layout.tsx`, `src/app/bn/layout.tsx`) rendering `<html lang>` through `RootDocument`; `src/app/layout.tsx` and `SetHtmlLang` are gone. | Bangla pages shipped `lang="en"`. Fixes screen readers before JS runs and removes a mixed language signal. | `src/app/**/layout.tsx`, `components/layout/root-document.tsx` |
| T4 ✅ | **Shipped** as one bilingual `global-not-found.tsx` (`experimental.globalNotFound`), since a 404 can't know the requested locale | Unknown `/bn` URLs fell back to the English-only 404 | `src/app/global-not-found.tsx` |
| T5 ✅ | **Shipped.** Optional `updatedOn` in `CalculatorMeta` (validated ≥ `addedOn`), used as sitemap `lastModified` and shown as "Rules last reviewed: <date>". Set it on every rule-dependent calculator. | Freshness signal; trust on finance pages | `types.ts`, `registry.ts`, `sitemap.ts`, `CalculatorPage` |
| T6 | Per-calculator social images. Use static 1200×630 PNGs in `public/og/<slug>.png` wired through `calculatorMetadata`. **Don't** render Bangla text with `next/og`: its renderer (Satori) doesn't shape Bengali conjuncts correctly. | Facebook and WhatsApp are the main sharing channels; a specific preview gets more clicks than a generic one | `metadata.ts`, `public/og/` |
| T7 (part ✅) | `Organization` schema **shipped** (name, url, logo, linked from `WebSite`). **Open:** `/contact` (needs a public email from the owner; then add `contactPoint` to the schema) and a methodology section on About ("how we check formulas; sources; how to report an error"). | Google weighs who is behind money and health advice | `src/app/(en)/…`, `src/app/bn/…`, `structured-data.ts` |
| T8 ✅ | **Shipped** at `/embed/<en\|bn>/<slug>`: widget plus attribution link, `noindex` with a canonical to the full page, no analytics, `Content-Security-Policy: frame-ancestors *` only on `/embed/*`; Copy/Share link to the full page (`shareablePath`). The embed code appears under "Add this calculator to your website" on each calculator page. | Bloggers and coaching sites can embed a calculator, which earns links (D3). Privacy is unchanged because inputs stay in the iframe. | `src/app/embed/`, `next.config.ts`, `components/calculator/embed-code.tsx` |
| T9 ✅ | **Shipped:** web app manifest with the SVG icon. Add 192/512 PNG icons if install prompts matter. | Repeat visits from the phone home screen | `src/app/manifest.ts` |
| T10 | IndexNow ping on deploy (Bing/Yandex) | Faster recrawl after updates | Optional build step |
| T11 | Keep `FAQPage` markup, but don't count on FAQ rich results | Google limits FAQ rich results to authoritative government and health sites, so the markup rarely shows | Info only |

## 6. New calculators (backlog)

Scoring: **Demand** (H/M/L, to be confirmed in Trends), **Timing** (when it must be live), **Effort** (S/M/L), **Rule risk** (whether it depends on rates or laws that change).

| ID | Calculator (EN / BN) | Demand | Live by | Effort | Rule risk | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| N1 ✅ | Government Job Age Eligibility / সরকারি চাকরির বয়স ক্যালকুলেটর | H | **Shipped 28 Oct 2026** | S | Medium | `src/calculators/job-age/` |
| N2 ✅ | SSC/HSC GPA / এসএসসি ও এইচএসসি জিপিএ ক্যালকুলেটর | H | **Shipped 28 Oct 2026** | M | Low–Med | `src/calculators/ssc-hsc-gpa/` |
| N3 ✅ | Land Area / জমির পরিমাপ ক্যালকুলেটর | H | **Shipped 28 Oct 2026** | M | Low | `src/calculators/land/` |
| N4 ✅ | Amount in Words / টাকা কথায় | H | **Shipped 28 Oct 2026** | M | None | `src/calculators/amount-in-words/` |
| N5 | Savings: Sanchayapatra / FDR / DPS | H | Dec 2026 | M | **High** | User-entered rate; dated, sourced presets |
| N6 | Zakat / যাকাত ক্যালকুলেটর | H (seasonal) | **15 Jan 2027** | M | Medium | Nisab basis selectable |
| N7 | Gold Value & Units / সোনার দাম ও ভরি | M | 15 Jan 2027 | S | Medium | Pairs with N6 |
| N8 | Income Tax (salaried) / আয়কর ক্যালকুলেটর | H (Nov peak) | 10 Nov 2026 or July 2027 | L | **Very high** | Only from the Finance Act text |
| N9 ✅ | Bangla Date Converter / বাংলা তারিখ রূপান্তর | M–H (daily "আজকের বাংলা তারিখ") | **Built 28 Oct 2026** (moved up from Apr 2027) | M | Low | `src/calculators/bangla-date/` |
| N10 | MFS Cash-Out Charge / বিকাশ-নগদ চার্জ | M | Dec 2026 | S | High | Presets with as-of dates |
| N11 ✅ | VAT / ভ্যাট ক্যালকুলেটর | M | **Built 28 Oct 2026** | S | Low | `src/calculators/vat/`; review presets after each budget |
| N12 | Electricity Bill / বিদ্যুৎ বিল | M | Later | M | High | Tariff slabs as data with BERC source |
| N13 | Admission Score / ভর্তি স্কোর ক্যালকুলেটর (medical, university units) | H (Nov–Feb, after HSC results) | Dec 2026 | M | **High** | New. Each admission circular publishes how SSC/HSC GPA marks combine with exam marks, and the formulas change yearly. Build from the 2026-27 circulars only, one dated, sourced preset per exam, user-overridable. Related: N2. |

### N13 notes (new)

- Demand follows HSC results (29 Oct 2026) and runs through the admission season (Nov 2026 – Feb 2027).
- Inputs: SSC GPA, HSC GPA (optionally 4th-subject-excluded GPA where a circular asks for it), expected exam marks; preset = exam/unit with its weightings and minimum GPA requirements.
- Output: GPA-based marks, total score, whether the minimum GPA requirement is met.
- Rules: no preset without a link to the circular and an as-of date; set `updatedOn`; say "the circular's wording wins".
- **Research, 28 Oct 2026 (not yet buildable):**
  - Medical (MBBS) 2026-27: no official DGHS circular yet. Third-party sites describe 300 marks = 100 written + SSC GPA × 15 + HSC GPA × 25, but they conflict on the minimum combined GPA (8.50 vs 9.00) and the Biology minimum (3.50 vs 4.00).
  - Dhaka University 2026-27: applications open 11–25 Nov 2026 across five units (MCQ + written). Eligibility GPAs are known only from the 2025-26 notice, and no GPA-to-marks formula for 2026-27 was found.
  - Re-check when the circulars are published, and build only from them.

### Specs for the first four (shipped)

These shipped in PR #1. The authoritative description of what was built is now [calculators.md](calculators.md). Differences from the specs below: N2's board scale lives in `ssc-hsc-gpa/logic.ts` (`BD_BOARD_5_SCALE`), not `education/grading-scales.ts`; N1 counts "aged 32 years 11 months" as meeting a 32 maximum and shows a borderline warning because the official convention couldn't be verified; N3 is in the `everyday` category.

**N1 Government Job Age Eligibility.** Inputs: date of birth, the circular's reference date ("age as of"), minimum age, maximum age, and optional extra years for a quota or relaxation (user-entered). Output: age on the reference date (years/months/days, via `calendarDifference`); eligible / too young / too old; and the **date-of-birth window** that qualifies ("born between X and Y"). Preset: "Government job / BCS (direct recruitment): maximum 32", citing the 2026 act and the circular-date convention, with an as-of date, and editable. Category `date-time`; related: age-calculator. A guide (C2) explains "age on circular date" in Bangla.

**N2 SSC/HSC GPA.** 5.00 scale. Default grade table: A+ 5 (80–100), A 4 (70–79), A− 3.5 (60–69), B 3 (50–59), C 2 (40–49), D 1 (33–39), F 0 (0–32). Rule: GPA = (sum of compulsory subjects' GP + max(0, optional subject GP − 2)) ÷ number of compulsory subjects, capped at 5.00. An F in any compulsory subject means fail (GPA 0); an F in the optional subject does not. **Verify the table and the 4th-subject rule against an education board publication and cite it in `logic.ts` and on the page before shipping.** Add it to `education/grading-scales.ts` as data. Remove "SSC/HSC not supported" from the docs once it ships.

**N3 Land Area.** Two modes: (a) convert between শতাংশ/ডেসিমাল, কাঠা, বিঘা, একর, বর্গফুট, বর্গমিটার, অযুতাংশ; (b) area from measurements (rectangle, average-of-opposite-sides quadrilateral, triangle by three sides with Heron's formula) in ফুট, হাত or গজ. Standard values: 1 acre = 100 decimal = 43,560 sq ft; 1 decimal = 435.6 sq ft; 1 katha = 720 sq ft; 1 bigha = 20 katha = 14,400 sq ft (≈ 33 decimal); 1 হাত = 18 in; 1 গজ = 3 ft. Katha and bigha **vary by region**, so make the katha size an editable setting (default 720 sq ft) and say so. Note on the page: confirm with a government surveyor before buying, selling or registering. Category: new `land` or `everyday`.

**N4 Amount in Words.** Input: a Taka amount up to 2 decimals. Output: English ("One Lakh Twenty-Five Thousand Taka and Fifty Paisa Only") and Bangla ("এক লক্ষ পঁচিশ হাজার টাকা পঞ্চাশ পয়সা মাত্র"), using the crore/lakh/thousand/hundred system, with copy buttons. Bangla 0–99 words are irregular, so they come from a 100-entry table with a test for every entry. Pure logic, no rule risk.

### Rules for rule-dependent calculators (N5, N6, N7, N8, N10, N12)

- Rates and slabs live in a **data file** with `{ value, effectiveFrom, source: { title, url }, checkedOn }`. Logic takes the rate as an argument.
- The UI pre-fills from the data file, shows "As of <date> · Source" and lets the user override it.
- The data file gets a review reminder (§8). Stale data is worse than none.
- **N8 tax:** ship for AY 2026-27 only if the slabs, thresholds (general, women and 65+, disabled, freedom fighter), rebate rules and minimum tax can be confirmed from the Finance Act 2026 / NBR **by 10 Nov 2026**. Otherwise build it in July 2027 for AY 2027-28, right after the Finance Act passes. This is the highest-traffic and highest-liability page on the list.

## 7. On-page content

**C1. Match titles and H1s to real queries (both locales).**
- ✅ Age (bn): shipped. The title is now "বয়স ক্যালকুলেটর: জন্ম তারিখ দিয়ে সঠিক বয়স বের করুন".
- Pick one Bangla term per concept and use it in `nameBn`, `seoBn.title` and H1. For example, Date Difference uses "তারিখের পার্থক্য" in its name but "তারিখের ব্যবধান" in its title. Choose using Trends/GSC data.
- Add the assessment year or "2026" only to rule-dependent pages (tax, savings rates), never to evergreen math.
- Revisit after 4–6 weeks of GSC data: rewrite titles on pages with high impressions but CTR under 2%.

**C2. Guides hub** (`/guides/<slug>` and `/bn/guides/<slug>`, Server Components, linked from each related calculator). These are informational articles that answer the question and then send the reader to the calculator. Write Bangla-first; each 600–1,200 words with worked examples and sources. **Next up: guides 1–3, because their calculators (N1–N3) are now live and in season.** Starting list:

1. সরকারি চাকরির বয়স কীভাবে হিসাব হয় (সার্কুলারের তারিখ অনুযায়ী) → N1 (live)
2. এসএসসি/এইচএসসি জিপিএ কীভাবে হিসাব হয়, চতুর্থ বিষয়সহ → N2 (live)
3. জমি মাপার নিয়ম: শতাংশ, কাঠা, বিঘা → N3 (live)
4. ✅ জন্ম তারিখ দিয়ে বয়স বের করার নিয়ম → Age (`age-from-date-of-birth`)
5. ✅ সিজিপিএ হিসাবের নিয়ম (ক্রেডিট-ওয়েটেড কেন) → CGPA (`cgpa-calculation`)
6. ✅ ইএমআই কীভাবে হিসাব হয় (রিডিউসিং ব্যালান্স বনাম ফ্ল্যাট রেট) → EMI (`how-emi-is-calculated`)
7. ✅ শতাংশ বের করার নিয়ম (5টি সাধারণ হিসাব) → Percentage (`percentage-calculation`)
8. যাকাতের নিসাব ও হিসাব → N6 (publish in January)

Add an `Article` JSON-LD builder with `datePublished` / `dateModified`.

**C3. A few hand-written intent pages, not mass-generated ones.** One page per real use case where the content differs, e.g. "Home loan EMI in Bangladesh" (typical tenures, what banks add). **Don't** generate thousands of near-identical pages such as "EMI for ৳X at Y%". Google treats that as scaled content abuse, and it would undermine the "accurate and sourced" positioning.

**C4. Internal links.** In each content page, link to the related calculator and guide in running text, not only in the related cards.

## 8. Distribution and links

Links from other sites are the main constraint for a new domain. All outreach comes **after T2**.

| ID | Channel | Tactic |
| --- | --- | --- |
| D1 | Facebook groups: university pages (CGPA), BCS/job-prep groups (N1 on circular days), HSC/admission groups (N2 on results day), tax help groups (Nov) | One genuinely helpful post per group, with a worked example and a link. Answer questions. No repeat posting. |
| D2 | WhatsApp / Messenger | Copy and Share already append the page URL, which is good. T6 social images make those shares more clickable. |
| D3 | Embeds (T8, live) | Offer the embed code (under "Add this calculator to your website" on each page) to education bloggers, coaching centres, BCS-prep sites and university clubs. Best candidates: job age, SSC/HSC GPA, CGPA, land. Each embed carries an attribution link. |
| D4 | Community answers | Answer GPA, EMI and land questions on Reddit r/bangladesh and Bangla Q&A sites, linking only when the calculator is the answer. |
| D5 | Developer channels | Open-source the calculation logic (or the whole repo) with a README linking to the site. Post a "how we handle Bangla digits and plain dates" write-up on dev.to or a Bangla tech blog. |
| D6 | Local press / tech blogs | Pitch "free, private, bilingual calculator site" around a seasonal hook (tax week, zakat). |

## 9. Measurement

- **Weekly (first 8 weeks):** GSC indexed pages (target: all 48 sitemap URLs within 4 weeks; `/embed/*` should stay excluded as "noindex"), impressions, top queries by page, CTR, Core Web Vitals.
- **Data-driven loop (from ~4–6 weeks after indexing):** rewrite titles with high impressions but low CTR; strengthen pages ranking 8–20 (content, internal links, a guide); pick new calculators from queries that already show the site but that it doesn't answer.
- **Monthly:** GA4 `calculation_completed` ÷ `calculator_opened` per calculator (does the tool work for people?), plus `related_calculator_clicked` and returning users.
- **Per launch:** impressions 14 and 28 days after launch versus the seasonal peak date. If a page isn't indexed within 14 days, request indexing and add internal links to it.
- **Targets to sanity-check later**, as a direction rather than a promise: full index coverage by end of Nov 2026; first 1,000 monthly organic clicks by Feb 2027 (zakat season); Bangla pages producing at least half of clicks.
- Privacy is unchanged: every metric above uses the existing slug-only events.

## 10. Calendar

| Date | Ship / do |
| --- | --- |
| 28 Oct 2026 | ✅ Shipped N1–N4, T3, T4, T5, T7 (schema), T8, T9, C1 (age) in PR #1 |
| 28 Oct – 1 Nov 2026 | T1 (Search Console/Bing), T2 decision; D1 on BCS circular day and in HSC groups |
| Nov 2026 | ✅ C2 guides 1–3 + guides hub and ✅ Q1 smoke tests built; T7 contact (needs email); N8 only if sourced by 10 Nov; N13 once circulars publish; D1 tax groups |
| 28 Oct 2026 (branch) | ✅ N9 Bangla date, ✅ N11 VAT, ✅ guides 4–7, ✅ Q4 CI |
| Dec 2026 | N13 admission scores (once circulars publish); N5, N10; T6 social images; Q6; D3 embed outreach; first GSC title-rewrite pass |
| 1–15 Jan 2027 | N6, N7, guide 8; check gold, savings, MFS and VAT data |
| Feb – Mar 2027 | Zakat-season distribution; C2 guides 4–7 |
| 1 Apr 2027 | Promote N9 for Pohela Boishakh (14 Apr) |
| May – Jul 2027 | N2 refresh for SSC; after the budget (early Jun) refresh all rate data; N8 for AY 2027-28 in July |

**Data review reminders** (put them in a calendar): electricity tariff in `src/calculators/electricity/logic.ts` (after each BERC order; the appliance guide's example bills are pinned by tests, so a tariff change fails them until the guide's text is updated too); `src/calculators/seasonal.ts` (add the Ramadan 1449 window before Jan 2028); Bangla calendar guide (`src/guides/bangla-calendar`) is tied to 1433, so update it to 1434 by early March 2027; gold VAT in `src/calculators/gold/logic.ts` (after each budget); zakat page and guide: re-check for an Islamic Foundation nisab announcement in January 2027; Sanchayapatra rates and source tax in `src/calculators/sanchayapatra/logic.ts` (every Jan and Jul; bump `updatedOn`), bank source tax and excise bands in `src/calculators/fdr/deposit-tax.ts` (after each June budget), MFS charges in `src/calculators/mfs-charge/logic.ts` (quarterly), savings certificate rates (Jan and Jul), MFS charges (quarterly), gold price (the page asks the user for it), tax slabs (July), government job age rule and BCS presets in `src/calculators/job-age/logic.ts` (each new BCS circular, and when the law changes; bump `updatedOn`), admission formulas (each circular).

## 11. Engineering and quality

| ID | Item | Why |
| --- | --- | --- |
| Q1 ✅ | Browser smoke tests (Playwright) built: every calculator in both locales, one valid and one invalid calculation, embeds, guides, 404s, sitemap. Run `docker compose run --rm e2e` before each deploy; when adding a calculator, add its inputs to `e2e/calculator-inputs.ts`. Next: run it in CI (GitHub Actions) on pull requests. | Unit tests only covered logic; the 14 interactive widgets had no UI tests. |
| Q2 ✅ | Removed the stray `hisabbd-bangla-i18n.patch` from the repo root. | Nothing read it; 460 KB of noise. |
| Q3 | Keep `experimental.globalNotFound` under watch on Next.js upgrades. | T4 depends on an experimental flag. |
| Q4 ✅ | CI: `.github/workflows/ci.yml` runs `npm run check` and the Playwright suite on pull requests and pushes to `main`. | Catch breakage before Vercel deploys it. |
| Q5 | Branch protection on `main` requiring the `check` and `e2e` jobs (owner, GitHub settings). | Makes CI blocking, not just advisory. |
| Q6 | Convert Bangla-digit prose in the Age and Date Difference Bangla content and meta to Western digits. | Consistency with the documented convention. |

## 12. What not to do

- Mass-generated near-duplicate pages, keyword stuffing, or hidden text.
- Buying links, link exchanges or spammy directory submissions.
- Fake reviews, ratings or `AggregateRating` markup.
- Hard-coded tax, rate or fee numbers without a source and date.
- Any growth feature that sends inputs or results anywhere, including "share your result as a URL with parameters".

## Sources

Researched 28 Oct 2026. Re-check before shipping anything that depends on these.

- HSC 2026 results moved to 31 Oct, 11:00; re-evaluation 1–7 Nov (checked 29 Oct): [Daily Star](https://www.thedailystar.net/news/education/news/hsc-2026-results-october-31-how-check-your-results-online-and-sms-4308776); earlier 29 Oct reports: [Bangla Tribune](https://www.banglatribune.com/educations/976516/), [Jugantor](https://www.jugantor.com/national/1175199)
- HSC 2026 results date (original): [Prothom Alo](https://en.prothomalo.com/youth/education/s133co1qkz), [Dhaka Tribune](https://www.dhakatribune.com/bangladesh/education/422687/hsc-results-likely-between-october-25-and-29)
- Next general BCS is the 52nd, planned for Nov 2026 (checked 29 Oct): [Prothom Alo, 24 Sep 2026](https://en.prothomalo.com/youth/education/su7x69iyig); 51st special BCS circular: [Observer](https://www.observerbd.com/news/595312)
- 50th BCS circular (Nov 2025) and age limit: [Prothom Alo](https://en.prothomalo.com/youth/er1f8bugw9), [Jago News (age limit 32 bill)](https://www.jagonews24.com/en/national/news/91510), [Dhaka Tribune (BCS age 32 gazette)](https://www.dhakatribune.com/bangladesh/367871/gazette-published-increasing-the-maximum-age-for)
- Tax AY 2026-27 deadline and conflicting slabs: [bdtaxguide.com](https://bdtaxguide.com/tax-slabs-2026-27), [hsa.com.bd](https://hsa.com.bd/tax-calculator), [ayakor.com](https://ayakor.com/)
- Savings certificate rates: [Ittefaq](https://en.ittefaq.com.bd/10518/sanchayapatra-interest-rate-revised), [UNB](https://unb.com.bd/category/Bangladesh/5-year-bangladesh-sanchayapatra-2025-revised-profit-rates/153636), [teamzlab calculator](https://tool.teamzlab.com/bd/sanchayapatra-calculator/)
- MFS cash-out charges: [Daily Observer, Jun 2026](https://observerbd.com/news/564792)
- Gold prices (BAJUS): [Ittefaq, Jun 2026](https://en.ittefaq.com.bd/16899/bajus-slashes-gold-prices-for-2nd-time-this-month)
- Land units: [Katha (Wikipedia)](https://en.wikipedia.org/wiki/Katha_(unit)), [bdservicerules.info land calculator](https://bdservicerules.info/?p=50405)
- Competitors: [bdmoneycalculator.online](https://bdmoneycalculator.online/), [costnest.site](https://costnest.site/), [arthonitee.com](https://www.arthonitee.com/), [taxhishab.com](https://taxhishab.com/?lang=en), [emicalculator.bd](https://emicalculator.bd/bkash-cash-out-charge-calculator/)
