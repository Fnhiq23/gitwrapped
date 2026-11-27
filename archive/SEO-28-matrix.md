# GitWrapped · SEO-28 被动流量矩阵报告

> 编号：GW-2026-028-RPT ｜ 日期：2026-11-28 ｜ 主题：批量生成 6 个静态 SEO 落地页
>
> 来源：`archive/GROWTH-16-noauth.md` 第四节「20 个 SEO 长尾关键词清单」的前 6 个优先词。
> 产物目录：`/workspace/gitwrapped/seo/` ｜ 统一入口：`https://fnhiq23.github.io/gitwrapped/`

---

## 一、本次生成的 6 个页面

| # | 文件（相对仓库根） | 语言 | 目标关键词 | 对应清单编号 | 页面定位 |
|---|---|---|---|---|---|
| 1 | `seo/github-commit-counter.html` | 英文 | github commit counter | #15 | 精确计数方法论：Search API `total_count` vs PushEvent 陷阱 |
| 2 | `seo/github-contribution-stats.html` | 英文 | github contribution statistics | #1/#10 | 解释五项贡献指标的口径与局限 |
| 3 | `seo/spotify-wrapped-for-developers.html` | 英文 | spotify wrapped for developers | #16 | 借 Wrapped 心智，讲"产出物即渠道" |
| 4 | `seo/github-90-days.html` | 中文 | github 90天 commit 统计 | #12 | 产品精确描述词，转化意图最强 |
| 5 | `seo/github-wrapped-card.html` | 中英双语 | github wrapped 卡片生成 | #7 | 核心品牌词，双语收录 + hreflang |
| 6 | `seo/streak-calculator.html` | 英文 | github contribution streak calculator | #14 | 算法问答型，抢 featured snippet |

---

## 二、页面统一结构（可被 Google 收录的真实 HTML）

每个页面均包含：

- 独立 `<title>` 与 `<meta name="description">`，关键词自然出现，不堆砌；
- 绝对 `<link rel="canonical">`，指向 `https://fnhiq23.github.io/gitwrapped/seo/<file>`；
- JSON-LD `@graph`：`SoftwareApplication`（免费档 Offer）+ `FAQPage`（3–4 组真实问答）；
- 150–300 字有效正文：讲该关键词背后的真实问题、解法、API 口径与数据局限；
- 主 CTA 指向 `https://fnhiq23.github.io/gitwrapped/`，辅助链接用相对路径 `../index.html` 与 `../gallery.html` 回首页与画廊；
- 内联精简 CSS，复用项目视觉：背景 `#080a12`、渐变 `#7c5cff` → `#00e0b8`、圆角 18px 面板；零外部依赖、零 JS、零构建。

`sitemap.xml` 已新增 6 条 `<url>` 记录（`priority` 0.7，双语核心页 0.8，`changefreq` monthly）。

---

## 三、预期流量逻辑

1. **长尾被动复利**：每个页面锁定一个低竞争、高意图的精确词。一次写入、长期被 Google 收录；不依赖社交发帖，边际成本为零，符合 GROWTH-16 的免登录约束。
2. **FAQPage 结构化数据**：问答直击搜索者原话（"count lower than expected"、"current vs longest streak"、"需要登录吗"），争取 Google featured snippet 与 AI 搜索引擎引用。
3. **英中分工**：4 个英文页吃 Google 全球长尾（搜索量大、中文教程红海竞争小）；1 个中文页吃国内搜索的"90天 commit 统计"精确词；1 个双语页用 `hreflang` 同时覆盖两种语言意图。
4. **意图阶梯**：从"是什么/怎么算"（commit counter、contribution stats、streak calculator）到"我要一个"（wrapped card、90 天统计），正文末尾统一导流到唯一入口，不分散转化。
5. **站内闭环**：每页两个辅助链接回首页与画廊，形成"落地页 → 生成器 → 画廊社会证明 → 再分享"的内部链接循环，提升抓取深度与停留时间。
6. **收录前提**：站点已有 `robots.txt` 与 `sitemap.xml`；若创始人已有 Google 账号，可提交 Search Console 加速发现（此项超出免登录范围，非必需）。

---

## 四、后续可复用动作

- 剩余 14 个关键词可直接复用本批模板（仅换 title / h1 / description / 正文 / CTA 文案）。
- 建议把 FAQ 里的真实问法反哺到首页 FAQ 的 JSON-LD，形成全站一致的实体描述。
- 每次落地页改版只需改一份内联 CSS 模板，再批量同步 6 页。
