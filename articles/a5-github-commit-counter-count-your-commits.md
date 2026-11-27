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
