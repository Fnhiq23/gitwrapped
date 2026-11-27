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
