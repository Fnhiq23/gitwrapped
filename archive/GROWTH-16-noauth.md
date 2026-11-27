# GitWrapped · GROWTH-16：免登录流量实验清单

> 编号：GW-2026-016 ｜ 日期：2026-11-28 ｜ 主题：**无需平台社交账号登录、AI 或创始人可立即执行**的流量渠道
>
> 背景约束：创始人没本钱、只有技术；当前 AI 只能操作 GitHub MCP（只读）和这个静态站，**无法登录 Reddit / Product Hunt / X 发帖，无法发邮件**。因此本清单刻意排除一切"必须先登录社交平台才能发帖"的动作，只保留三类：① 邮箱注册即可提交的目录站（创始人用 `80306495@qq.com` 收验证邮件即可）；② GitHub 生态内改 README / Profile（AI 通过 GitHub MCP 可读，创始人手动 push）；③ 一次写好、长期被动收流量的 SEO 与可嵌入组件。
>
> 产品落地页（全文简称 **SITE**）：`https://aa199405c86db004c.app.workbuddy.host/?sharecode=CPC7U5NIYZ`
> 域名：`aa199405c86db004c.app.workbuddy.host` ｜ GitHub：`https://github.com/Fnhiq23`（PayPal 同名 `fnhiq23`）

---

## 一、公开目录提交清单（10 个）

> **口径说明**：
> - "需验证邮箱"= 注册时必须到邮箱点确认链接；QQ 邮箱可正常收信，**可用 `80306495@qq.com` 注册**。
> - "AI 可代填"= 提交表单本身 AI 能填，但"点邮箱验证链接"这一步必须创始人本人做（1 分钟/站）。
> - 流量质量按"开发者浓度 × 购买意图 × 外链 SEO 权重"综合判断。所有目录站都给 **dofollow 反链**，对长尾 SEO 有复利。
> - 提交前统一准备：① 一句话介绍（英文，用 GROWTH.md 第七节那句）；② 一张 1080×1350 卡片 PNG（`preview.png`）；③ SITE 完整 URL；④ 一张 logo/favicon（`favicon.svg`）。

### 总览表

| # | 目录站 | 网址 | 提交入口 | 需验证邮箱 | 可用 80306495@qq.com | 流量质量 |
|---|---|---|---|---|---|---|
| 1 | SaaSHub | https://www.saashub.com | https://www.saashub.com/submit | 否（提交列表页免登录）；自身 listing 需账号 | ✅ | 高（SaaS 精准+110 站分发） |
| 2 | AlternativeTo | https://alternativeto.net | https://alternativeto.net/add/ （或首页 "Add software"） | 是（也支持 Google/GitHub 登录） | ✅ | 高（搜替代品的强意图） |
| 3 | There's An AI For That | https://theresanaiforthat.com | https://theresanaiforthat.com/launch/ | 是 | ✅ | 中（AI 流量大但偏泛） |
| 4 | Toolify | https://www.toolify.ai | https://www.toolify.ai/submit | 是 | ✅ | 中（量大、dofollow 反链强） |
| 5 | BetaList | https://betalist.com | https://betalist.com/submit | 是（填邮箱即自动建号） | ✅ | 中高（早期采用者） |
| 6 | Uneed | https://www.uneed.best | https://www.uneed.best/submit | 是（"No account needed to start"，保存时才注册） | ✅ | 中高（设计感强、审核快） |
| 7 | DevHunt | https://devhunt.org | https://devhunt.org/ → 右上角 "Launch" | 是（GitHub/Google/X 或邮箱） | ✅ | **极高**（开发者工具垂直） |
| 8 | MicroLaunch | https://microlaunch.net | https://microlaunch.net/ → "Sign up" → Submit | 是 | ✅ | 中高（独立开发者社区） |
| 9 | Launching Next | https://www.launchingnext.com | https://www.launchingnext.com/submit/ | 是 | ✅ | 中（收录量大、审核宽松） |
| 10 | Peerlist | https://peerlist.io | https://peerlist.io/ → "Add a product" | 是（GitHub/Google 或邮箱） | ✅ | 中高（开发者职业社区） |

### 逐个提交要点

**1. SaaSHub — https://www.saashub.com**
- 关键发现：`https://www.saashub.com/submit` 不是单一提交页，而是**免费营销工具**，列出 110 个可提交目录/社区的清单（`https://www.saashub.com/submit/list`），持续更新。这是本清单里**性价比最高的一个入口**——进去一次，拿到 110 个站的链接。
- 自身 listing：在首页搜 "Submit your product" / `https://www.saashub.com/add-product`（若 404 就从首页底部入口进）。
- 提交要点：分类选 "Developer Tools"；描述强调 `No login, no backend, drawn in-browser, $0 to run`；附 SITE 和一张卡片图。
- 免登录程度：看 `/submit` 列表完全免登录；实际往各站提交时用 QQ 邮箱注册。

**2. AlternativeTo — https://alternativeto.net**
- 提交入口实测 `/submit/` 为 404，正确是 `https://alternativeto.net/add/` 或首页右上 "Add software"。
- 需验证邮箱（或 Google/GitHub 一键登录，但那算社交登录，**本清单只用邮箱路径**）。
- 提交要点：定位成 "Spotify Wrapped alternative for developers" 或 "GitHub profile stats" 的替代品，蹭已有大词的搜索流量；必须填一个对比项（如 `GitHub Wrapped`），否则审核慢。

**3. There's An AI For That — https://theresanaiforthat.com**
- 提交入口 `https://theresanaiforthat.com/launch/`（页面标题 "Launch Your AI Tool"）。有免费审核通道 + $49 加速档（**不要付费**，走免费）。
- 提交要点：虽是 AI 目录，但用 "AI-powered GitHub activity visualization" 的话术归类到 AI 工具；文案里保留 `wrapped` / `card` / `developer` 关键词。

**4. Toolify — https://www.toolify.ai**
- 提交入口 `https://www.toolify.ai/submit`，主推 $99 档（48 小时上架 + dofollow 反链）。**白嫖打法**：用免费提交/客服邮箱申请免费 listing，或在 "Just Launched" 区走自然收录。
- 提交要点：拒绝付费档；若必须付费则跳过，把时间投给 DevHunt 和 SaaSHub。它的价值主要是 dofollow 反链。

**5. BetaList — https://betalist.com**
- 提交入口 `https://betalist.com/submit`：只需贴网址 + 邮箱，"We create your account on the spot"——**邮箱即账号**，最省事。
- 提交要点：填 `80306495@qq.com` → 去 QQ 邮箱点验证码 → 完成。描述用英文、突出 "free / no signup / no backend"；BetaList 喜欢早期项目，坦诚说 "just launched, solo dev"。免费版审核 1–2 周，付费加速不必。

**6. Uneed — https://www.uneed.best**
- 提交入口 `https://www.uneed.best/submit`：明确写 "No account needed to start: we'll read your page first, then ask you to sign up to save it."——**先贴网址免登录预览，最后才注册**，体验最顺。
- 提交要点：确保 SITE 页面 `<meta>` 完整（title / description / og:image），因为机器人会先抓页面自动生成内容。预览满意后再用 QQ 邮箱注册保存。

**7. DevHunt — https://devhunt.org（本清单第一优先）**
- 开发者工具垂直榜，首页显示 76 万+ UV、domain rating 70、每周 60+ 新品。提交入口：首页右上 "Launch"（需登录，用邮箱注册即可，不用社交账号）。
- 提交要点：标题用 `GitWrapped – Your GitHub last 90 days as a shareable card, no backend`；标签选 `Open Source` + `GitHub` + `Developer Tools`；卡片图必须精美（这是投票转化关键）；发布后自己先去评论区补充技术细节（PushEvent 移除 commits 字段的坑），吸引 upvote。

**8. MicroLaunch — https://microlaunch.net**
- 首页 "Sign up" → 建号 → Submit。需邮箱验证。
- 提交要点：月榜形式，竞争小、曝光稳定；文案强调 "zero backend / $0 marginal cost" 这个独立开发者共鸣点；可配合平台内的 "contributors" 功能认识同批 builder。

**9. Launching Next — https://www.launchingnext.com**
- 提交入口 `https://www.launchingnext.com/submit/`，已收录 45,669 个项目，审核宽松、通过率高。
- 提交要点：纯 SEO 外链目的，描述写满 200 字、塞入关键词 `github commit statistics`、`github wrapped`、`developer annual summary`；提交后拿 dofollow 反链即可，不指望直接转化。

**10. Peerlist — https://peerlist.io**
- 需邮箱或 GitHub/Google 登录（**走邮箱路径**）。入口：个人主页 → "Add a product"。
- 提交要点：开发者职业社区，用户质量高；配一张真实卡片截图 + "built in public" 故事；适合作为 GitHub 生态引流后的二次承接点。

### 批量执行建议（半天搞定）
1. 先做 **SaaSHub `/submit/list`**：一次性拿到 110 个站，挑其中 20 个"开发者工具/免费工具"类目批量提交（这就是"提交清单的清单"）。
2. 再做上表 10 个站，全部用 `80306495@qq.com` + 同一个密码，开 QQ 邮箱收 10 封验证信，逐一点击。
3. 每站提交后把 URL、账号、状态记进 GROWTH.md 第八节的表格，便于追踪哪个站真的带来流量。

---

## 二、GitHub 生态 SEO（零成本、流量最精准）

> GitHub 本身就是全球开发者最密集的地方，而且是**高意图**场景：用户正盯着自己的贡献方格看。把 README 变成引流位，等于在用户"想知道自己写了多少"的那一刻递上工具。AI 可通过 GitHub MCP 读取仓库内容来定制文案，最终由创始人 push（写操作需在本地完成）。

### 2.1 已有仓库 README 引流（以 `Fnhiq23/agi-engine-v2` 为例）

在仓库 README 的**底部**（`## License` 之前或之后）加一个固定区块。不要放开头——开头是给项目本身的，底部才是"作者彩蛋"位，不破坏阅读体验。

**英文版文案片段（直接复制）：**

```markdown
---

## 🎁 Side project: a "Spotify Wrapped" for GitHub

Ever wondered how much code you actually shipped in the last 90 days?
GitHub knows, but it won't tell you — it just shows a grid of green squares.

I built **GitWrapped**: type a GitHub username, and your browser draws a
1080×1350 card — commit count, most active repo, active days, longest streak.
No login, no token, no backend, nothing stored. Runs entirely client-side,
so it costs me $0 no matter how many people use it.

👉 **[Generate your GitWrapped card](https://aa199405c86db004c.app.workbuddy.host/?sharecode=CPC7U5NIYZ)**

*(Free cards carry a small watermark with my URL — that's how this spreads.)*
```

**中文版（若仓库面向中文读者，可替换上面整段）：**

```markdown
---

## 🎁 顺手做的：开发者版 "Spotify Wrapped"

想知道自己过去 90 天到底写了多少代码？GitHub 知道，但它只给你一片绿色方格。

我做了 **GitWrapped**：输入用户名，浏览器本地画出一张 1080×1350 卡片——
commit 数、最活跃仓库、活跃天数、最长连续天数。无需登录、无 Token、无后端、
不存任何数据，纯前端运行，一百万个人用也不会多花我一分钱。

👉 **[生成我的 GitHub Wrapped 卡片](https://aa199405c86db004c.app.workbuddy.host/?sharecode=CPC7U5NIYZ)**
```

**引流要点：**
- 每个已有仓库（任务点名的 `Fnhiq23/agi-engine-v2` 及其他公开仓库）都加**同一段**，形成矩阵。这是"一次写、到处贴"的复用动作。
- 文案里**必须保留** `GitHub`、`commit`、`card`、`Wrapped`、`no backend` 这些词——GitHub 仓库页会被 Google 收录，这些是被动 SEO 的锚点。
- 卡片图 `preview.png` 已存在于项目根目录，可用相对路径嵌进 README 作为视觉诱饵：`![GitWrapped card](preview.png)`（GitHub Pages 上需改成绝对 URL）。
- 锚文本用产品名 "GitWrapped" + 动作词 "Generate your card"，别用裸 URL，利于 SEO。

### 2.2 GitHub Profile README 引流写法

在 `https://github.com/Fnhiq23` 的个人主页 README（`Fnhiq23/Fnhiq23` 仓库的 `README.md`）放一个置顶卡片区块。Profile 页是全站权重最高的个人页面之一，且每个访问你仓库的人都可能点进 Profile。

```markdown
### 📊 My GitHub Wrapped — last 90 days

[![My GitWrapped card](https://aa199405c86db004c.app.workbuddy.host/preview.png)](https://aa199405c86db004c.app.workbuddy.host/?sharecode=CPC7U5NIYZ)

Curious about your own 90 days? Generate your card in 5 seconds —
no login, no backend, drawn in your browser 👉
[gitwrapped](https://aa199405c86db004c.app.workbuddy.host/?sharecode=CPC7U5NIYZ)
```

**要点：**
- Profile README **不支持 iframe/JS 执行**，只能用"图片 + 链接"组合，所以一定要把 `preview.png` 做成让人想点的样子（卡片上带水印网址本身就是二次广告）。
- 图片链接指向 SITE，等于把整个 Profile 访客流导到落地页。
- 把 `preview.png` 上传到仓库后用 raw.githubusercontent.com 的绝对 URL 更稳（注意：若预览图在静态站上，用站点绝对 URL）。
- 进阶：`Fnhiq23/Fnhiq23` 仓库的 `README.md` 描述里也塞一句 "I build GitWrapped — a Spotify Wrapped for GitHub devs"，因为仓库简介会显示在 Profile 顶部。

### 2.3 一个额外的 GitHub 杠杆：把卡片生成器本身开源

把当前静态站源码推成一个公开仓库 `Fnhiq23/gitwrapped`（README 用上面的英文片段）。收益：
- 获得一个天然的 GitHub 星标入口和搜索曝光（搜 "github wrapped"、"developer card" 能搜到源码）；
- 每个 star 用户都是一个潜在传播者；
- 仓库 README = 落地页的 SEO 镜像，双重收录。
- 前提：GitHub 建仓当前 MCP 返回 403，需创始人在网页端手动建仓（一次性、2 分钟），之后 AI 可通过 MCP 推送文件内容。

---

## 三、可嵌入增长组件（一行代码分发，零成本杠杆）

> 目标：让任何博客、文档站、个人主页只要贴一行代码，就能出现一个"生成我的 Wrapped 卡片"按钮。**每一次嵌入 = 一个永久入口 + 一条 dofollow/流量来源**。这是把"卡片即渠道"升级为"别人替你摆摊"。

### 方案 A：一行 iframe（最简单，任何站点都能贴）

在静态站新增 `embed.html`（一个只有按钮的极简页，约 20 行），外部站点贴：

```html
<iframe src="https://aa199405c86db004c.app.workbuddy.host/embed.html?ref=partner-site"
        width="360" height="72"
        style="border:0;overflow:hidden"
        title="Generate your GitHub Wrapped card"
        loading="lazy"></iframe>
```

`embed.html` 内容（放在静态站根目录，零后端）：

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Generate your GitWrapped card</title>
  <style>
    body{margin:0;font:14px/1.4 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
    a{display:inline-flex;align-items:center;gap:8px;padding:14px 20px;border-radius:10px;
      background:#111;color:#fff;text-decoration:none;font-weight:600}
    a:hover{background:#333}
    span{color:#8b8b8b;font-size:12px}
  </style>
</head>
<body>
  <a id="btn" href="https://aa199405c86db004c.app.workbuddy.host/?sharecode=CPC7U5NIYZ">
    🎁 Generate my GitHub Wrapped card
  </a>
  <br><span>No login · no backend · drawn in your browser</span>
  <script>
    // 把来源参数透传到落地页，便于渠道归因
    var ref = new URLSearchParams(location.search).get('ref');
    if (ref) document.getElementById('btn').href += '&ref=' + encodeURIComponent(ref);
  </script>
</body>
</html>
```

### 方案 B：一行 script（体验更好，无 iframe 边框）

新增 `embed.js`，外部站点贴：

```html
<script async
  src="https://aa199405c86db004c.app.workbuddy.host/embed.js"
  data-ref="partner-site"></script>
```

`embed.js` 源码（同样放在静态站根目录）：

```js
(function () {
  var s = document.currentScript;
  var ref = s && s.getAttribute('data-ref') ? s.getAttribute('data-ref') : 'embed';
  var btn = document.createElement('a');
  btn.textContent = '🎁 Generate my GitHub Wrapped card';
  btn.href = 'https://aa199405c86db004c.app.workbuddy.host/?sharecode=CPC7U5NIYZ&ref=' + encodeURIComponent(ref);
  btn.target = '_blank';
  btn.rel = 'noopener';
  btn.style.cssText = 'display:inline-block;padding:12px 18px;border-radius:10px;' +
    'background:#111;color:#fff;font:600 14px/1.4 -apple-system,sans-serif;text-decoration:none';
  (s ? s.parentNode : document.body).appendChild(btn);
})();
```

### 分发话术（贴给站长/博主，中文）

> 我做了个零后端的"开发者版 Spotify Wrapped"。如果你博客/文档站读者是开发者，贴一行代码就能放一个"生成我的 GitHub Wrapped 卡片"按钮，读者免费玩、你不用维护、不花钱：
> `<script async src=".../embed.js" data-ref="你的站名"></script>`
> 生成页会自动带上你的 `ref`，谁从你这里来我一目了然。

### 首批 10 个"嵌入位"目标（全部免登录、可直接贴代码）

1. 自己所有仓库 README（GitHub 会渲染 `iframe` 吗？不会——README 用方案 B 的链接替代，或用 `preview.png` + 链接）
2. 个人 Profile README
3. Dev.to / Hashnode 文章底部（发帖仍需账号，但**贴代码到已有文章**可由博主代做）
4. 任何允许自定义 HTML 的 GitHub Pages 站点
5. `awesome-*` 列表末尾（提 PR，免登录，GitHub 账号即可）
6. 技术博客的"关于我"页
7. Notion / Ghost 自定义 embed 块
8. 开源项目的 `CONTRIBUTING.md` 页脚
9. 国内技术站的文章（掘金/思否，需账号，但可由创始人手动发）
10. 任何"开发者工具导航"站（正好和第一节的目录站重合，提交时顺手请求嵌入）

> **归因**：所有 `ref=` 参数都进落地页；用 Cloudflare Web Analytics 的自定义事件区分来源（GROWTH.md 第八节已有方案）。

---

## 四、SEO 长尾关键词清单（20 个）

> 打法：每个词配一个**静态落地页或一篇短文**（纯 HTML，零成本），页面底部都放 SITE 按钮。批量生成 20 个 `*.html` 即可，Google 长尾流量是**被动、复利**的。中文词吃国内搜索，英文词吃 Google。

| # | 长尾关键词 | 落地页/内容建议 | 语言 |
|---|---|---|---|
| 1 | github 贡献统计工具 | 落地页 `github-contribution-stats.html`，标题"GitHub 贡献统计工具 — 免费生成可晒卡片" | 中 |
| 2 | github commit 统计 | 文章"如何精确统计 GitHub commit 数（Search API total_count 踩坑）" | 中 |
| 3 | github 年度总结 生成 | 落地页"开发者年度总结生成器"，蹭 Spotify Wrapped 心智 | 中 |
| 4 | spotify wrapped 开发者版 | 文章"开发者版 Spotify Wrapped 是怎么做的" | 中 |
| 5 | 怎么看待自己写了多少代码 | 痛点文，末尾引工具 | 中 |
| 6 | github 活跃天数 连续提交统计 | 落地页解释"活跃天数/最长连续天数"算法，顺带生成卡片 | 中 |
| 7 | github wrapped 卡片生成 | 核心词落地页 `wrapped.html`，主 CTA | 中英 |
| 8 | 程序员 年终总结 生成器 | 年末/年初季节性词，做定时投放 | 中 |
| 9 | github 最活跃仓库 查询 | 文章"查出你提交最多的仓库" | 中 |
| 10 | 免费 github 数据分析工具 | 落地页强调"无需登录、纯前端" | 中 |
| 11 | github profile 美化 卡片 | 文章"给 GitHub 主页加一张数据卡片" | 中 |
| 12 | github 90 天 commit 统计 | 产品精确描述词，转化意图强 | 中英 |
| 13 | git 提交统计 可视化工具 | 落地页"把提交记录画成图" | 中 |
| 14 | github contribution streak calculator | 英文落地页 `streak-calculator.html` | 英 |
| 15 | github commit counter tool | 英文落地页 `commit-counter.html` | 英 |
| 16 | spotify wrapped for developers | 英文核心词文章 + 落地页 | 英 |
| 17 | github activity summary card | 英文落地页 | 英 |
| 18 | how many commits did i make | 英文问答型文章，Google featured snippet 机会 | 英 |
| 19 | github stats generator no login | 英文落地页，主打"no login / no backend"差异点 | 英 |
| 20 | developer wrapped card generator | 英文落地页 + 可嵌入组件展示页 | 英 |

**执行要点：**
- 20 个页面共用一个 HTML 模板，只换 title / h1 / meta description / 一段 150 字正文 / CTA。**一份模板复制 20 次**，1–2 小时做完。
- 每页 `<meta name="description">` 写进关键词，正文自然出现 2–3 次，**不要堆砌**。
- 英文页优先：Google 搜索量更大、竞争度低于中文的"GitHub 教程"红海。
- 每页都挂第三节的 `embed.js`，形成"落地页 → 组件 → 更多落地页"的内部循环。
- 提交到 Google Search Console（`https://search.google.com/search-console`）——**免登录？需 Google 账号**，创始人用 QQ 邮箱无法注册 Google，此项标注为"若已有 Google 账号再做"，非本清单免登录范围。

---

## 五、优先级排序（执行成本 vs 预期流量）

> 评分逻辑：**先做"成本最低 × 流量最精准"的**，再铺"成本中等 × 面广"的。所有项都满足"零现金支出"。

| 排名 | 动作 | 执行成本 | 预期流量 | 为什么排这里 |
|---|---|---|---|---|
| **1** | 改 3 个 GitHub README + Profile README（第二节） | 极低（30 分钟，AI 可起草文案） | **高且精准**（开发者、高意图、永久在线） | 成本几乎为零，流量质量最高，且是 GitHub 生态内唯一 AI 能直接参与的引流位 |
| **2** | 写 20 个 SEO 长尾落地页（第四节） | 低（模板复制，2 小时） | 中高、被动复利 | 一次投入长期收流量；英文页吃 Google 长尾，和 README 互相收录 |
| **3** | 做 `embed.js` + `embed.html` 并铺到 10 个嵌入位（第三节） | 低中（写组件 1 小时 + 逐个贴） | 中高（每个嵌入位=永久入口） | 真正的分发杠杆，能把别人站点变成你的销售点；与第 2 项内部循环 |
| **4** | 提交 DevHunt + SaaSHub `/submit/list`（第一节 #7/#1） | 中（各 20 分钟，需邮箱验证） | **高**（DevHunt 开发者垂直、SaaSHub 一次给 110 站） | 目录站里性价比最高的两个，且 devhunt 的 dofollow 反链权重高 |
| **5** | 批量提交其余 8 个目录站（第一节） | 中（半天，10 封验证邮件） | 中（量变、SEO 反链） | 单站流量一般，但批量做边际成本低，长尾 SEO 复利 |

**一句话执行顺序**：先 README（今天就能做）→ 再 SEO 页（本周）→ 再嵌入组件（本周）→ 再 DevHunt/SaaSHub（本周）→ 最后批量目录（周末集中收验证邮件）。

**明确不做（本清单边界）**：Reddit / Product Hunt / X / LinkedIn 发帖（需社交账号登录，AI 无法执行）；付费目录档位（Toolify $99、TAAFT $49，违背零成本）；需要 Google 账号的 Search Console（QQ 邮箱无法注册，若创始人已有 Google 账号再补）。

---

## 附：所有动作统一遵守的三条纪律（继承 GROWTH.md）
1. **每个入口都指向同一个 SITE**，不分散转化。
2. **只做可复用动作**：一段 README 文案贴 N 个仓库、一个模板生成 N 个落地页、一个组件嵌 N 个站点。
3. **用 `ref=` 参数 + PayPal 口令做归因**，每周按"单访客收入"决定下周把时间挪到哪里。
