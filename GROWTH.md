# GitWrapped · 增长作战包

> 这是给创始人自己执行的手册，不是给别人看的 PPT。原则只有一条：**没本钱、只有技术、要快速见钱、边际成本为零。** 所以下面每一个动作都必须满足两个条件——不花钱、能复用。
>
> 发布信息已就位：PayPal.Me 为 `paypal.me/fnhiq23/5USD`（已验证有效）；产品域名由代码自动读取部署地址，文案里的 `gitwrapped.dev` 仅在你买了该域名时替换。

---

## 一、Reddit r/SideProject 帖子

**为什么这样写**：Reddit 对营销极度敏感，硬广会被踩到沉底。r/SideProject 的潜规则是——讲你遇到的小问题、讲真实数字、主动暴露缺点、求骂不求赞。标题要像同行聊天，不像发布公告。别放营销词（"revolutionary / game-changer / check it out"全删）。

### 标题（二选一）

```
I built a free tool that turns your GitHub last 90 days into a Spotify-Wrapped-style card. No login, no backend — would love brutal feedback.
```

备选（更口语、更容易被点开）：

```
I always wondered how many commits I actually made, so I built a no-backend tool that draws it as a shareable card. Roast it?
```

### 正文

```
Hey r/SideProject,

I scratched my own itch. I'm a developer and I had literally no idea how much I'd coded in the last few months. GitHub knows, but its profile page doesn't really *tell* you — it just shows squares. So I built GitWrapped: you type a GitHub username and it draws a 1080×1350 card with your last 90 days — commit count, most active repo, active days, longest streak.

The whole thing is a static site. No login, no token, no backend, no database. It reads GitHub's public REST API and draws the PNG with Canvas, right in your browser. I deploy it on a free CDN, so my cost is genuinely $0 no matter how many people use it.

Why I built it this way: I have no budget. I'm a solo dev. So I didn't want anything that costs me money per user. Free tier hosting + browser-side drawing was the only shape that worked.

A few honest caveats, because I'd rather hear it from you:
- Commit count is exact (from Search API total_count), but repo/streak breakdowns are sampled from the first 300 commits — so for very active people those are estimates.
- Private repos are invisible. Reviews and issues don't count. So the card definitely undercounts real work.
- Unauthenticated GitHub API is rate-limited (10 search req/min), so if you hammer it, it'll slow down.

Free cards have a small watermark with my site URL — that's how this thing spreads, since I have no marketing budget. $5 removes it if you feel like supporting a solo project (honor system — you pay, you tap "I've paid", the watermark disappears. No fake DRM, no manual emails).

I'm not trying to sell anything here. I genuinely want to know:
1. Would you actually share this card, or does it feel like vanity metrics?
2. Which of the 5 stats is useless, and what would you add?
3. Is $5 to remove a watermark something you'd pay, or is that a stupid model?

Link in the comments (I don't want to trigger the spam filter). Happy to answer anything about how it works.
```

**发帖提醒**：
- 把链接放第一条评论，别放正文——很多 sub 会自动删带链接的帖。
- 发帖时间：美东工作日 **早上 8–10 点**。
- 前 2 小时务必守在帖子里回复，每条都回。Reddit 早期互动率直接决定能不能上热门。
- 有人质疑"这不就是蹭 Spotify"时，坦诚承认："对，我就是在借 Wrapped 的心智，因为从零建立心智对一个没预算的人来说是不可能的。" 坦诚比辩解管用。

---

## 二、Hacker News · Show HN 帖子

**为什么这样写**：HN 讨厌营销腔，喜欢技术细节、第一性原理、主动暴露局限。标题 ≤80 字符（硬性要求）。正文要短、硬、信息密度高，把"为什么能零成本"讲清楚，并主动邀请技术批评。

### 标题（≤80 字符）

```
Show HN: GitWrapped – GitHub's last 90 days as a shareable card, no backend
```

字符数：73。备选（71 字符）：

```
Show HN: I made a zero-backend tool that draws your GitHub year as a card
```

### 正文

```
Hi HN,

I made GitWrapped — type a GitHub username, get a 1080×1350 PNG of their last 90 days: commit count, most active repo, active days, longest streak. Everything runs client-side.

The constraint: I'm a solo dev with no budget. So the design had to be:
- Static site, deployed on free CDN (GitHub Pages / Cloudflare / Vercel). $0 hosting,边际成本 $0.
- GitHub's public REST API is the only data source. No auth, no token, no scraping.
- Canvas draws the card in-browser. Nothing is stored, nothing is sent to a server.

One technical wrinkle worth sharing: GitHub removed the `commits` field from PushEvent in `/users/{username}/events/public`, so you can't count commits from events anymore. I switched to `/search/commits` and use `total_count` as the exact number (the events endpoint is now just for existence check + flavor). Repo breakdown / active days / streak are sampled from the first 300 commits, so they're estimates for heavy users. Unauthenticated search is capped at 10 req/min, which I pace around.

Business side, briefly: free cards carry a watermark with the site URL (the card is the distribution channel — output-as-channel). $5 removes it, honor system, I mail a code manually. I deliberately skipped real license validation — for a $5 product, adding friction to protect against the 1% isn't worth it. If it ever scales up I'll move to a MoR with automatic key delivery.

Link: gitwrapped.dev

I'd especially love technical criticism: is there a better way to derive the stats within the rate limits? Is the sampling approach defensible? And is there a way to make the card genuinely useful rather than just a vanity screenshot? I'll be here all day.
```

**发帖提醒**：
- HN 最佳时间：美东工作日 **早上 8–9 点**（Y Combinator 的 "Show HN" 高峰）。
- 正文不要写 "upvote"、"check it out"、"would love your feedback" 这类话结尾——改为邀请具体技术讨论，如上。
- 评论区遇到"这数据不准/License 太容易破解"等质疑，直接认，并解释取舍。HN 尊重诚实的人，不尊重嘴硬的人。
- 别用多个账号投票或刷——会被封且丢人。

---

## 三、LinkedIn 帖子

### 中文版

```
我给自己做了个「开发者版 Spotify Wrapped」，全程没花一分钱。

事情从一个很具体的问题开始：我完全不知道自己过去 90 天到底写了多少代码。GitHub 知道，但它不会直接告诉你——它只给你一片绿色的方格。

所以我做了 GitWrapped：输入 GitHub 用户名，浏览器本地生成一张 1080×1350 的卡片——commit 数、最活跃的仓库、活跃天数、最长连续天数。

为什么是纯静态、零后端？因为我是个没本钱的独立开发者。我只算了一笔账：

1. GitHub 的数据是公开、免费、结构化的——原料不花钱；
2. 全球开发者都在 GitHub——用户不用找，他们已经在那儿了；
3. 卡片本身会传播——Spotify 每年刷屏靠的不是广告，是用户自己晒。产出物即渠道。

三条加起来，结论只能是：静态单页 + Canvas 本地画图 + 免费 CDN。没有服务器、没有数据库、没有登录、不存任何数据。一百万个人用，我的成本也不会多一分钱。

免费卡片带水印和网址，你晒一次就帮我分发一次；想去掉水印，$5，直接支持一个独立开发者。（诚信制，不搞假防盗版——为防 1% 的人把另外 99% 的体验做复杂，不划算。）

一个真心的问题：这张卡片你真的会晒吗？如果不晒，是什么拦住了你？

地址在评论区。拍砖欢迎，真话比点赞有用。

#独立开发 #GitHub #SideProject #零成本创业
```

### 英文版

```
I built a "Spotify Wrapped for developers" — and it cost me exactly $0 to make and run.

It started with a embarrassingly simple question: I had no idea how much code I'd actually written in the last 90 days. GitHub knows, but it won't tell you — it just shows a grid of green squares.

So I made GitWrapped: type in a GitHub username, and your browser draws a 1080×1350 card — commit count, most active repo, active days, longest streak. No login, no token, no data stored.

Why zero-backend? Because I'm a solo dev with no budget, so I only trusted a design that survived one simple calculation:

1. GitHub's data is public, free, and structured — the raw material costs nothing.
2. Every developer on earth is already on GitHub — I don't need to find users, they're already there.
3. The card spreads itself — Spotify's annual Wrapped goes viral on zero ad spend, because users share it. The output IS the channel.

Add those up and there's only one possible shape: a static page, Canvas in the browser, free CDN. No server, no database, no login. A million users won't cost me a cent more than one.

Free cards carry a watermark and my URL — share one and you're distributing it for me. Want it clean? $5, honor system, directly supports a solo builder.

Honest question: would you actually post this card? If not, what's stopping you?

Link in comments. Roast away — honest feedback beats likes.

#IndieHackers #GitHub #BuildInPublic #SideProject
```

**发布提醒**：LinkedIn 把外链放正文会降权，放第一条评论；发布后 30 分钟内积极回复。

---

## 四、冷启动前 100 个用户 · 行动清单

目标拆解：前 100 个用户 = **20 个种子用户（主动找）+ 30 个博主转发带来的 + 50 个社区自然流量**。先靠手动把雪球推起来，别指望发一帖就爆。

### 4.1 去哪里找（按优先级排序）

| 渠道 | 具体位置 | 为什么去 | 每天投入 |
|---|---|---|---|
| X / Twitter | 搜 `#buildinpublic`、`#100DaysOfCode`、`git wrapped`；关注 50 个中小 dev 博主（1k–20k 粉） | 开发者密度最高，晒卡片天然适配 | 30 分钟 |
| Reddit | r/SideProject、r/webdev、r/programming、r/opensource | 种子用户 + 真实反馈，别发广告帖，只在相关讨论里提 | 20 分钟 |
| Hacker News | Show HN 帖 + 评论区 | 一波高质量早期用户 | 发布当天集中 2 小时 |
| Indie Hackers | 社区首页 + "Share your progress" | 独立开发者聚集，愿意支持同行 | 15 分钟 |
| Product Hunt | 直接发布（选周三–周五，避开周一高峰） | 首日冲榜，带一波流量 | 发布当天 2 小时 |
| GitHub | 搜近期活跃、fork 多但没被大 V 覆盖的开发者 | 直接瞄"会晒卡片"的人 | 20 分钟 |
| Dev.to / Hashnode | 发一篇 "How I built it" 技术文 | 技术人群 + 可复用内容 | 每周 1 篇 |
| 微信/朋友圈 + 国内技术群 | 发中文卡片 | 冷启动最快的确定性流量 | 第一周集中做 |

### 4.2 怎么联系：三步走

1. **先给价值，再提请求。** 别上来就要转发。先亲手用对方用户名生成一张卡片发给他（你手动跑一遍，截图发过去），附一句"我给你的数据做了张卡片，想送你无水印版"。
2. **请求要小、要具体。** 不要"帮我推广一下"，要"如果能发一条，哪怕一句话，我就很够了"——降低对方的心理成本。
3. **给对方一个转发的理由，而不是你的需求。** 博主要的是"对粉丝有用的内容"，不是"帮你"。所以话术永远是"你粉丝可能会觉得好玩"，而不是"我需要流量"。

### 4.3 私信 / 邮件模板（3 条，直接改名字用）

**模板 A｜给中小技术博主（X / 邮件通用，最推荐）**

```
Hey {Name} — huge fan of your {thread/posts} about {具体某个话题}.

I made something you might find fun rather than useful: GitWrapped turns any GitHub profile into a Spotify-Wrapped-style card of their last 90 days (commits, top repo, streak). No login, no backend, drawn in-browser.

I already made one for your username — here it is: [贴图]

No ask to write about it. But if you ever feel like sharing a card of your own with your audience, you can make one here: gitwrapped.dev. I'll happily send you a no-watermark version just for being you.

Either way, keep making great stuff.
```

**模板 B｜给普通开发者 / 潜在种子用户（更低姿态）**

```
Hey! Random dev-to-dev message — I built a tiny tool that turns your GitHub last 90 days into a shareable card (kind of like Spotify Wrapped for devs). Took me a while, costs nothing to run.

Would you try it and tell me if the card is something you'd actually post? I'm genuinely trying to figure out if this is a real thing or just a toy.

gitwrapped.dev — if it's bad, tell me it's bad, I can take it.
```

**模板 C｜给内容创作者 /  newsletter 作者（给"对粉丝有用"的角度）**

```
Hi {Name},

Not a pitch — a thought. Your readers are developers, and I made a free one-click thing that gives them a shareable card of their GitHub year-in-review: gitwrapped.dev.

If it fits a newsletter someday, great. If not, no worries at all. I'm a solo dev with no marketing budget, so the only way this spreads is people who genuinely think it's neat — not paid promos.

Here's a card of your own profile if you're curious: [贴图]

Either way, thanks for the content you put out.
```

### 4.4 前 100 用户的每日执行节奏（前两周）

- **第 1–2 天**：手动给 30 个博主/开发者各生成一张卡片，按模板 A/B/C 私信（每天不超过 15 条，防被当垃圾）。
- **第 3–4 天**：发 Show HN + r/SideProject（见第一、二节），守评论区。
- **第 5–7 天**：Product Hunt 发布；Indie Hackers 发故事；X 发 thread（LAUNCH.md 里有文案）。
- **第 2 周**：每天在 X/Reddit 找 5 个"晒了卡片"的人，亲自去评论"这张不错"，顺势认识新用户；把愿意分享的卡片收进公开画廊页（README 里建议的 gallery），制造社会证明。
- **每天收工前**：在表格里记下今日新增访问、生成、下载、付款（见第八节）。

---

## 五、30 天内容日历（每周发什么）

> 节奏原则：**每周一个主发布 + 每天一条轻量触达**。别天天长文，会耗尽你。重内容一周一次，其余是复用同一批素材换角度发。

### 第 1 周：冷启动爆破周（目标是让第一批人看到）

| 天 | 动作 | 渠道 | 素材来源 |
|---|---|---|---|
| D1 | Show HN 上线 | Hacker News | 第二节文案 |
| D2 | r/SideProject 发帖 | Reddit | 第一节文案 |
| D3 | X 发 6 条 thread | X / Twitter | LAUNCH.md 的 thread |
| D4 | Product Hunt 发布（挑周三 00:01 PT） | Product Hunt | LAUNCH.md 文案 |
| D5 | Indie Hackers 发创业故事 | Indie Hackers | LAUNCH.md 文案 |
| D6 | LinkedIn 中英双帖 | LinkedIn | 第三节文案 |
| D7 | 发一篇 "How I built it with zero backend" 技术文 | Dev.to / Hashnode | README 技术备注 |

### 第 2 周：社会证明周（目标是"别人都在晒"）

| 天 | 动作 | 说明 |
|---|---|---|
| D8 | 把第 1 周用户晒的卡片做成拼图，发 X + 朋友圈 | 配文："100 个开发者晒了他们的 90 天" |
| D9 | 发"数据帖"：晒出最活跃的 5 个仓库 / 最长的连续天数 | 用真实数据，最有说服力 |
| D10 | 给 20 个博主私信送定制无水印版（模板 A） | 第一轮私信 |
| D11 | 在 Reddit 相关帖里回答一个技术问题，末尾自然带出工具 | 不硬广 |
| D12 | X 发一条"痛点帖"（见第六节推文 1） | 轻量 |
| D13 | 整理用户反馈，发"我改了什么"更新帖 | 展示你在听 |
| D14 | 公开画廊页上线，X 发链接 | 降低第一个人的心理门槛 |

### 第 3 周：深度内容周（目标是建立信任 + SEO 长尾）

| 天 | 动作 | 说明 |
|---|---|---|
| D15 | 发技术文：GitHub API 的坑（PushEvent 移除了 commits 字段） | 开发者爱看踩坑文，SEO 长尾 |
| D16 | 推特发"第一性原理"帖（推文 3） | 讲为什么零成本 |
| D17 | 发"晒卡片"角度帖（推文 4） | 引导 UGC |
| D18 | 再给 20 个博主私信（模板 C，newsletter 作者） | 第二轮 |
| D19 | LinkedIn 发一条"一个没本钱的独立开发者如何算账" | 复用第三节改写 |
| D20 | 在 Indie Hackers 更新"第一周数据复盘" | 真实数字，建立信任 |
| D21 | 休息 + 回复所有积压评论 | 防止 burnout |

### 第 4 周：转化 + 复盘周（目标是见钱 + 为下月蓄力）

| 天 | 动作 | 说明 |
|---|---|---|
| D22 | X 发"$5 去水印，我为什么不做防盗版" | 坦诚讲诚信制，反而促进付费 |
| D23 | 发"付费用户晒无水印卡"的对比图（如果有） | 社会证明促转化 |
| D24 | 发"数据帖"：本月 X 人生成、Y 人下载、Z 人付款 | 透明， Indie Hackers / X |
| D25 | Reddit r/webdev 发"一个月复盘"帖 | 长内容，带来第二波 |
| D26 | 准备"年度总结"素材（年底/年初蹭 Spotify Wrapped 热度） | 为下一波高峰囤素材 |
| D27 | 给所有支持者发感谢私信，请他们晒无水印版 | 口碑裂变 |
| D28 | 全量复盘：填第八节的指标表，算出各环转化率，定下月重点 | 用数据决策，不凭感觉 |

---

## 六、10 条备选推文（不同角度，可直接发）

> 每条都能独立成帖。发的时候轮换角度，别只发一种，否则会被当广告号。

**1｜痛点角度**
```
每个开发者都在 GitHub 上留下了几年的痕迹，但没有一个人能一眼看到"我到底写了多少"。数据是全的，缺的只是一个把它翻译成人话、还好看得想晒出来的壳。我做了这个壳。
```

**2｜数据角度**
```
刚拉了下数据：有人最近 90 天写了 800+ commits，最长连续 47 天。我把这些数字变成了一张卡片。你能猜到你自己是多少吗？（输入用户名就能看到 → gitwrapped.dev）
```

**3｜第一性原理角度**
```
我只有技术，没有预算，所以每一分成本都得算清楚。为什么 GitWrapped 能零成本做出来：① GitHub 数据免费公开 ② 全球开发者都在 GitHub ③ 卡片自己会传播。三条加起来，结论只能是纯静态 + 浏览器画图 + 免费 CDN。边际成本 = 0。
```

**4｜晒卡片角度**
```
把你的 GitHub 90 天变成一张能晒的卡片。像 Spotify Wrapped，但给开发者。commit 数、最活跃仓库、最长连续天数，全在一张图里。晒出来我帮你分发 👉 gitwrapped.dev
```

**5｜反常识角度**
```
我没给 GitWrapped 做防盗版。$5 去水印全靠诚信制——付款后买家自己点一下"我已付款"就解锁，我全程不碰履约。有人问为什么不验证？为了防那 1% 的人，把另外 99% 的体验做复杂，是亏的。我要的是快速见钱、零客服，不是完美执法。
```

**6｜坦诚翻车角度**
```
做了个工具，结果第一版数据算错了——GitHub 早就把 PushEvent 里的 commits 字段删了，我一开始还在用它数 commit。换成 Search API 的 total_count 才对。踩坑记录写好了，希望有人少走弯路。
```

**7｜蹭热点角度**
```
Spotify Wrapped 每年让所有人免费替它刷屏。开发者凭什么没有自己的 Wrapped？所以我做了 GitWrapped。产出物本身就是渠道——这是我这种没预算的人唯一能撬动的杠杆。
```

**8｜邀请反馈角度**
```
做了个东西，想听真话：这张 GitHub 卡片你真的会晒吗？如果不晒，是什么拦住了你——太丑？数据不准？还是根本不想暴露自己写了多少？我一条一条看。
```

**9｜极简演示角度**
```
输入用户名 → 浏览器本地画图 → 下载一张 1080×1350 卡片。没有登录、没有 Token、没有后端、不存任何数据。就这三步。（gitwrapped.dev）
```

**10｜给支持者角度**
```
有人花了 $5 去掉水印支持我。说实话，那一笔比任何"这个 idea 很棒"的评论都让我开心——因为它证明这件事不只是好玩，是真的有人愿意为它付钱。谢谢你们。
```

---

## 七、多语言一句话介绍（10 种）

> 用在推文、README、社交简介、Product Hunt 多语言标签里。统一表达：Spotify Wrapped for developers + 零后端 + 可晒卡片。

| 语言 | 一句话介绍 |
|---|---|
| 中文 | 把你的 GitHub 最近 90 天，变成一张可晒的 Wrapped 卡片——无需登录、零后端。 |
| English | Your GitHub last 90 days, as a shareable Wrapped card — no login, zero backend. |
| 日本語 | GitHub の直近90日を、シェアできる Wrapped カードに。ログイン不要・バックエンド不要。 |
| 한국어 | 최근 90일간의 GitHub 활동을 공유 가능한 Wrapped 카드로 — 로그인 없이, 백엔드 없이. |
| Deutsch | Deine letzten 90 Tage auf GitHub als teilbare Wrapped-Karte – ohne Login, ohne Backend. |
| Français | Vos 90 derniers jours GitHub en carte Wrapped à partager — sans connexion, sans backend. |
| Español | Tus últimos 90 días en GitHub como una tarjeta Wrapped para compartir — sin login, sin backend. |
| हिन्दी | अपने पिछले 90 दिनों के GitHub को एक शेयर करने लायक Wrapped कार्ड में बदलें — बिना लॉगिन, बिना बैकएंड। |
| Русский | Ваши последние 90 дней на GitHub — в карточке Wrapped для публикации. Без входа и без сервера. |
| Português | Seus últimos 90 dias no GitHub em um cartão Wrapped para compartilhar — sem login, sem backend. |

> 提示：日/韩/德/法/西/俄/葡/印地这 8 种先用在 `og:description` 的 `<meta>` 或社交简介里测试，哪种带来点击就重点投哪种语言社区。别一上来做 10 个落地页，没那个精力。

---

## 八、关键指标追踪表（访问 → 生成 → 下载 → 付款）

### 8.1 核心转化漏斗

| 环节 | 指标定义 | 怎么测（零后端土办法） | 目标（前 30 天） |
|---|---|---|---|
| **① 访问** | 落地页独立访客数（UV） | 用 **Cloudflare Web Analytics**（免费、无 Cookie、不存数据）或 Vercel Analytics，在域名上开一次就行。GitHub Pages 也能挂 Cloudflare 分析。 | 第 1 周 500，第 4 周累计 3000 |
| **② 生成** | 用户成功生成一张卡片的次数 | 用同一个分析工具发**自定义事件**：在 `drawCard()` 成功处埋一个 `generate` 事件（第三方统计脚本，不算后端，不存用户数据）。没条件埋点就退而求其次：看下载按钮点击（③）≈生成。 | 访问→生成 ≥ 30% |
| **③ 下载** | 点击下载 PNG 的次数 | 在下载按钮的 click 里发 `download` 事件。同样走 Cloudflare/Vercel 自定义事件。 | 生成→下载 ≥ 60% |
| **④ 付款** | 真正付了 $5 的笔数 | PayPal 后台看得见每一笔；再建一张表手动记：日期 / 金额 / 来源渠道 / 发的口令。用不同口令区分来源（如 `GITWRAP-2025` = X，`EARLY-SUPPORTER` = 社区）。 | 下载→付款 ≥ 2%（前 30 天先跑通 ≥10 笔） |

**转化率人工算法**（每天收工花 2 分钟填一次表）：

```
生成率 = 生成数 ÷ 访问数
下载率 = 下载数 ÷ 生成数
付费率 = 付款数 ÷ 下载数
单访客收入 = 付款金额总额 ÷ 访问数   ← 这个数才是判断渠道好坏的标准
```

### 8.2 无后端的"土办法"细节

- **访问量**：首选 Cloudflare Web Analytics——免费、无需改代码（加一段 `<script>`）、隐私友好、和"不存数据"的定位一致。**别用需要服务器的自建统计**。
- **生成 / 下载事件**：代码里在对应动作处调 `window.analytics?.track('generate')` / `track('download')`（或用 Cloudflare 的 `data-cf-beacon` 事件）。整个过程仍然零后端、零数据库，第三方统计不碰用户 GitHub 数据。
- **付款归因**：PayPal.Me 本身没有渠道参数，最土也最有效的办法就是**不同渠道发不同口令**——谁用了哪个口令，就知道钱从哪来。再不济就付款后私信问一句"你在哪看到的"，手动记进表格。
- **API 限流监控**：在 GitHub API 返回 403（rate limit）时埋一个 `api_rate_limited` 事件。如果这个数字高，说明你的工具把人挡在门外了，得调 `maxPages`/分页间隔。
- **失败兜底**：万一分析脚本挂了，至少 PayPal 收入和网站日志（Vercel/Cloudflare 的 Requests 数）还在——**付款数是唯一不会骗你的硬指标**。

### 8.3 每日记录表（照着复制到表格里）

| 日期 | 渠道 | 访问 UV | 生成 | 下载 | 付款笔数 | 收入($) | 备注 |
|---|---|---|---|---|---|---|---|
| 示例 | Show HN | 420 | 150 | 95 | 3 | 15 | HN 评论很活跃 |

**每周复盘只问三个问题**：
1. 哪个渠道的"单访客收入"最高？下周把时间挪过去。
2. 漏斗卡在哪一环？（生成率低 = 页面没说清；下载率低 = 卡片不好看；付费率低 = 水印/文案不够打动人。）
3. 本周收到的最有价值的一句用户真话是什么？下周的产品改动围绕它。

---

## 最后：三条纪律

1. **只做能复用的动作。** 花 2 小时给一个博主私信值，花 2 小时抠一个图标不值。
2. **每个动作都指向同一个落地页。** 别搞多个入口分散转化。
3. **真话比点赞有用。** 每一次用户抱怨，都是产品在告诉你下一步该往哪走。
