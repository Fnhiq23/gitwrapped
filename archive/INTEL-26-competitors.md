# GitWrapped · 竞争情报与变现机会侦察报告

| 项 | 内容 |
|---|---|
| 编号 | **GW-2026-026-RPT** |
| 报告名 | 能真正搞到钱的机会：竞品 / 差评 / 细分市场 / 价格验证 |
| 类型 | RPT（报告 / 调研） |
| 日期 | 2026-11-28 |
| 负责人 | 猎鹰·竞争情报专员（AI-Agent） |
| 方法 | WebSearch + WebFetch 实时检索（2026-11-27 ~ 11-28）；所有数字标注来源；查不到的一律写「未知」或「未验证」 |
| 状态 | ACTIVE |
| 纪律 | **不编造数字。** 凡标「未验证」者不得当作事实对外引用。 |

---

## 0. 执行摘要（先看这段）

1. **赛道已拥挤，但没人收钱。** 检索到 15+ 个同类产品，绝大多数完全免费 + 自愿捐赠。唯一在同类形态上做出清晰付费墙的是 **GitHubCard：Pro Lifetime 一次性 $19（无水印 + 4 倍导出），走 Stripe，7 天退款**。这直接证明「去水印」在这个品类是**已被验证的付费点**，而且我们的 $5 只有它的 1/3.8。
2. **最大的差异化不是功能，是「权限」。** Product Hunt 上 Neat 的 GitHub Wrapped 因申请 `read and write access to commit statuses` + `full access to personal data`，用户公开回复「Like the design also but am I going to use this? -> NO Thanks」。我们「无登录、无 Token、无写权限、纯公开 API」正好打在对手的致命伤上。
3. **第二个致命伤是「只有公开数据 / 只有 12 月 / 只能查自己」。** 独立开发者 Josh Beckman 专门写了 `gh-wrapped` CLI 扩展，理由逐条列明：网页版只看公开贡献、漏掉 gist/建仓/sponsor、只在 12 月出现、只能查自己。这是对手自己承认的产品缺口清单。
4. **时机是今天。** 今天是 **11 月 28 日**，GitShine 已在收集邮箱准备 **12 月 1 日** 推送年度 Wrapped；Spotify Wrapped 的年度搜索心智正在打开。错过这两周，要再等一年。
5. **$5 合理，但风险在收款成本。** PayPal 争议费约 $8/笔 > $5 客单价（项目 README 已记录）。$5 不是定价问题，是**流量与低成本履约**问题。

> **一句话结论（48 小时最该做的一件事）**：把「零登录 / 零 Token / 零写权限」做成一条可传播的主张，今天就在 **r/cscareerquestions + LinkedIn #opentowork** 发一篇带真实卡片的求职场景帖，抢在 12 月 1 日年度 Wrapped 搜索高峰前拿到第一批 $5——因为对手在权限上已经输了，而我们不用改产品就已经赢这一点。

---

## 1. 现有同类产品清单（15 个）

> 说明：「流量估算」一栏，**只有能查到可引用数字才写**；Product Hunt 赞数/评论数是**热度的代理指标，不等于流量绝对数**，已明确标注。SimilarWeb 级真实 UV 本次未取到，全部标「未知 / 未验证」。

### 1.1 直接竞品（Wrapped 故事卡形态）

| # | 名称 | 网址 | 定价模式 | 流量估算（可查到的） | 怎么赚钱 |
|---|---|---|---|---|---|
| 1 | **GitHubCard** ⚠️ 最直接对手 | https://githubcard.com | 免费核心功能；**Pro Lifetime 一次性 $19**，无订阅，Stripe，7 天无理由退款 | 未知。第三方目录 inite.ai 于 2026-10-31 记录「活跃维护、站点 3 天前更新」；无 UV 数据 | **卖断制去水印 + 高级背景/字体 + 4 倍高清导出 + API 额度（50→2000 次/日）** |
| 2 | **GitShine Wrapped 2026** | https://www.gitshine.com/wrapped | 完全免费，无需注册 | 未知。已知在收集邮箱，承诺 **12 月 1 日** 推送 | 免费工具引流到 GitShine 主站（contribution graph 工具），**间接获客 / 邮件名单** |
| 3 | **2024 Year in Code**（git-wrapped，Gabriel Pineda） | https://www.producthunt.com/products/2024-year-in-code | 免费 | **PH 444 赞 / 43 评论 / 日榜 #5**（2024-12-19）；所在话题 Developer Tools 523.9k 关注、GitHub 41.5k 关注。**UV 未知** | 免费，未见变现（未验证） |
| 4 | **GitHub Wrapped 2025**（Amit Wani / mocha_byte） | https://githubwrapped.xyz | 免费 + 自愿捐赠 | **PH 31 票 / 3 评论**（aat.ee 记录，上线 2025-12-31）；**UV 未知** | **捐赠**覆盖服务器与 API 成本（站点自述） |
| 5 | **GitHub Wrapped 2025**（Bollywood 人设版） | hunted.space/product/github-wrapped-2025 | 免费 | **PH 9 赞 / 1 评论 / 日榜 #27**；未进精选。**UV 未知** | 未见变现（未验证） |
| 6 | **GitHub Wrapped**（Neat 团队，2021） | https://github.com/neat-run/wrapped | 免费、开源 | PH 有讨论但本次未取到赞数（未知） | 未见变现；为 Neat 团队品牌引流（推测，未验证） |
| 7 | **github-unwrapped**（Remotion 官方，githubunwrapped.com） | https://github.com/iVGeek/github-unwrapped | 免费、开源（代码 MIT） | 未知。GitHub issue #218 多人报告渲染卡在 100%（2024-12 ~ 2025-02） | 免费；**Remotion 框架本身对 4 人以上公司收 $25/月/席位**（对手是框架方的获客样板） |
| 8 | **githubrapped.vercel.app**（Terminal Edition） | https://githubrapped.vercel.app | 免费 forever、开源 | 搜索快照显示 **「1,311 Devs Flexed」**，但实时页面为 `___ Devs Flexed` 占位符——**该数字未验证，不可引用** | 免费，未见变现 |
| 9 | **Gitwrap**（Sakthi102003，AI 叙事版） | https://github.com/Sakthi102003/Gitwrap | 开源免费自部署 | 未知 | 需自带 GitHub Token + OpenAI Key，**自付 API 成本**，无对外变现 |
| 10 | **github-wrapped**（dineshkharah，确定性人设版） | https://github.com/dineshkharah/github-wrapped | 免费、MIT | 未知 | 未见变现；有 Supabase 可选分析 |
| 11 | **Githubwrapup**（programmerraja，DEV.to 发布） | https://dev.to/programmerraja/spotify-wrapped-but-for-developers-introducing-github-wrapped-2025-21lm | 免费 | 未知 | 未见变现；可选贴 PAT 纳入私有贡献 |

### 1.2 邻近形态（卡片 / 可视化 / 作品集）

| # | 名称 | 网址 | 定价模式 | 流量估算（可查到的） | 怎么赚钱 |
|---|---|---|---|---|---|
| 12 | **CheckMyGit** | https://github.com/ruanyf/weekly/issues/8605（报道） | 免费、开源；3 套模板（GitHub / Bento / 极简简历）；PNG 导出 + 分享链接 | 未知 | 免费，未见变现（未验证）。**明确瞄准「求职时给招聘方一眼看懂技术栈」** |
| 13 | **contri-graph** | https://github.com/FgrReloaded/contri-graph | 免费、MIT；2D/3D、25+ 配色、6 类图表 | 未知 | 未见变现（未验证） |
| 14 | **Gitchart** | https://www.toptool.app/zh/product/gitchart | 免费；SVG 贡献图，嵌 README | 未知 | 未见变现（未验证） |
| 15 | **MakeCharts · GitHub Contribution Chart Maker** | http://www.make-charts.com/zh-Hans/tool/github-contribution-chart-maker | 免费 + **Plus+ 付费解锁一键嵌入** | **自称 10k+ 图表已创建**（站点自报，未验证）；12+ 语言 | **订阅制 Plus+ 卖「嵌入代码」**，不是卖去水印 |
| 16 | **GitPortrait** | https://gitportrait.refined-x.workers.dev | 免费；GitHub OAuth 登录；AI 画像 + 排行榜 | 未知 | 未见变现（未验证） |
| 17 | **wrapped.dev** ☠️ | https://www.wrapped.dev/ | 原为免费仓库年度报告 | **已死**：WebFetch 返回 503 `DEPLOYMENT_PAUSED`（部署被所有者暂停，2026-11-28 实测） | 无。**这是一个空出来的坑位** |

> 另有 saiyam1814/github-wrapped（Next.js，需服务端 Token）、TheThoughtagen/wrapped2025（静态、手改 data.json）、JuanCrasio/github-wrapped（桌面客户端、需 GitHub 登录）等开源 fork，形态雷同、均无变现，不再逐条展开。

---

## 2. 弱点 / 差评 / 用户抱怨 —— 我们的差异化切入点

> 以下均为真实检索到的公开反馈，附出处。**这些就是用户原话，不是推测。**

### 2.1 权限与隐私：最狠的一条（P0）

- Product Hunt「GitHub Wrapped: Your year in code」（Neat 团队）评论区：
  - 用户 @uahnbu：「(entry page) declares *Read-only access to your account* but when you go forward it requests *read and write access to commit statuses* and *full access to personal data*. Like the design also but **am I going to use this? -> NO Thanks**」
  - 用户 @tedspare：「according to the current permission, you can **modify the commit date and author at will**. To mess with the statistics. Sorry but It don't trust this to actually use it.」
  - 用户匿名：「How do you avoid optimizing for vanity graphs instead of meaningful reflection? Also: **if this shows my commit history publicly I will fake my own death.** (Please tell me it won't.)」
  - 来源：https://www.producthunt.com/products/github-wrapped-4
- **我们的切入点**：无 OAuth、无 Token、无写权限、纯公开 REST API、不存数据。**这是可以直接做成对比图打出去的硬差异**，且无需改一行代码。

### 2.2 数据覆盖不全：对手自己承认（P0）

独立开发者 Josh Beckman 在博客中逐条写明「为什么现有 GitHub Wrapped 网站都让我不满意」，并因此做了 `gh-wrapped` CLI：
- 「They only work for public contributions, and a lot of mine are now in private repos.」
- 「They miss gists, repos created, and sponsorship data.」
- 「They're only available during a narrow window in December or only consider the single year.」
- 「You can only check your own stats.」
- 来源：https://www.joshbeckman.org/blog/practicing/ghwrapped-is-your-github-wrapped-year-in-review-on-demand
- **我们的切入点**：我们同为公开数据，无法解决私有仓库；但可以**坦诚标注口径**（README 已做），并把「随时可用 / 可查任何人 / 最近 90 天更贴近当前状态」变成卖点。对手只在 12 月活着，我们全年在线。

### 2.3 统计不准确 / 口径混乱（P1）

- Product Hunt「2024 Year in Code」：用户 @sentry_co：「Small bug: The stars part shows **total for all time**. But should show for the last year I believe?」作者回复承认：「Yess it currently is showing for all time. There's some limitation with Github's public API…」
- 台湾开发者 Wei-Lee 实测 2025 Git Wrapped：「Stars Earned **我真心不知道是什麼**」；并指出自己的每日爬虫 commit 让「最長連續天數有點作弊」；还抱怨「基於 Firefox 的瀏覽器又又又又又被歧視了」。
  来源：https://blog.wei-lee.me/posts/tech/2026/01/2025-git-wrapped
- ChatGate 汇总的常见批评：「occasional inaccuracies when parsing contribution types, the need for a token to include private activity, and small differences in how forks or CI commits are counted versus official GitHub metrics.」
- **我们的切入点**：把「精确 vs 采样」讲清楚（我们已做），反而比藏着掖着更能建立信任。

### 2.4 稳定性与体验翻车（P1）

- `remotion-dev/github-unwrapped` issue #218「cant download the unwraped video」：多人（SyahrulBhudiF、Youngermaster、New-dev0、Shani-Sinojiya、iamwatchdogs）报告渲染**永久卡在 100%**，POST `/api/render` 反复返回 `{"type":"render-running","progress":1}`，其中一人称「more than 500 requests」。需同时开 Private Contribution + Activity Overview 才能下载。**这是服务端渲染架构的固有成本。**
- 某 GitHub Wrapped 项目：「Something went wrong」用户名查询失败（GitCode 技术分析记录，维护者 avgupta456 确认已修复）。
- **我们的切入点**：浏览器本地 Canvas 绘图，**没有 render 队列、没有 100% 卡死**。这是零后端架构的天然优势，值得在文案里直说。

### 2.5 低活跃用户被劝退（P1，直接指向付费意愿）

- PH 用户：I tried your GitHub wrapped…「It reflected only **snippets of my code** because I am not very active :D」
- PH 用户：「I can't share my results on social media (**because, well, my streak isn't exactly brag-worthy**), but I'm still having a blast with it.」
- PH 用户：「I have multiple github accounts with different project… support generate a graph with multiple accounts then I will definitely use it: **for me 1 account will probably look very lame**.」
- **我们的切入点**：90 天窗口 + 5 项指标，对「最近重新发力」的人比年度卡更友好；「不敢晒」是转化的最大心理障碍——**无水印版正好解决「想晒得好看一点」的需求**。

### 2.6 用户想要但我们没做的（P2，机会清单）

PH 评论里反复出现的诉求：
- 「Would be super cool to see **collab stats** too, like who I've pair programmed with the most!」
- 「I feel you should also add the feature to **download the whole video status**」
- 「choose **any year**」（GitShine 已做：每年独立页面 + 过往年份）
- GitHubCard 已把「**仓库卡片 / README 嵌入**」做成 $19 付费点——这是我们已经有 `embed.html` / `embed.js` 但还没变现的资产。

---

## 3. 三个最值得抢占的细分市场

### 🥇 市场一：求职者 / 正在跳槽的开发者（首推）

**为什么愿意付 $5**
- 有真实证据表明 GitHub 正在成为招聘的核心信号，而非简历：
  - daily.dev Recruiter《Developer Recruiting Survey 2025》调研 **4,040 名活跃开发者**：被认为最能代表技能的信号中，**GitHub / 开源贡献 38%**，其次是个人网站/作品集 17%，**LinkedIn 仅 14%**；64.5% 认为 LinkedIn 展示不出你的方向。
  - 另一项 200+ 工程负责人调查（经 LinkedIn 转述，**二手来源，未独立验证**）：影响招聘的因素为 side projects 38%、实习 35%、**公开 GitHub 仓库 34%**，而学历仅 23%、证书 4%。
  - SkillSeek 引用 LinkedIn Talent Solutions 称 **65% 招聘经理在评估技术候选人时会看 GitHub**（**二手来源，未独立验证**）。
  - ⚠️ starfolio.dev 的「500 位招聘经理中 78% 认为 GitHub 分析比算法面试更能预测绩效」与 johal.in 的「GitHub 分数比 LeetCode 强 2.6 倍」两篇看似 AI 生成的营销内容，**数字未独立验证，不得对外引用**。
- **心理账**：求职者正处「花钱买确定性」的状态。一张能塞进简历/Portfolio 的无水印卡片，$5 是**一次午饭钱换一个展示资产**；对比 GitHubCard 同类无水印卖 $19，我们便宜 3.8 倍。且 CheckMyGit 已经把这个场景讲明白了（「求职时给招聘方一个一眼看出技术栈的页面」）——**有人替我们教育过市场了**。

**去哪找到他们**
1. `r/cscareerquestions`、`r/engineeringresumes`、`r/developersIndia` —— 只在相关讨论里以「我做了张卡给自己的求职用」出现，不发硬广。
2. LinkedIn `#opentowork` / `#jobsearch` 标签下的开发者；每天 30 分钟按标签搜「github portfolio」。
3. `daily.dev`、`Indie Hackers` 的「job seeking」帖。
4. 中文渠道：脉脉/即刻/小红书「程序员求职」「GitHub 主页」话题，以及应届生/求职微信群。
5. **具体动作**：给 10 个正在 `#opentowork` 的人免费手做一张卡，附一句「无水印版 $5，直接支持我」——先给价值。

---

### 🥈 市场二：开源维护者 / 想被看见的独立开发者

**为什么愿意付 $5**
- 这类人**本来就在晒数据**：PH 上 444 赞的「2024 Year in Code」评论区里，用户主动晒自己的 wrapped 链接，说明分享意愿极强。
- 他们的痛点是「贡献不被看见」：review、issue、私有仓库都不在我们的统计里，但他们对「被准确记录」有执念（Josh Beckman 就是因为私有贡献不被统计才自己写工具）。
- 维护者把卡片放进 GitHub Profile README 是**长期展示位**——对比 GitHubCard 的 $19 Pro 卖点正是「README 卡片 + 无水印」，说明这个位置值钱。我们已有 `embed.js`，边际成本为零。
- $5 对「有 star 有赞助渠道的维护者」是冲动消费级价格。

**去哪找到他们**
1. GitHub 上近期活跃、`good first issue` 多但未被大 V 覆盖的中小仓库维护者（GROWTH.md 已列为渠道）。
2. `r/opensource`、`X #buildinpublic`、`#100DaysOfCode`。
3. Dev.to / Hashnode 的「How I built it」作者——他们天然爱晒。
4. awesome-list 维护者、GitHub Sponsors 页面上的小项目作者。

---

### 🥉 市场三：团队 Leader / 小型 Agency（客单价上限最高）

**为什么愿意付 $5**
- 单人 Leader 用 $5 去掉水印给周报/OKR 汇报用，**不需要走采购审批**——这是 $5 相对 $19/$66/$166 的最大优势：**低于公司报销门槛，个人可直接刷卡**。
- 价格参照系已经存在：RepoClip 的 Agency 档 **$166/月**、Pro **$66/月**、Starter **$24/月**；GitShine 已上线「unwrap an organization's year」。说明团队场景有明确付费分层。
- 他们真正想要的是**团队/仓库维度的可视化**（PH 用户要「collab stats」「pair programming」、GitShine 做 org wrapped、GitHubCard 做 repo card）。我们目前只有个人卡，但**可以先收 $5、再按需求加团队版**。
- 注意：这一群的 $5 不是终点，是**升级到 $19~$66 的入口**。GitHubCard 证明了 lifetime $19 的接受度。

**去哪找到他们**
1. `r/ExperiencedDevs`、`r/engineeringmanagers`、Lenny's Newsletter 类工程管理者社区。
2. X 上的 eng manager / devrel 账号（1k–20k 粉的中腰部）。
3. 小型 Agency 的「showcase / case study」页面——RepoClip 明确把 agency 列为独立付费档，说明这群人愿为展示物料付费。
4. 国内技术群里的技术总监 / 研发负责人，用中文卡片切入。

---

## 4. 价格验证：$5 是太高、太低还是合理？

### 4.1 真实价格锚点（全部查到出处）

| 产品 | 价格 | 与「去水印」的关系 | 来源可信度 |
|---|---|---|---|
| **GitHubCard Pro Lifetime** | **$19 一次性**，无订阅，Stripe，7 天退款 | **直接因去水印 + 4x 导出付费**；免费版有水印 | 高（官网 pricing 页 + 第三方目录交叉验证，2026-10-31） |
| **RepoClip** | $5 一次性 / 40 credits（**含去水印**）；$24/月 Starter；$66/月 Pro；$166/月 Agency | **$5 买断包里明确含 watermark removal** | 中（aisotools 聚合站，2026-11-10 更新） |
| **RAIW** | 可见水印与元数据免费；**不可见 SynthID $1.49/张**，套餐低至 $1/张 | 按张付费去水印 | 高（Product Hunt 官方 launch 文案） |
| **IOPaint** | Windows 打包版 **$5**；Mac 版 **$9.99** 买断 | 工具买断，非去水印 | 中（中文 AI 工具站） |
| **Remotion** | 4 人以上公司 **$25/月/席位**；自动化 **$0.01/render，$100/月最低** | 框架许可，非 C 端 | 高（官方 license FAQ，2026-10 核对） |
| **cmmnts** | 免费层不限时；付费 **$19/月** | 同类独立开发工具订阅参照 | 中（PH 158 赞 / 24 评论 / 日榜 #5） |
| **绝大多数 GitHub Wrapped 网站** | **完全免费 + 自愿捐赠** | 无付费墙 | 高（本次调研 15+ 产品，仅 GitHubCard 有明确付费墙） |

### 4.2 判断

- **$5 不偏高，反而偏低。** 同形态、同样卖「无水印」的 GitHubCard 收 **$19 一次性**（3.8 倍），且提供 7 天退款仍在做；RepoClip 的 $5 只是一个「40 credits 小包」，不是完整产品。
- **$5 也不该急着涨。** 赛道里 15+ 个免费产品把用户价格锚定在 $0；我们只有一个转化率未知的诚信制流程，先跑通 ≥10 笔再谈涨价（GROWTH.md 的目标也是这个）。
- **真正的问题不是价格，是摩擦和成本：**
  - PayPal 争议费约 **$8/笔**，$5 客单价扛不住一单争议（README 已记录）——**必须及时履约并留痕**。
  - 诚信制「我已付款」按钮无校验，反而把摩擦降到最低，这是**对的取舍**，不要为了防 1% 增加 99% 的步骤。
- **给创始人的建议（数据支撑）**：
  1. **保持 $5 至少 30 天**，先拿数据。付费率目标 ≥2%（下载→付款）。
  2. 同时准备 **$19 的「Pro Lifetime」档**：直接复用 GitHubCard 已被验证的措辞——「一次性、无订阅、自动包含未来更新」，额外给 4 倍高清 + README 嵌入（我们有 `embed.js`）。**这是现成的加价路径，不是新功能开发。**
  3. 不要做月订阅。同类赢家（GitHubCard）恰恰用「no subscription / no renewals / 7-day money-back」作为卖点。
  4. 收款：先 PayPal.Me 跑通；量起来后迁 Creem / Dodo 这类能自动发 license key 的 MoR，降低人工履约和争议风险。

---

## 5. 48 小时结论：只做一件事

> **把「零登录 / 零 Token / 零写权限」做成一句可传播的差异化主张，今天就发到 r/cscareerquestions 的求职场景帖（附一张真实卡片 + $5 去水印说明），抢在 12 月 1 日年度 Wrapped 搜索高峰前拿到第一批付款。**

**为什么是这一件，而不是别的：**

| 判断依据 | 证据 |
|---|---|
| 时机只有一个窗口 | 今天 11/28；GitShine 已在收 12/1 推送邮箱；PH 上同类在 12/19 拿 444 赞、日榜 #5——年度心智一年只开一次 |
| 我们已有现成武器，不用改产品 | 无登录 / 无 Token / 无写权限 / 无后端 / 不存数据，全部已实现；对手在权限上被公开拒绝 |
| 求职者是付费意愿最明确的一群 | daily.dev 4,040 人调研：GitHub 信号 38% > LinkedIn 14%；CheckMyGit 已在替我们教育这个场景 |
| 对手的空位已经出现 | wrapped.dev 已 503 停摆；其他工具只在 12 月出现、或卡在 100% 渲染、或要 Token |
| 钱的路径最短 | $5 低于公司报销门槛、低于同类 $19、PayPal.Me 已验证可用；零人工履约 |

**48 小时执行清单（都指向同一落地页）：**
1. **D1 上午**：做一张「他们要权限 vs 我们只要用户名」的对比图（15 分钟，纯静态）；正文沿用 GROWTH.md 的 r/SideProject 模板但**改成求职角度**。
2. **D1 美东 8–10 点**：发 `r/cscareerquestions`（求职场景），链接放第一条评论；前 2 小时守帖每条必回。
3. **D1/D2**：`r/engineeringresumes` + LinkedIn `#opentowork` 各一条，文案复用 GROWTH.md 第三节中文版。
4. **D2**：手动给 10 个正在找工作的中小博主/开发者生成卡片私信（模板 A/B，GROWTH.md 已有），附「无水印版 $5」。
5. **全程**：按 GROWTH.md 第八节记表，尤其记**付款笔数**——这是唯一不会骗人的指标。

**明确不要做的**：不要在这 48 小时里做付费校验、不要做团队版、不要涨价、不要做视频渲染。这些都会把「零边际成本 + 快速见钱」的约束破坏掉。

---

## 附录 A：数据来源清单

1. Product Hunt「GitHub Wrapped: Your year in code」评论：https://www.producthunt.com/products/github-wrapped-4
2. Product Hunt / hunted.space「2024 Year in Code」：https://hunted.space/product/2024-year-in-code/launches/2024-year-in-code
3. GitHubCard 官方定价页：https://githubcard.com/~pricing ；第三方交叉验证：https://inite.ai/en/atlas/githubcard.com
4. GitShine Wrapped：https://www.gitshine.com/wrapped
5. GitHub Wrapped 2025（aat.ee 目录）：https://www.aat.ee/projects/github-wrapped-2025
6. hunted.space「GitHub Wrapped 2025」：https://hunted.space/product/github-wrapped-2025/launches/github-wrapped-2025-2026
7. Josh Beckman 博客（gh-wrapped 动机）：https://www.joshbeckman.org/blog/practicing/ghwrapped-is-your-github-wrapped-year-in-review-on-demand
8. remotion-dev/github-unwrapped issue #218：https://github.com/remotion-dev/github-unwrapped/issues/218
9. githubrapped.vercel.app 实时页：https://githubrapped.vercel.app/
10. wrapped.dev 实时页（503 DEPLOYMENT_PAUSED）：https://www.wrapped.dev/
11. MakeCharts 贡献图页：http://www.make-charts.com/zh-Hans/tool/github-contribution-chart-maker
12. ChatGate 评述：https://chatgate.ai/post/github-wrapped
13. Wei-Lee 实测博客：https://blog.wei-lee.me/posts/tech/2026/01/2025-git-wrapped
14. daily.dev Recruiter 2025 调研：https://recruiter.daily.dev/state-of-trust/report
15. RepoClip 定价：https://aisotools.com/pricing/repoclip
16. RAIW Product Hunt launch：https://producthunt.com/p/raiw/raiw
17. Remotion License：https://snapcn.dev/remotion-license-pricing
18. GitCode CheckMyGit 报道：https://blog.gitcode.com/49704d08d17b140b60544ed9a1e86845.html
19. 阮一峰 weekly GitPortrait 条目：https://github.com/ruanyf/weekly/issues/8605

## 附录 B：未验证声明（严禁当事实引用）

- 各竞品的**绝对 UV / 独立访客数**：全部未取到，报告中用 PH 赞数、自报图表数等**代理指标**代替，已逐条标注。
- `githubrapped.vercel.app` 的「1,311 Devs Flexed」：仅出现在搜索快照，实时页面为占位符，**未验证**。
- 「200+ 工程负责人调查」「65% 招聘经理看 GitHub」：均为二手转述，未找到一手报告，**未独立验证**。
- starfolio.dev「78% 招聘经理」、johal.in「2.6 倍」：疑似 AI 生成营销内容，**未独立验证，不得对外引用**。
- MakeCharts「10k+ 图表」：站点自报，**未验证**。
- 多数竞品的变现方式标注「未见变现（未验证）」= 本次检索未发现公开收费入口，**不等于确认其没有收入**。
