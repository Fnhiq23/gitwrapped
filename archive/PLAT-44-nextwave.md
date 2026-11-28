# GW-2026-044-RPT · 新一代 / 被忽略平台流量洼地实测清单

> 编号：**GW-2026-044-RPT** ｜ 日期：2026-11-29 ｜ 角色：罗盘II·新一代流量洼地实测专员
> 项目：GitWrapped（GitHub 90 天卡片生成器，纯前端、MIT、收款 `paypal.me/fnhiq23/5USD`）
> 线上：https://fnhiq23.github.io/gitwrapped/
> 前序报告：`archive/PLAT-33-platforms.md`（GW-2026-033-RPT，已覆盖 14 平台）。**本报告不重复其绿灯六平台与红灯四平台的既有结论**，只报告新探测结果。
> 探测性质：**只读 GET/POST 公开端点**。未注册账号、未发帖、未绕过任何人机验证、未伪造身份。所有状态码均为本机 curl 真实返回。

---

## 0. 执行摘要

1. 本轮对 **16 个新平台/新入口**做了真实 HTTP 探测，其中 **13 个拿到明确状态码**（200 / 403 / 404 / 405 / 410 / 429 / 401），3 个为 **000 超时**（本环境不可达，如实标注，不推断平台状态）。
2. **最有价值的新发现不是"又一个能发帖的平台"，而是两类新物种**：
   - **Agent 可读站点**：Microlaunch 在 HTML 中公开声明 `agent:endpoint = https://microlaunch.net/.well-known/search?q={query}`，直接返回 Markdown。实测 GET 200，且已存在 `/tag/wrapped` 品类（4 个产品）——GitWrapped 属于这个品类，是精准长尾洼地。
   - **只读情报 API**：HN Algolia API 实测 200，能检出 2021 年 `Show HN: GitHub Wrapped`（8 分 / 7 评论）等真实历史帖。PLAT-33 把 HN 整体判红灯，但没有利用只读 API 做"标题/时机/同类帖"情报层。
3. **两个明确的"真人墙"新证据**：Gitea.com 注册页含 **hCaptcha**（`data-captcha-type="h-captcha"` + `hcaptcha.com/1/api.js`），且匿名仓库搜索 **429**；SaaSHub 返回 **403 Cloudflare "Just a moment..."**。两者都不能算"邮箱即可"的自动化通道。
4. **一个失效清单修正**：`uneed.cc` 已变成中文算命站「问真岛」，不再是 indie 产品目录；`uneed.me` 超时。网上流传的 Uneed 提交入口不可信。
5. **结论**：新一代里没有出现"比 dev.to/GitHub/Hashnode 更好的自动发布通道"，但出现了**两个零真人、零成本的增量层**：HN Algolia 情报层（立刻可用）+ Microlaunch Agent 搜索/品类层（需人工确认提交方式）。其余新平台多为"可读不可发"或"注册卡 captcha"，维持 PLAT-33 红灯判断。

---

## 1. 实测方法学与图例

### 1.1 方法

- 工具：Bash + `curl -sS -L --connect-timeout 6~8 --max-time 12~16`，UA 为 `Mozilla/5.0 ... GitWrappedResearch/1.0`（如实标识研究用途，不伪装真人浏览器）。
- 取值：`-o body -w "%{http_code}"`，记录 HTTP 码 + 响应字节数 + 响应片段。
- 范围：仅公开 GET 端点（首页 / RSS / robots.txt / API 文档 / 公开 GraphQL 端点 / 注册页只读查看）；仅两次 POST：Product Hunt GraphQL 无 token 查询、SourceHut GraphQL `__typename` 查询——**均为只读查询，非发布请求**。
- 禁止项执行：未提交任何注册表单、未发布内容、未调用任何需要凭据的发布接口、未更换 IP/UA 绕过 403/429、未破解 Anubis/hCaptcha。

### 1.2 图例

| 标记 | 含义 |
|---|---|
| ✅ 实测 | 本报告亲自 curl，有状态码与片段 |
| ⚠️ 推断 | 依据公开页面/文档，未做注册或发布实测（任务禁止注册） |
| 000 | 本环境连接超时或不可达，**不等于平台宕机** |
| 真人墙 | 存在手机号 / captcha / 人工审核 / OAuth 强制身份 |
| 推荐指数 | 5=立刻自动用；4=有明确增量价值；3=可用但需人工；2=受限；1=红灯/不可达 |

---

## 2. 新平台准入矩阵（16 个新入口）

> "注册门槛"列凡标 ⚠️ 均为**未实测推断**，创始人采用前须自行验证。
> "实测 HTTP 状态"列只填本报告真实拿到的码。

| 平台 / 入口 | 类型 | 注册门槛（⚠️推断） | 发布 API | 是否需真人 | 实测 HTTP 状态 ✅ | 是否限真人 | 推荐指数 | 流量体量（⚠️推断） |
|---|---|---|---|---|---|---|---|---|
| **HN Algolia API**（hn.algolia.com/api/v1） | 只读搜索 API | 无需注册 | ❌ 只读，不可发 | 否 | **200**（两次：26314 B / 8147 B） | 否（只读） | **4** | HN 千万级 PV，API 可查全量历史 |
| **Microlaunch Agent Search**（microlaunch.net/.well-known/search） | AI-Agent 可读目录 | 未实测（提交路径未知） | ❌ 仅搜索；已暴露 `/tag/wrapped` | 未知 | **200**（23460 B）；`/tag/wrapped` 直连 **403** | 未知 | **4** | 长尾目录，Wrapped 品类仅 4 产品 |
| **SourceHut**（sourcehut.org / meta.sr.ht） | Git 托管 + 邮件列表 | ⚠️ 邮箱；**可完全跳过注册，用邮件参与贡献**（注册页原文） | GraphQL（文档存在） | 否（邮件路径）；是（API 路径被 Anubis 挡） | 首页 **200**；`man.sr.ht` **200**；注册页 **200**；`/api/` **404**；`/api/v1/repos` **404**；GraphQL **403 / 405 / 418** | 部分 | **2** | 小众硬核开发者，流量低 |
| **Gitea.com**（公共 Gitea 实例） | Git 托管 | ⚠️ 邮箱 + 密码 + **hCaptcha（实测页面有）** | ✅ Gitea REST（同 Forgejo） | **是**（注册卡 hCaptcha） | `/api/v1/version` **200**；`/repos/search` **429**；`/user/sign_up` **200** | **是** | **2** | 中低，与 Codeberg 重叠 |
| **EchoJS**（echojs.com） | 开发者新闻聚合 | ⚠️ 疑似需账号 | ❌ 未发现 API；`/submit` 已失效 | 未知 | RSS **200**；首页 **200**；`/submit` **404**（146 B）；`/submit/` **404**（18 B）；robots.txt **404** | 未知 | **2** | 昔日开发者聚合，现已衰退 |
| **Indie Hackers**（indiehackers.com） | 独立开发者社区 | ⚠️ 账号 | ❌ 未发现公开 API | 未知 | 首页 **200**；`/submit` **410**（29578 B，标题仍为 "The contribute page"） | 未知 | **2** | 中，英文 indie 圈 |
| **Peerlist**（peerlist.io） | 开发者职业/产品社区 | ⚠️ 账号（可能 OAuth） | ❌ 未发现公开发布 API | 未知 | 首页 **200**；`/launch` **404**；`/launchpad` **200**（44476 B）；robots.txt **200** `Allow: /` | 未知 | **3** | 中，印度/全球 indie 开发者 |
| **Product Hunt**（api.producthunt.com） | 产品发布榜 | ⚠️ OAuth Token | ✅ GraphQL（需 OAuth） | **是**（需 token） | 首页 **403**；API GET **404**；API POST **401** `invalid_oauth_token` | **是** | **1** | 高，但进不去 |
| **SaaSHub**（saashub.com） | SaaS 目录 | ⚠️ 账号 | ❌ 未发现 API | **是**（Cloudflare） | 首页 **403**（5586 B，"Just a moment..."） | **是** | **1** | 中高，但被 CF 挡 |
| **Lobsters**（lobste.rs） | 技术社区（邀请制） | ⚠️ 邀请制 | ❌ 无公开发布 API | **是** | 首页 / RSS / newest / tag RSS 均 **000**（4 次超时） | **是** | **1** | 中，本环境不可达 |
| **Mastodon public API**（mastodon.social / fosstodon.org） | 联邦社交只读检索 | ⚠️ 实例审核（PLAT-33 已判红灯） | ✅ API 但注册审核 | **是** | 两实例 `/api/v2/search` 均 **000**（超时） | **是** | **1** | 联邦分散，本环境不可达 |
| **uneed.cc** | ⚠️ 已非 indie 目录 | — | — | — | **200**（5356 B，实为「问真岛」八字风水站） | — | **0** | **无效线索** |
| **uneed.me** | 疑似 Uneed 备用域 | — | — | — | **000**（超时） | — | **0** | 不可达 |
| **KernelPanic**（kernelpanic.io） | dev 社区 | 未实测 | 未实测 | 未知 | **000**（超时） | 未知 | **1** | 不可达 |
| **Cloudflare AI Search 文档**（developers.cloudflare.com/ai-search） | 协议文档 | 无需注册 | — | 否 | **200**（137656 B） | 否 | — | 佐证 Microlaunch agent 协议 |
| **microlaunch.net/robots.txt** | 协议文件 | — | — | — | **403**（Cloudflare Forbidden） | — | — | 说明站点对常规爬取不友好 |

### 2.1 按"真人墙"重新分类

| 分类 | 平台 | 含义 |
|---|---|---|
| **零真人 + 可读**（可立刻用） | HN Algolia API、Microlaunch Agent Search | 无需账号，HTTP 200，可直接进自动化情报/发现流程 |
| **零真人但需一次性人工**（邮件路径） | SourceHut | "skip registration entirely" 的邮件贡献通道存在，但 API 被 Anubis 418 |
| **真人墙明确** | Gitea.com (hCaptcha)、Product Hunt (OAuth)、SaaSHub (CF)、Lobsters (邀请制)、Mastodon (实例审核) | 自动化注册不可行，与 PLAT-33 红灯判断一致 |
| **入口失效/不可达** | EchoJS、Indie Hackers、Peerlist(/launch)、uneed.cc、uneed.me、KernelPanic | 要么端点 404/410，要么本环境超时 |

---

## 3. 实测证据（逐条真实记录）

### 3.1 HN Algolia API — 200 ✅

```bash
curl -sS -L --max-time 15 -A "Mozilla/5.0 ... GitWrappedResearch/1.0" \
  "https://hn.algolia.com/api/v1/search?query=github%20wrapped&tags=story&hitsPerPage=3"
# => HTTP=200, bytes=8147
```

真实响应片段：

```json
{"hits":[{"_tags":["story","author_peab","story_29733922","show_hn"],
"author":"peab","num_comments":7,"objectID":"29733922",
"points":8,"title":"Show HN: GitHub Wrapped",
"url":"https://maximepeabody.dev/git-wrapped",
"created_at":"2021-12-30T05:24:10Z"} ... ]}
```

另一次更宽查询 `query=github%20wrapped&tags=story` 同样 **200 / 26314 B**（该次 body 被后续测试覆盖，仅状态码可信）。
**结论**：只读 API 完全开放，无 token、无 captcha。可查到同类历史帖的标题、分数、评论数、发布时间。

### 3.2 Microlaunch Agent Search — 200 ✅（本轮最重要发现）

首页 HTML 中的真实 meta 声明：

```html
<meta name="agent:instructions" content="Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.">
<meta name="agent:endpoint" content="https://microlaunch.net/.well-known/search?q={query}">
<meta name="agent:method" content="GET">
<meta name="agent:documentation" content="https://developers.cloudflare.com/ai-search/how-to/search-for-agents/">
```

探测：

```bash
curl -sS -L --max-time 16 -A "Mozilla/5.0 (compatible; GitWrappedResearch/1.0)" \
  "https://microlaunch.net/.well-known/search?q=github%20wrapped"
# => HTTP=200, bytes=23460
```

真实响应片段（Markdown）：

```markdown
# Search results for: "github wrapped"

## https://microlaunch.net/tag/wrapped (score: 1.000)
description: Discover 4+ hand-picked Wrapped tools and products, including 0 premium solutions...
title: Top 4+ Wrapped Tools & Products (2026) | Microlaunch | Emerging Category
```

对照探测：`GET https://microlaunch.net/tag/wrapped` => **403 / 59 B**（Cloudflare Forbidden）；`GET /robots.txt` => **403**；`GET https://developers.cloudflare.com/ai-search/how-to/search-for-agents/` => **200 / 137656 B**。
**结论**：站点对普通爬取封锁，却对 Agent 开放结构化搜索。**"Wrapped" 已是一个独立品类且仅 4 个产品**，GitWrapped 天然属于该品类。提交入口未实测（不注册），需创始人人工确认。

### 3.3 SourceHut — 混合结果（200 / 404 / 403 / 405 / 418）✅

```bash
curl "https://sourcehut.org/"                    # 200, 14850 B
curl "https://man.sr.ht/"                        # 200, 7614 B（列出各服务 graphql.md 文档）
curl "https://sourcehut.org/api/"                # 404, 20 B  "404 Page not found"
curl "https://git.sr.ht/api/v1/repos"            # 404, 41 B
curl "https://meta.sr.ht/register"               # 200, 4747 B
curl -X POST -H 'Content-Type: application/json' \
     -d '{"query":"{__typename}"}' https://git.sr.ht/api/graphql   # 405
curl -X POST ... https://git.sr.ht/graphql                          # 403 Forbidden
curl -L https://git.sr.ht/graphql                                   # 418 "<title>Checking you are not a bot</title>"（Anubis）
```

注册页正文真实片段（**关键新发现**）：

> "Contributors can also skip registration entirely. You may submit or comment on tickets, participate in discussions, and send patches to projects on sourcehut, without signing up for an account."

**结论**：SourceHut 存在"零账号、纯邮件参与"的独特路径；但 GraphQL 端点被 Anubis PoW 挡（418），与 PLAT-33 中 Codeberg 的 Anubis 情况同类。营销价值低，身份价值高。

### 3.4 Gitea.com — 200 / 429 / 200（含 hCaptcha 实证）✅

```bash
curl "https://gitea.com/api/v1/version"     # 200, 40 B
# body: {"version":"29.0.0+dev-160-g55186ca39b"}

curl "https://gitea.com/api/v1/repos/search?q=gitwrapped&limit=3"
# 429, 107 B
# body: {"message":"Anonymous repository search is busy, please retry later or authenticate with an access token."}

curl "https://gitea.com/user/sign_up"       # 200, 15051 B
```

注册页真实片段：

```html
<div id="captcha" data-captcha-type="h-captcha" class="h-captcha-style"
     data-sitekey="9069a8cf-ee57-4616-b248-e494935458eb"></div>
<script defer src="https://hcaptcha.com/1/api.js"></script>
```

**结论**：Gitea REST API 匿名可读版本、但匿名搜索限流 429；注册页强制 hCaptcha。**不是"邮箱即注册"通道**，与 Codeberg 不同，不能 automated。

### 3.5 EchoJS — 200 / 404 ✅

```bash
curl "https://www.echojs.com/rss"          # 200, 11595 B, RSS 2.0（真实条目：State of JavaScript Survey 2026 等）
curl "https://www.echojs.com/"             # 200，首页含 href="/submit"
curl "https://www.echojs.com/submit"       # 404, 146 B, <h1>Not Found</h1>
curl "https://www.echojs.com/submit/"      # 404, 18 B
curl "https://www.echojs.com/robots.txt"   # 404
```

**结论**：RSS 可读，但首页仍链接的 `/submit` 实际 404——投稿入口失效或未开放。无发布 API 证据。

### 3.6 Indie Hackers — 200 / 410 ✅

```bash
curl "https://www.indiehackers.com/"      # 200, 160372 B
curl "https://www.indiehackers.com/submit" # 410, 29578 B
# <title>The contribute page — Indie Hackers</title>
```

**结论**：`/submit` 返回 410 Gone，投稿页已下线/迁移。未发现公开发布 API。

### 3.7 Peerlist — 200 / 404 / 200 ✅

```bash
curl "https://peerlist.io/"            # 200, 132628 B
curl "https://peerlist.io/launch"      # 404, 22922 B
curl "https://peerlist.io/launchpad"   # 200, 44476 B
# <title>Peerlist Launchpad</title> —— 每周榜单（og:url: /launchpad/2026/week/48）
curl "https://peerlist.io/robots.txt"  # 200 "User-Agent: * Allow: /"
```

**结论**：真正入口是 `/launchpad` 而非 `/launch`。robots 允许抓取，但未发现公开提交 API。

### 3.8 Product Hunt — 403 / 404 / 401 ✅

```bash
curl "https://www.producthunt.com/"                            # 403, 5590 B
curl "https://api.producthunt.com/v2/api/graphql"              # 404（GET 不被允许）
curl -X POST -H 'Content-Type: application/json' \
     -d '{"query":"{me{id}}"}' https://api.producthunt.com/v2/api/graphql
# 401
# {"data":null,"errors":[{"error":"invalid_oauth_token","error_description":"Please supply a valid access token..."}]}
```

**结论**：读接口也要 OAuth token；无 email-only 自动化路径。

### 3.9 SaaSHub — 403 ✅

```bash
curl "https://www.saashub.com/"   # 403, 5586 B
# <title>Just a moment...</title> —— Cloudflare challenge
```

**结论**：目录站但被 CF 挡；不绕过。

### 3.10 Lobsters — 000（4 次超时）✅

```bash
curl --max-time 15 "https://lobste.rs/"                    # 000 (28) Operation timed out
curl --max-time 12 "https://lobste.rs/rss"                 # 000 (28) 同上
curl --max-time 12 "https://lobste.rs/newest"              # 000 (28) 同上
curl --max-time 14 "https://lobste.rs/t/programming.rss"   # 000 (28) 同上
```

**结论**：本环境到 lobste.rs 全部超时（4/4），**无法给出状态码**。且平台本身邀请制注册 + 无公开发布 API，维持红灯。

### 3.11 Mastodon public API — 000（两实例超时）✅

```bash
curl "https://mastodon.social/api/v2/search?q=github%20wrapped&type=statuses&limit=5"  # 000 (28)
curl "https://fosstodon.org/api/v2/search?q=github%20wrapped&type=statuses&limit=5"    # 000 (28)
```

**结论**：本环境两实例均超时。即便可达，PLAT-33 已确认注册需实例人工审核，只读检索价值不足以改变红灯判断。

### 3.12 uneed.cc / uneed.me / KernelPanic — 200 / 000 / 000 ✅

```bash
curl "https://uneed.cc/"      # 200, 5356 B
# <title>问真岛</title> / "最懂你的八字风水智能体" / meta robots: noindex, follow
curl "https://uneed.me/"      # 000 (28) 超时
curl "https://kernelpanic.io/"# 000 (28) 超时
```

**结论**：`uneed.cc` 域名已易主为中文算命站，**不是 indie 产品目录**，网上流传的 Uneed 提交入口应视为失效线索。

---

## 4. 对 GitWrapped 的具体打法

### 4.1 立刻可用（零真人、纯 API / 只读）

| 动作 | 平台 | 具体操作 | 预期产出 | 风险 |
|---|---|---|---|---|
| 建"同类帖情报表" | HN Algolia | 定期 GET `/api/v1/search?query=wrapped OR "github wrapped"&tags=story`，按 points/comments 排序，提取高分发标题与发布时间 | 每周 5~10 条标题/时机洞察，反哺 dev.to/Hashnode 标题（**不投稿 HN**） | 零，只读公开 API |
| 锁定精准品类 | Microlaunch | GET `/.well-known/search?q=github+wrapped`，监控 `/tag/wrapped` 品类产品数（实测 4 个） | 发现同类工具定位与空白；作为 SEO 长尾词来源 | 零，只读 Agent API |
| 品类关键词回灌 | 自有站 | 把 "wrapped tools / github wrapped card" 写入 `seo/` 落地页与文章标签 | 承接 Agent 搜索流量 | 零 |

> 这两条是**PLAT-33 没有的增量**：前者把红灯 HN 变成"可读的情报源"，后者接入"为 Agent 设计的新一代站点协议"。

### 4.2 需真人 / 需人工确认（不自动化）

| 平台 | 需要什么 | 是否值得 | 说明 |
|---|---|---|---|
| Microlaunch 提交产品 | 人工找到提交入口（本报告未实测，避免注册） | **值得试**，品类仅 4 产品，竞争小 | 创始人手工提交一次即可，不写自动化脚本 |
| Peerlist Launchpad | 账号（可能 OAuth）+ 每周榜单投稿 | 可试，人工一次 | `/launchpad` 200，robots `Allow: /`；无公开 API |
| SourceHut 邮件贡献 | 邮件客户端，无需账号 | 低优先级 | 适合发 patch 给相关上游项目，不是营销渠道 |
| Gitea.com | hCaptcha（真人） | 不建议 | 与 Codeberg 重叠，且注册卡 captcha |
| EchoJS / Indie Hackers | 账号 + 入口已 404/410 | 放弃 | 入口失效 |
| Product Hunt / SaaSHub / Lobsters / Mastodon | OAuth / 过 CF / 邀请 / 审核 | 放弃 | 维持 PLAT-33 红灯判断 |

### 4.3 预期流量（⚠️推断，非实测）

| 来源 | 直接流量 | 真实价值 | 依据 |
|---|---|---|---|
| HN Algolia 情报层 | **0 直接点击** | 高（间接）：提升 dev.to/Hashnode 标题命中率 | 只读 API 不产生外链 |
| Microlaunch 品类 | 低~中（长尾） | 中高：Wrapped 品类只有 4 个产品 | Agent 搜索返回 Markdown，无点击追踪数据可实测 |
| Peerlist Launchpad | 低 | 中：早期用户反馈 | 每周榜单，需人工上榜 |
| 其余 | 0 | 0 | 不可达 / 真人墙 / 入口失效 |

> 诚实结论：本轮**没有发现能替代 dev.to/GitHub/Hashnode 的自动发布通道**。新平台的价值是"情报 + 品类占位"，不是"大规模曝光"。

---

## 5. 与 PLAT-33 的差异：本轮新发现了什么

| # | 新发现 | PLAT-33 的状态 | 本报告增量 |
|---|---|---|---|
| 1 | **HN Algolia 只读 API 可用**（200，含历史 Show HN: GitHub Wrapped 8 分/7 评论） | HN 整体判红灯"不碰"，未提只读 API | 把红灯 HN 拆成"不可投稿 / 可读情报"两层，提供标题与时机数据 |
| 2 | **Microlaunch 暴露 Agent 搜索协议**（`.well-known/search` → Markdown，200） | 完全未覆盖 | 发现新一代"为 Agent 而写"的站点物种；且已有 Wrapped 品类（4 产品） |
| 3 | **SourceHut 可完全跳过注册、纯邮件参与贡献** | 只讲 Codeberg + Anubis PoW，未提 SourceHut | 新增一条"零账号身份通道"，但 GraphQL 被 Anubis 418 挡（如实记录） |
| 4 | **Gitea.com 注册页强制 hCaptcha，匿名搜索 429** | 把 Codeberg 当"邮箱即可"的绿(4) | 修正：Gitea 公共实例并非都免真人；Gitea.com 应判真人墙 |
| 5 | **EchoJS `/submit` 404、Indie Hackers `/submit` 410、Peerlist 入口是 `/launchpad`** | 三者均未覆盖 | 给出失效/正确入口的真实状态码，避免创始人踩坑 |
| 6 | **uneed.cc 已变成中文算命站「问真岛」** | 未覆盖 | 修正网上流传的 Uneed 目录线索为失效 |
| 7 | **Product Hunt POST 401 `invalid_oauth_token`、SaaSHub 403 CF challenge** | 未覆盖 | 补两个"看似可提交实则卡身份"的实证 |
| 8 | **Lobsters 4 次超时、Mastodon 两实例超时** | Mastodon 判红灯（审核），Lobsters 未覆盖 | 新增 Lobsters 红灯证据，并如实标注"本环境不可达" |

---

## 6. 合规红线

### 6.1 本报告已经做到

- 所有探测均为**只读**：未注册、未发内容、未提交表单。
- 两次 POST 均为**只读查询**（`__typename` / `me`），未触发任何发布 mutation。
- 遇到 403 / 429 / 418 / hCaptcha / Anubis，**一律停止，不换 IP、不换 UA、不伪造验证结果**。
- 000 超时如实记为"本环境不可达"，**不编造成 200 或 404，也不推断平台宕机**。
- 注册门槛列凡未亲自验证者标 ⚠️，不把推断包装成事实。

### 6.2 明确不做

| 行为 | 理由 |
|---|---|
| 注册任何新账号（含"测试号"） | 任务禁止；且批量注册 = 伪造身份池 |
| 向 EchoJS / HN / Reddit / Lobsters 等自动投稿 | 无 API、需真人、社区反 AI 垃圾 |
| 绕过 hCaptcha / Anubis / Cloudflare challenge | 违 ToS，且有法律风险 |
| 用 Algolia API 抓到同类帖后批量复制标题/内容 | 抄袭 + 低质内容，损害项目声誉；只做选题参考 |
| 把 Microlaunch Agent endpoint 当"后门"批量灌入产品 | 该协议是给 Agent **读**的，不是写的；提交必须走官方人工路径 |
| 因 429 就换 IP 重试 | 绕过限流即违规 |

### 6.3 灰区提示

- Microlaunch 对普通页面 403、对 Agent endpoint 200：这是站点**主动选择**的协议差异，本报告只使用其公开声明的读接口；不试图用该接口写入或提权。
- SourceHut "skip registration entirely" 是官方允许的无账号参与方式，用于发 patch 合规；但不得用它批量群发营销邮件。

---

## 7. 交付结论（汇报口径）

> 本轮实测 16 个新入口、13 个拿到真实状态码、3 个超时；**新发现两类零真人增量层**：HN Algolia 只读情报 API（200，可查历史 Show HN 同类帖）与 Microlaunch Agent 搜索协议（200，已有 Wrapped 品类仅 4 产品）。同时实证 Gitea.com hCaptcha、Product Hunt 401、SaaSHub 403、EchoJS /submit 404、Indie Hackers /submit 410 等真人墙与失效入口，并纠正 uneed.cc 已变为算命站。**没有发现可替代 dev.to / GitHub / Hashnode 的新自动发布通道**；新平台只做"情报 + 品类占位"，红灯平台继续不碰。

---

### 附：本轮 curl 状态汇总（按平台）

| 平台 | 状态集合 |
|---|---|
| HN Algolia | 200, 200 |
| Microlaunch | 200（agent API）/ 403（tag 页、robots） |
| SourceHut | 200, 200, 200, 404, 404, 403, 405, 418 |
| Gitea.com | 200, 429, 200 |
| EchoJS | 200, 200, 404, 404, 404 |
| Indie Hackers | 200, 410 |
| Peerlist | 200, 404, 200, 200 |
| Product Hunt | 403, 404, 401 |
| SaaSHub | 403 |
| Lobsters | 000 ×4 |
| Mastodon（2 实例） | 000 ×2 |
| uneed.cc / uneed.me | 200 / 000 |
| KernelPanic | 000 |
| Cloudflare AI Search 文档 | 200 |
