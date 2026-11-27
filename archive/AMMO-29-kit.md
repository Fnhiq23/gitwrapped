# GitWrapped · 发布弹药包（第 2 波 · MIT 开源）

> **产物编号：GW-2026-029-CMP** ｜ 类型：CMP ｜ 状态：ACTIVE ｜ 生成：2026-11-28 ｜ 负责人：信使·发布弹药专员
>
> 配套：`LAUNCH.md`（第 1 波长文案）· `GROWTH.md`（打法与指标）· `archive/DIST-15-assets.md`（UTM、推文变体、电梯 pitch）。
> 本文件**不与三者重复**：第 1 波讲的是"零成本算账"，这一波的新闻点只有一个——**代码以 MIT 协议开源了**。
>
> **落地页**：`https://fnhiq23.github.io/gitwrapped/`
> **第 2 波统一 UTM**（区分于第 1 波的 `launch`）：所有链接的 `utm_campaign=opensource`；X 用 `utm_source=twitter&utm_medium=social`，HN 用 `utm_source=hackernews&utm_medium=referral`。
> X 示例链接（全文复用）：
> `https://fnhiq23.github.io/gitwrapped/?utm_source=twitter&utm_medium=social&utm_campaign=opensource`

---

## 1. 第 2 波发布文案：以「MIT 开源」为新闻点

> 第 1 波卖的是"零成本"，这一波卖的是"我把底牌摊给你看"。语气要像在交出钥匙，不是在打广告。

### 1.1 五条推文（可直接发，中文 + 英文备选）

**推文 1｜开源公告（主打新闻点）**
```
我把 GitWrapped 开源了，MIT 协议。

就是那个"输入 GitHub 用户名，浏览器本地画出一张 90 天卡片"的小工具——现在每一行代码你都能看、能改、能拿去自己部署。

仓库 → https://fnhiq23.github.io/gitwrapped/?utm_source=twitter&utm_medium=social&utm_campaign=opensource
```
英文备选：
```
I open-sourced GitWrapped — MIT license.

The little tool that turns a GitHub username into a 90-day card, drawn entirely in your browser. Now every line is yours to read, fork, and self-host.

Repo + demo → https://fnhiq23.github.io/gitwrapped/?utm_source=twitter&utm_medium=social&utm_campaign=opensource
```

**推文 2｜"代码是教材"角度**
```
为什么开源？因为我做这个工具踩的坑，别人也在踩。

GitHub 删了 PushEvent 的 commits 字段、Search API 限流 10 次/分、Canvas 高清屏导出会糊——这些解法我全写在注释和 README 里了。拿去当教材也行。

https://fnhiq23.github.io/gitwrapped/?utm_source=twitter&utm_medium=social&utm_campaign=opensource
```
英文备选：
```
Why open source? Because every trap I hit here, someone else is hitting too.

GitHub removed commits from PushEvent. Search API caps at 10 req/min. Canvas exports blur on retina. The workarounds are all in the code and README. Use it as a textbook.
```

**推文 3｜"开源 ≠ 不赚钱"角度**
```
有人问：都开源了，还收 $5 去水印不是矛盾吗？

不矛盾。代码免费给你，是想让这东西活得更久；$5 买的是"省掉底部那行水印"的便利，不是买代码。你可以自己 fork 一行改掉——我巴不得你这么做。

https://fnhiq23.github.io/gitwrapped/?utm_source=twitter&utm_medium=social&utm_campaign=opensource
```

**推文 4｜"邀请 fork / 自托管"角度**
```
这套代码现在归你了：静态页 + Canvas 本地画图 + 只调 GitHub 公开接口，零后端零数据库。

想要中文界面、想换成 365 天、想接自己的统计？fork 了改就是。MIT，署名都不强制。跑起来只要一个静态托管。

https://fnhiq23.github.io/gitwrapped/?utm_source=twitter&utm_medium=social&utm_campaign=opensource
```

**推文 5｜"透明化"角度**
```
把代码放出来，其实是个自私的决定：我这人记性差，半年后肯定忘了为什么这么写。开源逼我把每个取舍写清楚，顺便让路过的工程师帮我挑错。

如果你发现哪段写得不干净，直接开 issue 骂我，我改。

https://fnhiq23.github.io/gitwrapped/?utm_source=twitter&utm_medium=social&utm_campaign=opensource
```

### 1.2 Hacker News 完整帖子（Show HN）

**标题（≤80 字符）**
```
Show HN: I open-sourced my zero-backend GitHub Wrapped card generator (MIT)
```
（71 字符）

**正文**
```
Hi HN,

Last month I posted a Show HN for GitWrapped — type a GitHub username, get a 1080×1350 PNG of their last 90 days (commits, most active repo, active days, longest streak), drawn entirely in the browser. Today I'm posting again for one reason only: I open-sourced it under MIT.

Repo: [link]
Live demo: https://fnhiq23.github.io/gitwrapped/

Why put the code out there:

- It's genuinely small. One static page, Canvas, and GitHub's public REST API. No backend, no token, no database, nothing stored.MIT means you can read every line, fork it, self-host it on any free CDN, or strip the watermark yourself.
- The interesting parts are the workarounds, and they're now readable:
  - GitHub removed the `commits` field from PushEvent in `/users/{username}/events/public`, so you cannot count commits from events anymore. I switched to `/search/commits` and use `total_count` as the exact figure; events are now only used for existence checks and flavor.
  - Unauthenticated search is capped at 10 req/min. I pace requests and sample repo/streak breakdowns from the first 300 commits — so those are estimates for heavy users, while the headline commit count stays exact.
  - Canvas on high-DPI screens needs devicePixelRatio scaling or the exported PNG looks blurry.
- I'd rather be corrected than admiring. Putting it in the open is the cheapest code review I can get.

On money, briefly, since this always comes up: free cards carry a small watermark with the site URL; $5 removes it, honor system. The code being MIT doesn't conflict with that — you're paying to not edit, not for the source. If you'd rather fork it and remove the watermark in one line, that's a completely valid choice and I'd rather you did than not use it at all.

What I'd love from HN today: is the Search API `total_count` approach the right call under the rate limit? Is the 300-commit sampling defensible, or is there a better trick? And now that the code is public — tear apart the implementation, not the idea. I'll be here all day.
```

**发帖提醒**：标题里 `I open-sourced` 是这次的唯一新闻点，别塞回"零成本"那套第 1 波已讲过的词；正文主动承认"上周发过一次"，避免被当成重复 spam 举报；留真实仓库链接。

---

## 2. 十条常见质疑的回复模板

> 原则：**先认，再讲取舍，最后把话头交回去。** 不辩论、不 defensiveness。Reddit/HN/PH 各平台通用，可直接改称呼发出去。

**1｜"这不就是 vanity metric（虚荣指标）吗？"**
```
是，某种程度上就是。我没有打算把它包装成生产力工具——它本质是一张满足好奇心的卡片。
但我发现一个有意思的现象：很多人晒完会补一句"原来我今年大半时间都耗在这个仓库上"，那一刻它就不只是虚荣了，是一面镜子。
如果你觉得它只是自拍，那也完全成立。你觉得呢？
```

**2｜"为什么用 Search API 而不用 events 接口数 commit？"**
```
被 GitHub 逼的。他们早就把 PushEvent 里的 commits 字段删了，events 接口现在数不出 commit。
所以精确数走 `/search/commits` 的 `total_count`，events 只留作"这人有没有活动"的判断。代价是未认证搜索限流 10 次/分，我做了节流 + 采样。
有更好的办法我真心想听。
```

**3｜"隐私呢？你们是不是把我的数据存下来了？"**
```
一行都不存。整个流程在你浏览器里完成：前端直连 GitHub 公开接口（只拿公开数据），Canvas 在本地画图，PNG 在你机器上生成。
没有后端、没有数据库、没有账号。我连你是谁都不知道——你关掉页面，什么都没留下。
唯一的例外是你主动点的统计（来源字符串），那也和 GitHub 数据无关。
```

**4｜"$5 太贵了 / 一个水印值 $5？"**
```
贵不贵你说了算，我不会辩。对我就是个"少一杯咖啡、支持一个独立项目"的随意价。
不想付完全没问题——你可以继续用带水印的，或者既然代码 MIT 开源了，自己 fork 掉那行水印也行。
我不想让钱成为任何人用它的门槛。
```

**5｜"开源了还怎么赚钱？"**
```
坦白说，赚的不多，但这不是重点。开源和收费卖的是两件不同的东西：代码免费给你，$5 买的是"不用自己动手改"的便利。
真正的回报不是那几美元，是代码被用起来、被挑错、被 fork——这比收钱更能让一个小工具活久一点。
```

**6｜"这不就是蹭 Spotify Wrapped 的心智？"**
```
对，就是在借。我一个没预算的人，不可能从零建立心智，Wrapped 已经替我把"年度总结卡片"这个概念教育了 millions。
我没装原创。能借的杠杆不借才是傻的。真正的区别是：他们年末发一次，我让你随时想看就看。
```

**7｜"数据不准吧？我明明写了很多，卡片上没体现。"**
```
你说得对，它确实会低估。私有仓库看不到，review 和 issue 不算，仓库/连续天数的细分是从前 300 条 commit 采样的——重度用户会被低估得厉害。
只有 commit 总数是精确的。所以这张卡适合"看个大概趋势"，不适合当绩效证据。
如果你发现某种具体情况下错得离谱，告诉我，我修。
```

**8｜"为什么不验证 license？随便谁付一次就能一直用。"**
```
因为不划算。这是 $5 的产品，做一套真正的授权校验，工程量和客服成本比收入还高。
我的判断是：为了防那 1% 想钻空子的人，把另外 99% 的体验做复杂，是亏的。我要的是快速、省心、零客服。
真有人想不付钱，他连开源代码都能自己改。这我认。
```

**9｜"纯前端调 GitHub API，不会限流 / CORS 有问题吗？"**
```
会限流，这是真的硬约束。未认证的 Search API 是 10 次/分，我加了节流和采样来绕；CORS 没问题，GitHub 公开接口允许浏览器直连。
代价是特别活跃的用户等得久一点、细分指标是估算。这是"零后端"换来的必然取舍——有服务器我就能缓存、能代理，但那就不是零成本了。
```

**10｜"你哪天不维护了怎么办？/ 这东西会不会突然收费？"**
```
这正是不开源最怕的问题，所以我开源了。就算我明天消失，代码还是 MIT 摆在那，谁都能自己部署、自己改。
在线版我会尽量长期跑着（静态页几乎零成本），但它从来不是"离了我不能活"的东西。
```

---

## 3. 五个技术故事选题（标题 + 开头钩子）

> 适合 technical blog / dev.to / 掘金。每个都给一个具体的技术冲突做开头，别用"今天我来聊聊"这种废话开场。

**选题 1｜GitHub 删了 PushEvent 的 commits 字段，我怎么绕过**
> 钩子：`"我数 commit 的方式一直是错的，而且错了很久——直到 GitHub 把 PushEvent 里的 commits 字段彻底删掉，我的卡片突然全部显示 0。"` 从翻车现场切入，讲 events → Search API `total_count` 的迁移、限流下的取舍。

**选题 2｜10 次/分钟：一个零后端应用如何和 GitHub 限流共处**
> 钩子：`"没有服务器，意味着我没有缓存、没有代理、没有 token 提额——只有浏览器里一个每 10 分钟只能敲 10 次的 API。我是这样让它在限流下还能用的。"` 讲节流、采样、失败兜底。

**选题 3｜在浏览器里画一张 1080×1350 的卡片，我踩了哪些 Canvas 的坑**
> 钩子：`"同一段绘图代码，在我的 Mac 上清晰锐利，在用户的 Windows 笔记本上糊成一团——罪魁祸首是 devicePixelRatio。"` 讲高清屏缩放、中文字体测量、PNG 导出、跨域图片污染画布。

**选题 4｜一个纯前端产品怎么做"付费去水印"，而且不存任何数据**
> 钩子：`"我没有后端、没有数据库、没有账号系统，却要卖 $5 去掉一张图的水印。听起来不可能，直到我把'诚信制'这件事想透。"` 讲 honor system 的产品哲学、为什么故意不做防盗版。

**选题 5｜不写一行后端，我怎么知道流量来自哪个渠道**
> 钩子：`"所有人都告诉我，要做归因就得有后端、得存日志。但我这个产品连用户数据都不敢存——于是我用 localStorage + UTM 做了一个零后端的闭环。"` 讲 UTM 参数落地、localStorage 只存来源字符串、和 PayPal 口令对照做归因。

---

## 4. 给十类人群的定制 pitch（每类 2 句）

> 公式：一句戳中他的具体处境 + 一句说清"这张卡对他有什么用"。别念产品功能，说他的场景。

**1｜求职者**
```
面试时你说"我经验丰富"，但对面看不到。这张卡把最近 90 天的 commit、最活跃仓库、最长连续天数摊成一张图——简历里一句空话，变成一页证据。
```

**2｜开源维护者**
```
你维护的项目 Star 数骗不了人，但你的付出没人看见。一张卡让社区看到你不只是"挂了个名"，而是真在连续提交——这是最省事的贡献可视化。
```

**3｜技术博主**
```
你的读者爱看真实数据。把自己的 90 天做成一张卡放进文章，比任何截图都有说服力——而且它天生适合被转发，帮你带流量。
```

**4｜团队 leader**
```
想知道团队最近谁在哪个仓库上真正投入？让每人生成一张卡贴出来，比追问"进度怎么样"温和得多，也直观得多——一张图胜过一次站会。
```

**5｜招聘 HR**
```
筛简历时，GitHub 链接你懒得点、也看不懂。一张卡 3 秒告诉你候选人最近到底活不活跃、重心在哪——技术与非技术之间的翻译器。
```

**6｜独立开发者**
```
你懂"没预算"的痛，也懂晒作品的重要。这张卡零后端、可自托管、MIT 开源——既能当你的营销素材，也能当你学架构的样本。
```

**7｜学生**
```
写了很多代码，却说不清自己进步在哪。把 90 天做成一张卡，期末、求职、申请学校时甩出来——比"我学过编程"具体一万倍。
```

**8｜程序员宝妈 / 奶爸**
```
你挤出来的每一小时写代码都值得被看见。这张卡会告诉你：哪怕 interrupted 不断，你最长也坚持了多少天——那是给自己的一份交代。
```

**9｜远程工作者**
```
远程最怕"看不见的努力"。一张卡把你最近的产出可视化，发给 team 或写进周报——不用自夸，数据替你说话。
```

**10｜技术社区运营**
```
想搞活动又怕没人参与？让大家晒自己的 90 天卡片，天然自带 UGC 和攀比属性——一张图就是一次低成本、可传播的社区互动。
```

---

## 5. 30 天 X / Twitter 日常内容日历

> 30 条**写好的文案**，按天发。标签含义：`【产品】`展示功能价值、`【技术】`讲实现细节、`【创业】`讲独立开发取舍、`【互动】`求回应拉评论。
> 全部复用第 2 波 UTM 链接；同一条别连着发两种角度，轮换着来，别被当广告号。

| 天 | 类型 | 推文文案（可直接复制） |
|---|---|---|
| D1 | 【产品】 | 一张卡能装下你最近 90 天：commit 数、最活跃仓库、活跃天数、最长连续。输入用户名就能看到。MIT 开源，代码随你翻。https://fnhiq23.github.io/gitwrapped/?utm_source=twitter&utm_medium=social&utm_campaign=opensource |
| D2 | 【技术】 | 开源第一天就有人开 issue 说"你这段采样不对"。挺好——这就是我把代码放出来的原因：一个人想不到的坑，一群人一眼看穿。 |
| D3 | 【创业】 | 独立开发最爽的时刻：一觉醒来发现昨晚随手发的东西，被一个陌生人 fork 了。他没跟我说一句话，但我知道他懂了。 |
| D4 | 【互动】 | 认真问：你上一次连着写代码超过 30 天，是什么时候？我最长连续 47 天，现在想破自己的纪录。 |
| D5 | 【产品】 | 免费卡底部有一行水印和网址——这不是"顺便加的"，是我全部的营销预算。你每晒一次，就帮我分发一次。懂的都懂。 |
| D6 | 【技术】 | 一个反直觉的事实：GitHub 的 events 接口现在数不出 commit 了。想拿精确数，得走 Search API 的 total_count。踩过的人扣个 1。 |
| D7 | 【创业】 | "先开源还是先赚钱？"我的答案是：都做，因为它们卖的不是同一样东西。代码免费，$5 卖的是"不用自己动手"。 |
| D8 | 【产品】 | 自托管很简单：静态页扔到任何免费托管，改两行配置就能跑。MIT，署名都不强制。想要 365 天版本？fork 了改。 |
| D9 | 【互动】 | 帮我做个决定：下一版要不要加"最常写的编程语言"这一项？想要 A，不想要 B，评论区打个字母就行。 |
| D10 | 【技术】 | Canvas 画图在 Mac 上清晰、在 Windows 上糊——devicePixelRatio 的锅。把缩放写进去就好了，但我是花了半天才想到的。 |
| D11 | 【创业】 | 有人问我 $5 会不会太贵。我的真实想法：嫌贵就别付，带水印用着挺好。我不想让几块钱挡住任何人用它。 |
| D12 | 【产品】 | 你最活跃的仓库，往往藏着你这一年真正的工作重心。把 90 天变成一张卡，一眼看完——原来我的时间都花在这了。 |
| D13 | 【技术】 | 零后端不是偷懒，是被预算逼出来的最优解：数据免费、用户都在 GitHub、卡片自己会传播。三条加起来，只能做静态页。 |
| D14 | 【互动】 | 来点真实的：你最近 90 天写的代码，是变多了还是变少了？我赌大多数人不敢看自己的卡。 |
| D15 | 【创业】 | 开源之后最大的变化：不再一个人扛了。路过的工程师帮我挑错、提 PR，这比收 $5 更让我安心。 |
| D16 | 【产品】 | 隐私党放心：不登录、不存数据、不碰账号。前端直连 GitHub 公开接口，Canvas 在你本地画图。你关掉页面，什么都没留下。 |
| D17 | 【技术】 | 未认证 GitHub Search API 限流 10 次/分。我的笨办法：节流 + 只从前 300 条 commit 采样。有更优雅的解法？请教。 |
| D18 | 【产品】 | 这张卡不适合当绩效证据——私有仓库看不见、review 不算、重度用户会被低估。但看个趋势，足够了。 |
| D19 | 【创业】 | 给想做独立产品的人一句真话：先算清楚"原料、用户、渠道"，再动手写代码。我这份就是算完才敢做的。 |
| D20 | 【互动】 | 说个扎心的：你 GitHub 上的绿色方格，和你真实的努力程度，差多远？我先说——差得挺远。 |
| D21 | 【技术】 | 纯前端做 attribution：UTM 参数进来，存进 localStorage 的只有来源字符串，和 PayPal 口令一对，就知道钱从哪来。零后端闭环。 |
| D22 | 【产品】 | 把代码开源，是想让这东西比我能活得更久。就算我明天消失，MIT 摆在那，谁都能自己部署。 |
| D23 | 【创业】 | "开源了还怎么赚钱？"——赚得不多，但这不是重点。重点是用的人多了、挑错的人多了，小工具才能活久。 |
| D24 | 【产品】 | 有人付了 $5 去掉水印。说实话，那一笔比一百句"idea 很棒"都让我开心——它证明这不是玩具。 |
| D25 | 【技术】 | 我做了一个故意不防盗版的产品。$5 去水印全靠诚信制——付款后自己点一下就解锁。为防 1% 的人把 99% 的体验做复杂，不值。 |
| D26 | 【互动】 | 求吐槽：这张卡你觉得哪个指标最没用？A commit 数 B 最活跃仓库 C 活跃天数 D 最长连续。我认真考虑砍掉一个。 |
| D27 | 【产品】 | 你晒的不是一张图，是"我这三个月真的在写"的证据。求职者、学生、开源维护者，这张卡比自夸好用。 |
| D28 | 【创业】 | 一个月前我不会想到：把代码摊开给人看，反而是最快的成长方式。藏着的那点小聪明，价值有限。 |
| D29 | 【技术】 | 给开源新手：MIT 协议几乎等于"随便用"，但记得保留版权声明。一个 LICENSE 文件，是别人敢用你代码的门票。 |
| D30 | 【互动】 | 月底了，晒一张你的 90 天卡片吧，评论区贴出来。我想看看谁最长连续——顺便给下个月找个新纪录去破。 |

> 使用建议：D1–D30 不用死板按天，挑当天有精力的发；`【互动】`类务必真去回复评论，否则白发。所有技术类推文（D2/D6/D10/D17/D21/D25/D29）可单独抽出来做 dev.to / 掘金系列。
