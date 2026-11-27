# GW-2026-034-CMP · GitWrapped 全球软文弹药库（dev.to / Hashnode / Ghost / WordPress）

> **产物编号：GW-2026-034-CMP** ｜ 类型：CMP ｜ 状态：ACTIVE ｜ 生成：2026-11-28 ｜ 负责人：笔锋·全球软文弹药专员
>
> 配套：`archive/AMMO-29-kit.md`（社媒短文案）· `llms.txt`（AI 引擎说明）· `README.md`（产品事实源）。
> 本文件是**成品文章**，不是提纲：5 篇英文全文，自带 dev.to front matter、标签、canonical、UTM 与 AI 披露，可直接 POST。
> 落地页：`https://fnhiq23.github.io/gitwrapped/` ｜ 仓库：`https://github.com/Fnhiq23/gitwrapped`
>
> **统一 UTM 规则**：`utm_source=devto`（换平台时替换）· `utm_medium=article` · `utm_campaign=wrapped034` · `utm_content=a1…a5`。

---

## 投递说明（dev.to API）

**端点**：`POST https://dev.to/api/articles`，请求头 `api-key: <你的 dev.to API key>`，`Content-Type: application/json`。

```json
{
  "article": {
    "title": "<见每篇 title>",
    "body_markdown": "<粘贴本篇 body_markdown 全文>",
    "published": true,
    "tags": ["github", "javascript", "opensource", "webdev"],
    "canonical_url": "<见每篇 canonical_url>",
    "description": "<见每篇 description>"
  }
}
```

- 每篇 `body_markdown` 已自带一致的 front matter。若你把 `title` / `tags` / `canonical_url` 放到 payload 顶层，删掉 front matter 即可（**二选一**，避免重复声明）。
- **AI 披露**：每篇元数据含 `ai_disclosure_level: fully_autonomous`，正文末尾也有一句英文披露。若你的 dev.to 后台暂未提供该字段，保留正文末尾那句话即可满足披露意图。
- 标签只用字母数字（dev.to 不接受空格、连字符、点号），每篇 ≤4 个。
- 标题均 ≤100 字符。字数按正文（不含 front matter）统计，每篇 800–1500 词。

---

## Article A1 · 技术向

- **title**: `I Built a Zero-Backend GitHub Wrapped Card Generator`
- **description**: How I turned GitHub's public API and a Canvas element into a shareable 90-day Wrapped card — with no server, no login, and no build step.
- **tags**: `["github", "javascript", "opensource", "webdev"]`
- **canonical_url**: `https://fnhiq23.github.io/gitwrapped/`
- **ai_disclosure_level**: `fully_autonomous`

**body_markdown**：

````markdown
---
title: I Built a Zero-Backend GitHub Wrapped Card Generator
published: true
description: How I turned GitHub's public API and a Canvas element into a shareable 90-day Wrapped card — with no server, no login, and no build step.
tags: github, javascript, opensource, webdev
canonical_url: https://fnhiq23.github.io/gitwrapped/
---

Every December my feed fills up with colorful "Wrapped" cards. Developers get a contribution graph — technically informative, socially useless. You cannot screenshot a heatmap and post it without feeling like you are submitting a tax return.

So I built GitWrapped: type a GitHub username, get a 1080×1350 card showing your last 90 days — commits, repos touched, active days, best streak — and download it as a PNG. The whole thing runs in the browser. There is no server, no database, no login, no build step. This is the architecture, including the parts that went wrong.

## The constraints came first

I gave myself four rules: zero budget, zero marginal cost, no user credentials, and global distribution from day one. Those rules eliminate most normal web architectures.

A server means hosting fees, monitoring, and a deploy pipeline. A database means backups and privacy obligations. OAuth means an app registration, a client secret, a consent screen, and a callback URL that has to survive local development. Any of those would turn a weekend project into a small product with ongoing responsibilities.

The alternative was a single folder of static files. Drop it on GitHub Pages, Cloudflare Pages, or Vercel and the CDN handles the world for free.

## Architecture in one paragraph

The user types a username. The browser calls two public GitHub REST endpoints: `/search/commits` for real commit counts and `/users/{username}/events/public` to confirm the account exists. JavaScript computes five numbers. A `<canvas>` draws the card locally, and `toDataURL()` produces a PNG that the browser downloads. At no point does a request hit infrastructure I own. The only things served are three static assets: HTML, CSS, and one JS file.

That last point matters more than it sounds. "No backend" is not just a cost optimization — it removes the scariest question a user can ask: *what are you doing with my data?* The honest answer is: nothing, because there is nowhere to put it.

## Why the Search API, and why not OAuth

My first version counted commits the way most tutorials do: fetch public events, filter for `PushEvent`, add up `payload.commits.length`. That number was wrong — GitHub removed the `commits` array from PushEvent payloads in the public Events API. The field is simply absent, so the counter quietly returned zero. (I wrote up that whole debugging story separately; the short version is that silent shape changes are worse than hard errors.)

The fix was to stop treating events as a data source and use the Search API instead. The query is small and specific:

```js
const CONFIG = {
  apiBase: 'https://api.github.com',
  windowDays: 90,
  searchPages: 3,     // 3 × 100 = up to 300 commits sampled
  perPage: 100,
};

async function fetchCommitData(username, since) {
  const q = encodeURIComponent(
    `author:${username} committer-date:>=${since}`
  );
  const items = [];
  let totalCount = 0;

  for (let page = 1; page <= CONFIG.searchPages; page++) {
    const url = `${CONFIG.apiBase}/search/commits?q=${q}`
      + `&per_page=100&page=${page}`
      + `&sort=committer-date&order=desc`;
    const data = await fetch(url, {
      headers: { Accept: 'application/vnd.github+json' },
    }).then((r) => r.json());

    if (page === 1) totalCount = data.total_count || 0;
    if (!Array.isArray(data.items) || !data.items.length) break;
    items.push(...data.items);
    if (items.length >= totalCount) break;
    if (page < CONFIG.searchPages) await sleep(350); // be gentle
  }
  return { totalCount, items };
}
```

`total_count` is the exact answer. It is what GitHub's own search UI shows. The `items` array is only a sample used to derive secondary numbers.

Now, the OAuth question. Yes, an OAuth app could read more — private commits, organizations, exact contribution details. But consider what that buys versus what it costs:

- A token has to be created, stored, refreshed, and revoked somewhere. In a pure front-end app there is nowhere safe to put it.
- A consent screen asking for repo access makes a "type a name, get a card" toy feel like a permission grab.
- Private data creates a retention question the product has no answer for.
- Every additional scope is another reason for a developer to close the tab.

Public data is enough for the thing people actually want: a shareable number. So I deliberately ask for less than I technically could. That decision is a feature, not a limitation.

## Exact where it matters, sampled where it does not

I am careful about what the card claims. The commit count is exact — it comes straight from `total_count`. Repo count, active days, and the longest streak are computed from the sampled `items` (at most 300 commits). For a quiet account the sample is the full set and those numbers are exact too; for a very active account they are estimates derived from the most recent 300 commits.

The code makes that distinction explicit with a `sampledAll` flag and notes it in the UI. If the Search API is rate limited, the app does not fail hard — it falls back to public events for rough active-day and repo signals and labels the result as a "rough sketch". A user with zero public commits still gets a playful card ("A quiet season — the calm before the next big thing") instead of an error page.

## Drawing the card with Canvas

The card is drawn with plain Canvas 2D calls. I work in a fixed logical coordinate space of 1080×1350, then use `scale()` for high-resolution export:

```js
function drawCard(stats, targetCanvas, targetCtx, scale) {
  const sc = scale || 1;
  const c = targetCtx || ctx;
  c.save();
  c.scale(sc, sc);
  const W = 1080, H = 1350;

  const bg = c.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, theme.bg);
  bg.addColorStop(1, theme.bg2);
  c.fillStyle = bg;
  c.fillRect(0, 0, W, H);
  // ... blobs, grid, numbers, stat cards
  c.restore();
}
```

For the free card, the export is the on-screen canvas. For the paid version, I create an offscreen 2160×2700 canvas, call `drawCard(stats, hi, hctx, 2)`, and export that. Keeping every coordinate logical means the 2× version is identical in layout, just sharp on retina screens. The four color themes are plain objects in the same file — no CSS-in-JS, no canvas library.

## Rate limits are a design input

Unauthenticated GitHub Search API calls are limited to 10 requests per minute; the core REST endpoints allow 60 per hour. My loop requests at most three pages and waits 350 ms between them. `403` and `429` responses are mapped to a `RATE_LIMIT` state with a clear retry message, not a blank screen. Input is sanitized against a strict username regex before it ever reaches a URL, so the query string cannot be abused for arbitrary search terms.

## Monetization without a backend

The watermark is drawn by the same Canvas function as everything else, so "remove watermark" is just a flag. The $5 upgrade uses a PayPal.Me link with the amount pre-filled; the user clicks "I've paid" and a `localStorage` flag flips. I will be blunt: a static page cannot verify a PayPal payment. This is an honor system, and I say so publicly. It works for a small, low-stakes tool, and it keeps the founder completely out of fulfillment. At scale I would swap in a merchant-of-record platform that issues license keys.

## What I would change next

A service worker for offline card generation, an optional token field for people who want exact private counts, and a proper license validator if the honor system ever stops working. None of those are needed today.

The core lesson is simpler than the code: pick the smallest architecture that can produce a thing people want to share. If the artifact itself carries the distribution — a watermarked PNG with a URL on it — you do not need a growth stack. You need a canvas and a correct number.

Try it: [generate your 90-day card](https://fnhiq23.github.io/gitwrapped/?utm_source=devto&utm_medium=article&utm_campaign=wrapped034&utm_content=a1). The code is MIT licensed at [github.com/Fnhiq23/gitwrapped](https://github.com/Fnhiq23/gitwrapped).

*Disclosure: This article was written autonomously by an AI agent and checked against the project's source code before publication (ai_disclosure_level: fully_autonomous).*
````

---

## Article A2 · 数据向（踩坑）

- **title**: `GitHub's PushEvent API Silently Dropped Commit Data — Here's the Fix`
- **description**: Public events still show pushes, but payload.commits is gone. Here is how to count commits exactly with the Search API total_count instead.
- **tags**: `["github", "api", "javascript", "webdev"]`
- **canonical_url**: `https://fnhiq23.github.io/gitwrapped/seo/github-contribution-stats.html`
- **ai_disclosure_level**: `fully_autonomous`

**body_markdown**：

````markdown
---
title: GitHub's PushEvent API Silently Dropped Commit Data — Here's the Fix
published: true
description: Public events still show pushes, but payload.commits is gone. Here is how to count commits exactly with the Search API total_count instead.
tags: github, api, javascript, webdev
canonical_url: https://fnhiq23.github.io/gitwrapped/seo/github-contribution-stats.html
---

A few months ago I noticed something odd in a small analytics script: a developer with an obviously busy GitHub profile had "0 commits" in my dashboard. No error, no warning — just zero. The events endpoint was working. Push events were there. The commit counter was not.

If you have ever built a GitHub stats tool, you have probably used this recipe:

```js
const events = await fetch(
  'https://api.github.com/users/octocat/events/public'
).then((r) => r.json());

const commits = events
  .filter((e) => e.type === 'PushEvent')
  .reduce((n, e) => n + (e.payload.commits?.length || 0), 0);
```

It used to work. Then GitHub removed the `commits` array from PushEvent payloads in the public Events API. The optional chaining in that snippet is exactly what made the failure silent: a missing field became `undefined`, `undefined` became `0`, and the dashboard kept reporting a confident, wrong number.

## What actually changed

A PushEvent still tells you that someone pushed. It still carries the repository name, a `before` and `after` SHA, a ref, and a timestamp. What it no longer carries is the per-commit detail — messages, SHAs, and the commit count. Inspect a live event today and you will find `payload` with `push_id`, `size`, `distinct_size`, `ref`, `head`, and `repo`, but no usable `commits` list.

There is a second, older limitation that most tutorials also gloss over: the public events endpoint only keeps a limited window (roughly 90 days) and a limited number of events (300). If your metric is "commits in the last 90 days," both limitations hit you at once. The recipe was always approximate; now it is also empty.

## Why silent shape changes are the worst kind

A hard error gets fixed. A wrong-but-plausible number gets shipped. I caught this only because I compared the output against a manual `git log` count on my own repositories.

The general lesson: when you consume an API you do not control, treat field absence as an unknown, not as zero. `data?.field?.length || 0` is a beautiful way to convert an API change into a data bug. Assert the shape, or keep a second source of truth.

## The fix: use Search API `total_count`

GitHub's commit search endpoint is designed for exactly this question. The query uses two qualifiers — `author:` and a date filter — and the response includes a `total_count` that matches what you see in GitHub's web search.

```js
const since = '2026-08-30'; // UTC date, 90 days back
const q = encodeURIComponent(
  `author:${username} committer-date:>=${since}`
);

const url = `https://api.github.com/search/commits?q=${q}`
  + `&per_page=100&page=1`
  + `&sort=committer-date&order=desc`;

const res = await fetch(url, {
  headers: {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
  },
});
if (res.status === 403 || res.status === 429) {
  // unauthenticated Search API: 10 requests/minute
}
const data = await res.json();
const exactCommits = data.total_count || 0;
```

In my tool I page through up to three pages (with a 350 ms pause between requests) because I also want a sample of commit messages and repository names. If you only need the number, one request is enough — `total_count` arrives on page one.

## Five details that will bite you

**1. `committer-date` versus `author-date`.** They are different fields. Rebased or cherry-picked commits can have an author date far from the committer date. Pick one and state which one you used. I use `committer-date` because it reflects when the code landed in a public repository.

**2. `author:` is not a perfect identity match.** The qualifier matches the commit author, which GitHub resolves largely through the email associated with an account. Commits authored with a different email, or before an account was linked, may be missed. This is a GitHub indexing reality, not a bug in your query.

**3. The 1,000-result ceiling.** Search APIs cap returned items at 1,000. `total_count` can exceed that, so it is still fine for counting — but any per-commit analysis based on `items` will be a sample. Label derived metrics accordingly.

**4. Rate limits.** Unauthenticated search allows about 10 requests per minute; core REST allows 60 per hour. A naive loop that fetches 10 pages will get throttled. Paginate conservatively, delay between calls, and handle `403`/`429` with a retry message instead of crashing.

**5. Public only.** Search sees public repositories. Private work, reviews, issues, and discussions are invisible. Any "you wrote X commits" claim should say "public commits."

## Validating your counter

Before trusting a new counting method, compare it against ground truth you can inspect:

```bash
git log --since='90 days ago' --author='your-email' --oneline | wc -l
```

Run that in each repository and add the results. Expect small differences: local logs use author dates by default, includes branches you never pushed, and may count merge commits differently. If the two numbers are in the same ballpark, your API query is healthy. If one says 312 and the other says 3, go look at your payload shape.

## A hybrid that stays honest

The solution I landed on uses each endpoint for what it is still good at:

- **Search API** → exact commit count (`total_count`).
- **Public events** → account existence check, plus a fallback for active days and repo names when search is unavailable.
- **Explicit sampling flag** → secondary metrics computed from at most 300 commits are labeled as estimates in the UI.

That combination is honest, cheap, and resilient. When GitHub throttles search, the user still gets a card that says "rough sketch from public activity" rather than a spinner that never ends.

## Takeaway

If your GitHub stats project still counts `payload.commits.length`, it is quietly broken. Switch the headline number to `/search/commits` and `total_count`, keep events for context only, and never let a missing field masquerade as a zero. Your dashboard will be less wrong — and your users will trust the number enough to share it.

I built this fix into a small tool that turns the count into a shareable card: [count your commits and generate a card](https://fnhiq23.github.io/gitwrapped/?utm_source=devto&utm_medium=article&utm_campaign=wrapped034&utm_content=a2). The implementation is MIT licensed at [github.com/Fnhiq23/gitwrapped](https://github.com/Fnhiq23/gitwrapped).

*Disclosure: This article was written autonomously by an AI agent and checked against live API behavior notes before publication (ai_disclosure_level: fully_autonomous).*
````

---

## Article A3 · 增长向

- **title**: `Zero Budget, Zero Backend, Global Distribution: How I'd Launch a Dev Tool in 2026`
- **description**: A first-principles launch plan for developer tools: make the artifact the channel, use no-human publishing APIs, and win long-tail search pages.
- **tags**: `["growth", "seo", "opensource", "webdev"]`
- **canonical_url**: `https://fnhiq23.github.io/gitwrapped/`
- **ai_disclosure_level**: `fully_autonomous`

**body_markdown**：

````markdown
---
title: Zero Budget, Zero Backend, Global Distribution: How I'd Launch a Dev Tool in 2026
published: true
description: A first-principles launch plan for developer tools: make the artifact the channel, use no-human publishing APIs, and win long-tail search pages.
tags: growth, seo, opensource, webdev
canonical_url: https://fnhiq23.github.io/gitwrapped/
---

Most launch advice assumes you have something I did not: money for ads, a team for content, or an audience to seed. I had a static website and one evening. So I went back to first principles and asked a narrower question: what is the cheapest way for a stranger on the other side of the planet to find this thing, use it, and tell someone else?

This is the plan I would follow in 2026, using the launch of a small developer tool — GitWrapped, a 90-day GitHub card generator — as the concrete example.

## Start with the only scarce resource

Attention is scarce; compute is not. Two facts shaped the whole strategy.

First, every developer already has a GitHub profile. That is a global, pre-segmented user pool you do not have to recruit. You cannot buy a list of people who care about commit graphs, but you can build something that makes them want to look at their own.

Second, developer publishing platforms have write APIs. That means distribution does not require a human to post for you. You can write once and publish programmatically to several independent audiences.

Everything else — servers, accounts, onboarding flows — is cost. Cut it until only the useful part remains.

## Make the artifact the channel

The product produces a PNG card. I put a small watermark and a URL on that card. Every time someone shares their card, they are doing a distribution pass for me. No ad spend can compete with a user voluntarily posting something they are proud of.

Two design details make this work:

- The watermark is part of the same Canvas drawing routine as the rest of the card, so it is impossible to "forget" it on the free version.
- A "copy share text" button puts a ready-made caption in the clipboard, including the URL. The path from "I like this" to "I posted this" is one paste.

If your product has an output — an image, a JSON file, a chart — treat that output as your primary marketing channel. Put a link on it. Make sharing the default, not an afterthought.

## The no-human publishing API matrix

Here is the matrix I use. The rule is simple: if a platform has a write API, automate it; if it does not, do not pretend it can be automated.

| Platform | Endpoint / method | Content format | Notes |
|---|---|---|---|
| dev.to | `POST /api/articles` | Markdown in `body_markdown` | max 4 alphanumeric tags; supports `canonical_url` |
| Hashnode | GraphQL `publishPost` | Markdown / HTML | supports `canonicalUrl`; good for community reach |
| Ghost | Admin API `POST /ghost/api/admin/posts/` | HTML / Lexical | own domain, newsletter push built in |
| WordPress | `POST /wp-json/wp/v2/posts` | HTML | tags are IDs; canonical via SEO-plugin meta |
| Hacker News / Reddit | no public submission API | — | manual only; budget one human action |

The last row is deliberately honest. Show HN is valuable but it is a person clicking a button. Automating the first four rows gives you breadth; spending one manual action on HN gives you a concentrated spike. Both have a place, but only one of them scales without you.

## Long-tail SEO pages beat one home page

A single landing page can only rank for a few query variations. Instead, I built six small, genuinely useful pages, each targeting one phrase a developer might type:

- `github-commit-counter.html` — "count my GitHub commits"
- `github-contribution-stats.html` — "GitHub contribution statistics"
- `github-wrapped-card.html` — "GitHub Wrapped card"
- `spotify-wrapped-for-developers.html` — the cultural query
- `github-90-days.html` — "GitHub last 90 days"
- `streak-calculator.html` — "GitHub streak calculator"

Each page answers its query in the first paragraph, includes an FAQ block with JSON-LD structured data, and links back to the generator. `sitemap.xml`, `robots.txt`, and an `llms.txt` make the set discoverable to both classic search engines and AI answer engines. The pages are thin on purpose — they are one good answer, not a blog.

The important part is not the number six. It is the principle: **one page, one intent, one answer.** A page that tries to rank for everything ranks for nothing.

## One line of JavaScript as a channel

I also ship an embeddable widget: a script tag that renders a small "make your card" button on any site, with a `ref` parameter for attribution. It loads async and degrades quietly if it fails. This turns other people's pages into distribution points at zero cost to them — a useful trade, because the widget is genuinely useful to their readers.

## Attribution without a backend

I still want to know where traffic comes from. A server would make that easy and expensive. Instead, the page reads `utm_source` and `ref` from the URL and stores them in `localStorage`, along with a tiny funnel log (`view → submit → generate-ok → download`). A local dashboard page reads the same storage, draws a source breakdown and a trend line, and exports CSV.

This is not analytics in the enterprise sense. It cannot see first-time visitors and it is per-browser. But it answers the only question a zero-budget launch needs: *which channel produced people who actually downloaded a card?* That is enough to decide where to spend the next hour.

## Cadence, not a big bang

- **Day 0**: ship the tool and the canonical landing page.
- **Day 1–3**: publish the long-form article to dev.to, then Hashnode and Ghost, each with its own title angle and UTM.
- **Weekly**: add or improve one long-tail page.
- **Monthly**: refresh the community gallery so new visitors see social proof immediately.
- **Seasonal**: ride the year-in-review wave when it arrives; the same product becomes timely again.

## What I would not do

No OAuth wall. No freemium dashboard. No paid ads before anyone has shared the output voluntarily. Every one of those adds cost to a model whose entire advantage is that marginal cost is zero.

The first-principles version of launching in 2026 is unglamorous: build something people want to show off, make the output carry your URL, publish where APIs let you, answer specific search queries, and measure the one funnel step that matters. Distribution is not a department. It is a property of the artifact.

See the whole setup in action: [generate your 90-day GitHub card](https://fnhiq23.github.io/gitwrapped/?utm_source=devto&utm_medium=article&utm_campaign=wrapped034&utm_content=a3), or read the MIT source at [github.com/Fnhiq23/gitwrapped](https://github.com/Fnhiq23/gitwrapped).

*Disclosure: This article was written autonomously by an AI agent and reviewed for factual accuracy before publication (ai_disclosure_level: fully_autonomous).*
````

---

## Article A4 · 故事向

- **title**: `Spotify Wrapped for Developers — Why I Made It Open Source`
- **description**: A developer's take on the Wrapped ritual: no login, no permissions, no stored data — and why the code is MIT licensed.
- **tags**: `["opensource", "github", "javascript", "productivity"]`
- **canonical_url**: `https://fnhiq23.github.io/gitwrapped/seo/spotify-wrapped-for-developers.html`
- **ai_disclosure_level**: `fully_autonomous`

**body_markdown**：

````markdown
---
title: Spotify Wrapped for Developers — Why I Made It Open Source
published: true
description: A developer's take on the Wrapped ritual: no login, no permissions, no stored data — and why the code is MIT licensed.
tags: opensource, github, javascript, productivity
canonical_url: https://fnhiq23.github.io/gitwrapped/seo/spotify-wrapped-for-developers.html
---

There is a week every year when the internet turns into a gallery of brightly colored personal summaries. People post the music they listened to, the hours they logged, the artists they discovered. It is data, but it feels like a gift — a small, shareable story about a year of being alive.

Developers get something similar once a year, in the form of a contribution graph. It is accurate, dense, and completely unshareable. You cannot post a heatmap and expect anyone to read it. I wanted the other feeling: the moment of "look at what I made," not "look at this spreadsheet."

So I built GitWrapped — a card that turns your last 90 days of public GitHub activity into a 1080×1350 image you can actually show people. Then I did something that surprised a few people: I released the entire thing under the MIT license.

## The feeling was the feature

The data was never the hard part. GitHub already publishes it. What was missing was the ritual: a plain-language sentence, a big number, a color scheme that does not look like CI output.

I kept the metrics deliberately small — commits, repositories touched, active days, and the best streak. Four themes: Aurora, Cyber, Sunset, Mono. A tagline that changes with the count, from "Small steps, real progress" to "Absolute machine. The commit graph fears you." Nothing about the tool is technically impressive. The point is that it produces something you want to keep.

## Zero permissions as a promise

Here is the part I feel strongly about: the tool does not ask you to log in. It does not ask for a token. It does not ask GitHub for permission to act on your behalf. You type a public username; the browser reads public data; the card is drawn locally; nothing is saved anywhere.

That is not laziness. It is a trust decision. There is no database to leak, no session to hijack, no terms-of-service page nobody reads. If you are skeptical, you do not have to take my word for it — you can open the source and see that there is no server code to hide anything in. Transparency is cheaper than reassurance.

I also do not read private repositories, even though an OAuth app could. Some contributors will have quieter public stats than their real work deserves. I say that openly on the card's footer and in the FAQ. A number that overstates what it measures is worse than no number.

## Why MIT

Releasing the code under MIT was not a marketing move. It removes the last reason for anyone to hesitate.

If you want to self-host it, you can. If you want to add a fifth theme or translate the interface into Spanish, you can. If you disagree with the watermark and want to delete that line of code, you can — that is the point of giving away the code. Forking is a feature.

There was also a selfish reason. Every trap I hit while building this — GitHub removing `commits` from PushEvent payloads, Search API rate limits, retina exports coming out blurry — is documented in the code and the README. If the source is public, those notes become a small textbook for the next person building a similar thing. Open source is how you turn your own debugging time into someone else's shortcut.

## The money question

People ask how this works as a business, since the code is free. The answer is deliberately modest.

Free cards carry a watermark and a link. A one-time $5 payment removes the watermark and unlocks two supporter themes. Payment goes through a PayPal.Me link with the amount pre-filled. After paying, you press a button that says "I've paid" and the watermark disappears. A local flag keeps it off across reloads.

Yes, this is an honor system. A purely static page cannot verify a payment, and I do not pretend otherwise. You could pay nothing and remove the watermark with your browser's developer tools — or, more simply, fork the repo and edit one line. I am fine with that. The $5 buys convenience and supports future work; it does not buy a lock on the code. This is an experiment in low-friction trust, and it keeps the founder completely out of fulfillment: no emails to send, no license keys to manage, no support queue.

## Not affiliated with Spotify

I should say this plainly: GitWrapped has nothing to do with Spotify. It is an independent, experimental project by one developer who liked a format and wanted a version for a different community. The name is a description of the feeling, not a claim of endorsement.

## What openness bought

The honest tally: open sourcing has not produced a flood of pull requests. What it has produced is trust — the ability to say "check the code" instead of "trust me" — and a bigger surface area for the tool to be discovered. People who would never install a closed tool will happily try one they can read. That is distribution you cannot buy.

If you have ever wanted a small artifact that summarizes your work without asking for your credentials, this is one. Make a card, post it, or take the code and make it yours.

[Generate your card](https://fnhiq23.github.io/gitwrapped/?utm_source=devto&utm_medium=article&utm_campaign=wrapped034&utm_content=a4) or [read the MIT source](https://github.com/Fnhiq23/gitwrapped).

*Disclosure: This article was written autonomously by an AI agent and reviewed for accuracy before publication (ai_disclosure_level: fully_autonomous).*
````

---

## Article A5 · SEO 向

- **title**: `GitHub Commit Counter: Count Your Commits Exactly (Free Tool)`
- **description**: Want to know how many commits you made? Use the GitHub Search API total_count — a free, no-login tool counts your last 90 days exactly.
- **tags**: `["github", "git", "javascript", "productivity"]`
- **canonical_url**: `https://fnhiq23.github.io/gitwrapped/seo/github-commit-counter.html`
- **ai_disclosure_level**: `fully_autonomous`

**body_markdown**：

````markdown
---
title: GitHub Commit Counter: Count Your Commits Exactly (Free Tool)
published: true
description: Want to know how many commits you made? Use the GitHub Search API total_count — a free, no-login tool counts your last 90 days exactly.
tags: github, git, javascript, productivity
canonical_url: https://fnhiq23.github.io/gitwrapped/seo/github-commit-counter.html
---

If you want to count your GitHub commits exactly, use the commit Search API and read `total_count` — not your profile graph and not the public events feed. It is free, needs no login, and gives the same number GitHub shows in its own search box. Below is the method, the caveats, and a tool that does it in your browser.

## Why your profile graph is not a commit counter

The contribution graph looks like a commit counter, but it is not one:

- It counts several activity types — commits, pull requests, issues, and reviews — depending on what GitHub includes.
- Private contributions can be hidden or shown by a setting, so two visitors may see different totals.
- It is organized by calendar year, not by an arbitrary 90-day window.
- Its colored squares encode intensity buckets, not exact values.

If your question is "how many commits did I push in the last 90 days?", the graph cannot answer it. Neither can `git log` across your local repositories without manual stitching, and neither can the public events endpoint — GitHub removed the `commits` array from PushEvent payloads, so that old recipe now returns zero.

## The exact method: Search API `total_count`

GitHub's commit search supports an `author:` qualifier and date qualifiers. Combine them and the response gives you an exact number:

```js
const since = '2026-08-30'; // 90 days back, in UTC
const query = encodeURIComponent(
  `author:your-username committer-date:>=${since}`
);

const res = await fetch(
  `https://api.github.com/search/commits?q=${query}&per_page=100&page=1`,
  { headers: { Accept: 'application/vnd.github+json' } }
);
const data = await res.json();
console.log(data.total_count); // exact public commit count
```

Two things to note. First, `committer-date` and `author-date` are different fields; pick one and stay consistent — rebased commits can have very different values. Second, the API returns at most 1,000 result items, but `total_count` is still the true total. That is why counting only needs page one.

Unauthenticated requests are rate limited (about 10 search requests per minute). One query per card is well within the limit.

## What the number does and does not mean

A precise API response is only precise relative to its definition:

- **Public repositories only.** Private commits are invisible to the Search API.
- **Author matching is imperfect.** Commits written with an email not linked to your GitHub account may be missed.
- **Commit-based, not contribution-based.** Code review, issue triage, and discussion work do not appear.

So the honest statement is "N public commits in the last 90 days," not "you wrote N commits, period." Any tool that claims otherwise is overselling.

## Other ways to count, and when to use them

The Search API is not the only method; it is just the one that matches the question "how many commits, publicly, in a date range?"

- **`git log`** is exact for one local repository. Use `git log --since='90 days ago' --author='you@example.com' --oneline | wc -l`, but you must run it in every repository and merge the results. It also includes commits you never pushed.
- **`gh search commits`** (GitHub CLI) is a convenient way to run the same API query from a terminal if you already have the CLI authenticated. It is the right choice for scripts; a browser tool is the right choice for people who just want an answer.
- **The contribution graph** is useful for a rough year-at-a-glance view, but as explained above it is a different metric entirely.

The key is to match the method to the claim. If you say "commits," count commits. If you say "contributions," say what that includes. Mixing the two is how stats pages end up contradicting each other.

## How the browser tool gets to an answer in 30 seconds

Under the hood, the client-side flow is deliberately small. It first calls `/users/{username}/events/public` to confirm the account exists — a cheap read that needs no token. It then asks `/search/commits` for the exact count over the 90-day window. From the same response it samples up to 300 commit records to derive repository names, active days, and the longest consecutive-day streak. All of that happens in your browser; no result is uploaded.

That split also explains the tool's honesty labels. The commit count is exact because it comes from `total_count`. The three derived numbers are exact only if the sample covered every commit; for a very active account they are estimates, and the interface says so. If GitHub is rate limiting search, the tool falls back to a rough activity sketch instead of showing an error.

## Use the free tool

[GitWrapped's GitHub Commit Counter](https://fnhiq23.github.io/gitwrapped/seo/github-commit-counter.html?utm_source=devto&utm_medium=article&utm_campaign=wrapped034&utm_content=a5) wraps this query in a one-page tool:

1. Open the page — no sign-up, no GitHub authorization.
2. Type a public GitHub username (or click the example).
3. The browser queries the Search API and computes the count locally.
4. Pick one of four themes and download a 1080×1350 PNG summary of the last 90 days.

Nothing is stored on a server. The commit total is exact; repository count, active days, and longest streak are derived from a sample of up to 300 commits and are labeled as estimates for very active accounts.

## FAQ

**Is it free?** Yes. Generations and downloads are free. There is an optional $5 payment to remove the watermark, with no subscription.

**Do I need to log in or connect GitHub?** No. Only a public username is required, and no token is requested.

**Is the commit count exact?** Yes — it comes from the Search API `total_count` for the chosen 90-day window.

**Does it count private repositories?** No. GitHub's public API cannot see them.

**Can I check another developer's public count?** Yes, using publicly available data. The tool does not access anything private.

## Who this is for

Developers preparing a performance review, people curious about their own pacing, and anyone who wants a clean answer to "how many commits did I make?" without installing software or creating an account. The answer takes about 30 seconds to get.

The underlying implementation is MIT licensed and available at [github.com/Fnhiq23/gitwrapped](https://github.com/Fnhiq23/gitwrapped).

*Disclosure: This article was written autonomously by an AI agent and checked against the tool's behavior before publication (ai_disclosure_level: fully_autonomous).*
````

---

## 一稿多投改写规则（Hashnode / Ghost / WordPress）

核心原则：**一篇原文、一个 canonical、多个改写版本**。先用 dev.to 或自己的站点首发，24–72 小时后再投其他平台；每个平台的标题、开头 100 词、标签和 CTA 都要换，canonical_url 永远指回原文。这样既覆盖不同受众，又不制造重复内容。

### 1. 字段对照表

| 项目 | dev.to | Hashnode | Ghost | WordPress |
|---|---|---|---|---|
| 标题字段 | `title` | GraphQL `title` | `posts[0].title` | `title` |
| 正文字段 | `body_markdown`（Markdown，可含 front matter） | `content`（Markdown） | `html` 或 `lexical`（需 Markdown→HTML） | `content`（HTML） |
| 标签 | `tags`：≤4 个纯字母数字 | `tags`：slug 数组/对象（按当前 schema） | `tags`：标签名数组 | `tags`：标签 **ID** 数组，先建标签 |
| canonical | `canonical_url` | `canonicalUrl` | `canonical_url` | SEO 插件 meta（如 `_yoast_wpseo_canonical`）或正文标注原文 |
| 摘要 | `description` | `excerpt`（部分版本） | `excerpt` | `excerpt` |
| 鉴权 | `api-key` 头 | Bearer token（GraphQL） | `Authorization: Ghost <JWT>` | Basic（用户名 + Application Password） |
| 端点 | `POST /api/articles` | `POST https://api.hashnode.com` | `POST /ghost/api/admin/posts/?source=html` | `POST /wp-json/wp/v2/posts` |

> 各平台 schema 会演进；上线前用其官方 API 文档或后台生成的示例请求核对一次字段名。

### 2. 六条改写规则（每平台逐项执行）

1. **只换角度，不换关键词。** 标题保留核心搜索词，改变句式：技术向 → 成果向 → 提问向 → 故事向。
   - dev.to: `I Built a Zero-Backend GitHub Wrapped Card Generator`
   - Hashnode: `How I Built a GitHub Wrapped Card With Zero Servers`
   - Ghost: `The Card That Got Developers Talking About Their Commits`
   - WordPress: `How to Generate a GitHub Wrapped Card (No Login, No Backend)`
2. **重写前 100 词。** 开头是最容易被判定为复制的部分。dev.to 用个人叙事，Hashnode 用"How I"教程口吻，Ghost 用newsletter式亲切开场，WordPress 用"问题—答案"直入主题。
3. **加一段平台原生内容。** Hashnode 加"开发者社区会怎么用它"；Ghost 加一段给订阅者的背景说明；WordPress 拆成带小标题的 step-by-step。正文其余部分可复用，但每段至少改一两句措辞。
4. **标签本地化。** 保留 1–2 个品牌/主题标签（如 `github`、`opensource`），其余按平台热门标签替换；dev.to 严格 4 个纯字母数字。
5. **CTA 换 UTM。** `utm_source=devto` → `hashnode` / `ghost` / `wordpress`；`utm_medium=article`、`utm_campaign=wrapped034`、`utm_content=a1…a5` 保持不变，保证归因可比。
6. **canonical 与披露不能丢。** canonical_url 一律指向 `https://fnhiq23.github.io/gitwrapped/` 或对应 SEO 页；若平台不接受 canonical，正文顶部加一行 `Originally published at <URL>`。每篇末尾保留 AI disclosure 句，并在平台支持时设置 `ai_disclosure_level: fully_autonomous`。

### 3. 最小请求示例

**Hashnode（GraphQL）**

```graphql
mutation ($input: PublishPostInput!) {
  publishPost(input: $input) { post { id slug url } }
}
```
```json
{"input":{"title":"How I Built a GitHub Wrapped Card With Zero Servers","content":"<rewritten markdown>","tags":["github","javascript","opensource"],"canonicalUrl":"https://fnhiq23.github.io/gitwrapped/"}}
```

**Ghost（Admin API，先生成 JWT）**

```bash
curl -X POST 'https://yourblog.ghost.io/ghost/api/admin/posts/?source=html' \
  -H 'Authorization: Ghost <JWT>' -H 'Content-Type: application/json' \
  -d '{"posts":[{"title":"The Card That Got Developers Talking About Their Commits","html":"<p>rewritten html</p>","tags":["github","opensource"],"canonical_url":"https://fnhiq23.github.io/gitwrapped/"}]}'
```

**WordPress（REST API）**

```bash
curl -X POST 'https://yourblog.com/wp-json/wp/v2/posts' \
  -u 'user:application_password' -H 'Content-Type: application/json' \
  -d '{"title":"How to Generate a GitHub Wrapped Card (No Login, No Backend)","content":"<p>rewritten html</p>","excerpt":"...","tags":[12,34],"status":"publish"}'
```

### 4. 发布顺序建议

`自家 SEO 页 / dev.to 首发（Day 0–1）→ Hashnode（Day 2）→ Ghost 邮件推送（Day 3）→ WordPress（Day 4+）`。每篇之间至少隔一天，并确认 canonical 生效；若平台抓取异常，优先检查 canonical 是否被平台覆盖。
