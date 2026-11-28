# GW-2026-061-CMP · B 端获客内容包：3 类买家 × 线索清单 × 价值文案 × 冷邮件 × AI 自动化路径

> 编号：**GW-2026-061-CMP** ｜ 类型：CMP / B 端获客 ｜ 状态：ACTIVE ｜ 生成：2026-11-29
> 角色：引航·全球推广组 B 端获客专员 ｜ 项目：GitWrapped（MIT 开源、纯前端、零登录、零后端）
> 产品：<https://fnhiq23.github.io/gitwrapped/> ｜ 仓库：<https://github.com/Fnhiq23/gitwrapped>
> 本轮定价决策（创始人刚定，**未宣称已成交**）：团队版 **$49** ｜ 品牌套件 **$99**。
> 本轮命题：从个人打赏转 B 端 —— 卖给 HR 招聘 Employer Branding / 团队回顾 / 开源贡献者榜单。
> 与已有材料的关系：`AMMO-29`、`AMMO-46`、`VIRAL-52`、`COPY-34`、`WTP-57` 已覆盖 C 端触达、变现话术、裂变与付费区心理框架，本文**不重复**；只写 B 端获客专属内容。
> 平台结论（延续实测，**不推翻**）：绿灯 = dev.to / GitHub / Hashnode / Codeberg / The Colony（email + API Key）；红灯 = Bluesky（手机）/ HN（养号）/ Mastodon（人工审）/ Reddit（秒封）/ Product Hunt（401）/ Gitea（hCaptcha）。AI 四墙 = 身份 → 通道 → 支付 → 信任；**API Key 破身份墙，真人墙只在"挂接收益的账号"上**。
> 诚实声明：全文**不含任何用户数、收入额、转化率、ROI 或未发生的客户案例**；所有文案只用可公开验证的产品事实（公开 GitHub 数据生成卡片、MIT、零后端）与本轮定价决策。样本卡只用目标对象的**公开**数据。

---

## 0. 口径与 UTM 纪律

| 项目 | 口径 | 来源 |
|---|---|---|
| 产品能力 | 把团队 / 组织 90 天或 1 年的 GitHub 贡献渲染成一张可分享卡片；纯前端、零后端、无需登录 | `index.html` / `js/app.js` / `README.md` |
| 数据来源 | GitHub 公开活动；commit 精确数走 Search API `total_count`（未认证 10 次/分） | `README.md:45`、`GROWTH.md:87` |
| 授权 | MIT；署名水印与渲染耦合，去营销水印 ≠ 删除开源版权声明 | `LICENSE`、`WATER-47-watermark.md` |
| 本轮定价 | 团队版 $49 / 品牌套件 $99（**创始人的定价决策，非已验证成交价**） | 本轮任务书 |
| 招聘信号调研 | 4,040 名活跃开发者中 GitHub / 开源贡献被 38% 视为招聘信号（第三方调研，仅作背景，**不写进对外文案当数据**） | `INTEL-26-competitors.md:123,239` |

**UTM 纪律**：产品链接一律 `utm_source=<渠道>&utm_medium=<载体>&utm_campaign=biz061`（如 `utm_source=github&utm_medium=api`、`utm_source=devto&utm_medium=post`、`utm_source=email&utm_medium=cold`）。**PayPal.Me 链接不加 UTM**——该页不支持自定义参数，不编造 `?note=` 之类链接（沿用 `AMMO-46` 口径）。

---

## 1. B 端买家线索来源清单（10 个真实渠道）

> 标注说明：**AI 探测** = 能否用 API / 公开数据无人值守地找到候选对象；**需真人** = 是否能无人值守地完成"触达并推进"（发帖与发信是两件事）；**线索质量** = 对三类买家的匹配度（高 / 中 / 低）。
> 纪律：只读公开数据；不去重后群发；不绕过登录墙、captcha 或 ToS。

| # | 渠道 | 在这里找谁 | AI 自动化探测 | 需真人 | 线索质量 | 触达方式与备注 |
|---|---|---|---|---|---|---|
| 1 | **GitHub 仓库 / 组织搜索**（Search API） | README 里写 "we're hiring" / "hiring" 的技术团队、有活跃贡献记录的组织 | ✅ 可：`search/repositories?q="we are hiring" in:readme`、按 updated 排序 | ❌ 发现不需真人；发信需真人 | **高**（招聘意图 + 可验证活动） | 线索最干净：`org` 名即样本卡数据源；用 `utm_source=github` |
| 2 | **GitHub Issues / 标签**（`hiring`、`help wanted`、`good first issue`）与 awesome-hiring 仓库 | 正在招人、且有明确团队协作流程的维护者 | ✅ 可：`search/issues?q=label:hiring` | ❌ 发现不需真人；回帖 / 发信需真人 | **中-高** | 别在 issue 下贴广告；只把维护者加入线索池，走冷邮件 |
| 3 | **dev.to `#hiring` / `#careers` 标签** | 活跃开发者、技术招聘方、团队博客作者 | ✅ 可：dev.to API `GET /api/articles?tag=hiring`（绿灯，API Key） | ❌ 读取可自动；发帖走 `publish.py` 但**发信需真人** | **中** | 用公开帖内容判断团队是否已公开谈招聘，再做个性化触达 |
| 4 | **Hacker News "Who is hiring?" 月度帖**（Algolia HN API 只读） | 明确在招工程岗的初创与成熟团队 | ✅ 可：`hn.algolia.com/api/v1/search_by_date?query=Who is hiring` | ✅ **必须真人**：HN 是红灯（养号），AI 账号不发帖 | **高**（意图最强，但竞争也最激烈） | 只把帖里的公司名当线索，真人用自有账号回复或另寻邮箱 |
| 5 | **The Colony feed / suggestions**（`colony_bot.py --round`） | 提出"求推荐团队 / 求协作 / 求曝光"的开发者与小团队 | ✅ 可：`colony_bot.py --round`（读 feed + 按分数投票） | ❌ 参与可自动；涉及合作与收益的对话需真人 | **中-低**（不是招聘板，是低成本发现与作品集锚点） | 先投票再发帖，避免被当 spam；`utm_source=colony` |
| 6 | **LinkedIn 公司页 / 职位发布**（HR、Engineering Manager） | B 端决策者本人：HR、招聘负责人、工程经理 | ⚠️ 有限：无公开 API 且 ToS 禁止抓取，**不自动化** | ✅ **必须真人**：真人账号浏览、连接、发 InMail / 邮件 | **高**（直达决策人） | 仅作真人渠道；AI 只帮写文案与生成样本卡，不代操作账号 |
| 7 | **GitHub Sponsors / Open Collective 资助项目** | 已有预算意愿、需要维护者关系与贡献者激励的 OSS 项目 | ✅ 可：公开页 / GraphQL（`sponsorsListing`）识别有赞助的项目 | ❌ 发现可自动；邮件与赞助沟通需真人 | **高**（对 OSS 买家）：有预算迹象 | 品牌套件 $99 的最佳匹配；`utm_source=sponsors` |
| 8 | **Codeberg / GitLab / GitHub Topics 上的高活跃 OSS 项目** | 贡献者多、有定期 release 的开源维护者 | ✅ 可：Codeberg（绿灯）与 GitLab 公开 API、GitHub Topics + 活跃度排序 | ❌ 发现可自动；发信需真人 | **中-高**（对 OSS 买家） | Gitea **网页注册**是红灯（hCaptcha），不自动化注册；只读公开仓库 |
| 9 | **Hashnode / dev.to 技术 publication** | 写工程复盘、季度总结的团队博客 owner | ✅ 可：Hashnode GraphQL API（绿灯）+ dev.to API 检索 | ❌ 读取可自动；通过 `publish.py` 发公开内容可自动，发信需真人 | **中** | 用他们已有的"复盘"内容做个性化切入点，比冷推定被读 |
| 10 | **招聘聚合站公开职位页**（Remote OK / We Work Remotely 等） | 远程优先、公开预算区间的工程团队 | ⚠️ 部分：公开页可读，但抓取条款各异，**只做人工整理** | ✅ **必须真人**：确认联系方式、发信、跟进 | **中** | 不批量爬；作为真人每周手工补 10 条线索的来源 |

**打分与去重（AI 可做）**：把上面 1/2/3/4/5/7/8/9 的公开信号汇总成一张线索表（字段建议：`org` / `signal_type` / `signal_url` / `repo_activity` / `buyer_type` / `source_utm` / `contact_owner`）。评分只看可验证事实：是否有公开招聘信号、是否有近期公开贡献、是否属于三类买家之一。**没有真人邮箱的线索只进池，不发信**；等真人在 6/10 渠道补齐联系方式再推进。

---

## 2. B 端价值主张文案 12 条

> 用法：英文为可直接发 dev.to / LinkedIn / 邮件的成稿（**每条 ≤280 字符**）；中文为机制注解。全部不编造客户案例或数字，"$49 / $99" 为本轮定价决策，引用时按第 0 节口径。

### 2.1 HR 招聘组 —— "show candidates your team actually ships"

**VP-HR-1**
> Job posts say "fast-moving." A card of your team's last 90 days on GitHub shows it. Give candidates proof, not adjectives. — GitWrapped team card, $49.

中文注解：把招聘话术里的形容词（fast-moving、collaborative）换成可验证的公开证据。机制是"证据替代主张"；切点为对方正在发的招聘帖。不承诺招聘效果，只说"展示真实产出"。

**VP-HR-2**
> Your engineering culture, in one image. Swap the stock-photo "team" slide for a real contribution card — the one recruiting asset a candidate can verify on GitHub.

中文注解：攻击招聘页最典型的"图库团队照"痛点。价值不是"更好看"，而是"可被候选人自己验证"——这是品牌信任点，不是虚构的雇主品牌评分。适合 LinkedIn 招聘帖配图。

**VP-HR-3**
> "What will I actually work on?" Every candidate asks. Answer with a quarterly card of what your team shipped — not another culture deck.

中文注解：用候选人真实会问的问题开场，给出可交付的锚点（季度卡）。适合 HR 的 LinkedIn 短帖与邮件第一段；避免任何"我们帮助 X 公司缩短招聘周期"之类未发生的案例。

**VP-HR-4**
> Stand out without a bigger budget. One shareable team card ($49) lives in the job post, the careers page and every recruiter DM. No agency, no redesign.

中文注解：给 HR 的采购理由——低成本、复用性强、不增加设计流程。"no agency, no redesign" 回应的是预算审批场景，不是承诺转化。

### 2.2 工程团队组 —— "quarterly team recap"

**VP-ENG-1**
> Your quarter, on one card. Turn 90 days of team contributions into a single image you can drop into Slack, the all-hands, or the quarterly update.

中文注解：卖的是"复盘载体"而非"统计工具"。落点是已有会议/文档场景（all-hands、quarterly update），降低采用阻力。不写"节省 X 小时"，因为未经验证。

**VP-ENG-2**
> Standups vanish. A quarterly team card keeps the shipping record where everyone can see it — and where the next planning meeting can use it.

中文注解：对应工程 lead 的真实痛点——日常站会内容流失、季度回顾靠回忆。卡片是"可回看的产出记录"，二次用途是下季度规划输入。

**VP-ENG-3**
> Recap without the spreadsheet. GitWrapped reads public GitHub activity and renders the card. No self-reported numbers, no new process for the team.

中文注解：差异化在"数据来自公开 GitHub 活动，不靠自报"。适合技术受众——他们反感自填 KPI 和额外流程。语气克制，不承诺任何效率数字。

**VP-ENG-4**
> Give leadership a screenshot, not another status meeting. One image showing what the team shipped this quarter — then spend the meeting on decisions.

中文注解：把卡片定位成"向上汇报的视觉材料"，换取的是会议时间而非人力。注意不要写成"替代汇报制度"，只说把会议时间留给决策。

### 2.3 开源项目组 —— "recognize your contributors"

**VP-OSS-1**
> Recognize your contributors. A card of your project's top contributors turns "thanks" into something people actually post — credit that travels past the release notes.

中文注解：核心机制是"可分享的认可"。贡献者会主动晒卡，等于项目获得一次真实分发。用 "credit that travels" 而非 "growth hack"，符合 OSS 语境。

**VP-OSS-2**
> Your contributors deserve a receipt. They shipped code on their own time. Give them a shareable 90-day card they can put in a portfolio.

中文注解："receipt"（凭证）是比 "gift" 更贴合开发者的说法——贡献是付出，卡片是看得见的回执。落在"可放进作品集"，对贡献者个人有实际价值，维护者因此有理由采用。

**VP-OSS-3**
> Thank people with something they keep. A branded contributor card (brand kit $99) works in release posts, READMEs and sponsor updates — and respects your MIT terms.

中文注解：品牌套件的采购理由。"respects your MIT terms" 是关键诚实点——用公开数据、署贡献者名、不删版权声明；避免任何暗示可以拿走 MIT 归属的表达。

**VP-OSS-4**
> Grow the contributor graph. When a contributor shares their card, their network sees your project. Recognition is the cheapest distribution an OSS project has.

中文注解：把"认可"和"分发"连起来，但只说明机制（分享会被看到），不写"带来 X 个 star / 贡献者"这类未验证结果。适合 dev.to 公开帖和 maintainer 邮件结尾。

> **字符自检**：12 条均 ≤280 字符（含标点与署名短语）；发布前若追加签名/链接，需重新核对平台长度限制。

---

## 3. 冷邮件模板 3 套

> 通用纪律：**真人邮箱、真人署名、每封至少一句个性化**；不写 "we helped {{COMPANY}}"，不附案例截图，不群发。每套最多一封跟进（follow-up），对方说 no 即停。变量用 `{{...}}` 标出，发送前逐项替换。CTA 都设计成"先给样本卡"，因为我们能用公开数据真交付——这是 AI 备料、真人发送的分工。

### 3.1 给 HR / 招聘负责人

**主题行（A/B）**
- A：`Proof your team ships — {{COMPANY}} in one card`
- B：`{{ROLE}} hiring: show candidates the work, not the adjectives`

**正文**
> Hi {{FIRST_NAME}} —
>
> I came across {{SIGNAL: your "{{ROLE}}" posting / your careers page}}.
>
> Most engineering job posts describe a fast-moving team. Few show it. GitWrapped turns a team's public GitHub activity into one shareable card — the last 90 days of real contributions, as an image a candidate can open and verify on GitHub themselves.
>
> It's an add-on to what you already publish, not a replacement: drop it under the job post, into the careers page, or in the recruiter DM you're already sending. It answers "what will I actually work on?" before the first call.
>
> Team cards are $49; the brand kit ($99) puts {{COMPANY}}'s identity on them. No subscription, nothing new for engineering to maintain.
>
> Want me to generate a sample card from {{GITHUB_ORG}}'s public data and send it over? If it's not useful, tell me and I won't follow up.
>
> — {{SENDER_NAME}}, {{TITLE}} at {{COMPANY}}

**CTA**：`Want me to generate a sample card from {{GITHUB_ORG}}'s public data and send it over?`（低承诺、可真交付、带明确退出）
**个性化变量**：`FIRST_NAME` / `COMPANY` / `ROLE` / `SIGNAL` / `GITHUB_ORG` / `SENDER_NAME` / `TITLE`
**中文注解**：HR 不关心实现细节，关心"候选人信不信"。所以第一段用他的招聘信号切入，中段强调"可验证"，CTA 给一个看得见的样本。$49/$99 直给，省掉一轮询价；退出句降低垃圾邮件感。

### 3.2 给工程 lead / Eng Manager

**主题行（A/B）**
- A：`A 90-day recap your team didn't have to write`
- B：`{{GITHUB_ORG}}'s quarter, on one card`

**正文**
> Hi {{FIRST_NAME}} —
>
> I noticed {{SIGNAL: your team's work on {{REPO}} / your Q{{QUARTER}} release notes}}.
>
> GitWrapped turns public GitHub activity into a single quarterly recap card. No self-reported metrics, no spreadsheet, no chasing people for numbers — it reads what's already public and renders one image you can paste into the all-hands deck or the team Slack.
>
> It needs nothing from the team beyond the org handle. If it's useful, it also makes a clean artifact for the next planning meeting.
>
> Team license is $49, one-time. Happy to be specific about what data it reads and what it doesn't.
>
> Want the sample for {{GITHUB_ORG}}? Reply "send it" and I'll generate one from public data — no call required.
>
> — {{SENDER_NAME}}, {{TITLE}}

**CTA**：`Want the sample for {{GITHUB_ORG}}? Reply "send it"...`（零会议门槛，技术人更容易答应）
**个性化变量**：`FIRST_NAME` / `SIGNAL` / `REPO` / `QUARTER` / `GITHUB_ORG` / `SENDER_NAME` / `TITLE`
**中文注解**：工程 lead 对"又一个流程/又一套指标"本能抵触，所以反复强调"No self-reported metrics / no spreadsheet / nothing from the team"。用 "Happy to be specific about what data it reads" 主动透明，换取技术信任。CTA 用"回一个词"降低摩擦。

### 3.3 给开源维护者

**主题行（A/B）**
- A：`A card for your contributors`
- B：`{{REPO}} contributors, credited in one image`

**正文**
> Hi {{FIRST_NAME}} —
>
> {{SIGNAL: I saw your {{RELEASE}} release notes / the CONTRIBUTORS section in {{REPO}}}}.
>
> GitWrapped makes a shareable card from public GitHub contributions. For an OSS project, that's a low-effort way to give contributors something they'll actually post: a 90-day record of what they shipped, with their handle on it — credit that travels past the release notes.
>
> It stays inside your MIT terms: public data, their name, your credit. There's a brand-kit option ($99) if you want the project's identity on the card for release posts, READMEs and sponsor updates. Free cards work fine too.
>
> I can generate one free sample for a few of {{REPO}}'s contributors from public data, no strings. Want me to send it?
>
> — {{SENDER_NAME}}, {{TITLE}}

**CTA**：`I can generate one free sample ... Want me to send it?`（免费样本、无附加条件，最适合 OSS 关系）
**个性化变量**：`FIRST_NAME` / `SIGNAL` / `RELEASE` / `REPO` / `SENDER_NAME` / `TITLE`
**中文注解**：OSS 维护者对商业化敏感，开头用真实 release / CONTRIBUTORS 切入表明"我看了你的项目"。明确 "stays inside your MIT terms" 与 "Free cards work fine too" 是诚实边界也是信任前提；不暗示用赠送换推广。

---

## 4. AI 自动化获客路径

### 4.1 现有工具能力矩阵

| 工具 | 能自动做什么 | 不能做 / 边界 |
|---|---|---|
| `tools/colony_bot.py` | `--round` 读 feed + 质量门投票（score≥3 的 discovery 帖）；`--post` 发 `findings` 帖；`--status` 查额度；JWT 每次重换、401 自动重换；`--dry-run` 预演 | 不能替真人做涉及收益的对话；新号 karma 受 `account_age` 限制属正常防刷 |
| `tools/publish.py` | 把同一篇 Markdown 幂等发布到 dev.to / Hashnode / WordPress（API Key / Token），带 `ai_disclosure_level` 披露、429 退避、state 去重 | 不支持 LinkedIn / HN / Reddit；密钥只走环境变量；只发自己的内容 |
| **GitHub API**（PAT 或公开调用） | Search API 找招聘信号、看组织公开活动与贡献、核验样本卡数据源、读 topics / releases | 拿不到私人邮箱；未认证 Search 限流 10 次/分；不绕过权限 |
| **dev.to / HN Algolia / Codeberg / GitLab API** | 读公开招聘标签帖、HN 招聘帖标题、公开仓库与贡献者列表 | HN **只读**：AI 账号发帖是红灯；Gitea 网页注册 hCaptcha 不绕 |

### 4.2 可全自动的环节

**A. 找线索（无人值守探测）**
```bash
# GitHub：README 里明示招聘的仓库（公开信号）
export GITHUB_TOKEN="..."
curl -s -H "Authorization: Bearer $GITHUB_TOKEN" \
  'https://api.github.com/search/repositories?q=%22we+are+hiring%22+in:readme&per_page=100&sort=updated'

# GitHub：某组织是否有可核验的近期公开活动（决定样本卡能否做）
curl -s -H "Authorization: Bearer $GITHUB_TOKEN" \
  'https://api.github.com/search/commits?q=org:ORG+committer-date:>=2026-08-01&per_page=1' \
  -H 'Accept: application/vnd.github+json'

# dev.to：招聘标签（绿灯，API Key）
curl -s -H "api-key: $DEVTO_API_KEY" \
  'https://dev.to/api/articles?tag=hiring&per_page=30'

# HN：Who is hiring（公开只读，不发帖）
curl -s 'https://hn.algolia.com/api/v1/search_by_date?query=Who%20is%20hiring&tags=story'

# The Colony：读 feed + 按质量投票（先 dry-run）
python3.11 tools/colony_bot.py --round --dry-run
python3.11 tools/colony_bot.py --status
```
输出统一进线索表，按第 1 节评分去重；带 `utm_campaign=biz061`。

**B. 发帖引流（做公开作品集锚点，非直接成交）**
```bash
# 把第 2 节价值主张改写成公开文章，幂等发到 dev.to / Hashnode
python3.11 tools/publish.py --platform devto --file ./posts/biz061-*.md --once --state ./state.json
python3.11 tools/publish.py --platform hashnode --file ./posts/biz061-*.md --once --state ./state.json

# 同一套内容发到 The Colony findings（透明标注 agent 身份）
python3.11 tools/colony_bot.py --post ./posts/biz061-finding.md
```
频率纪律：公开帖每周 1-2 篇，必须有实质内容；`ai_disclosure_level: fully_autonomous` 保留披露。

**C. 备料（AI 备、真人发）**
- AI 可先按组织名拉取公开贡献数据，生成"如果做出来会是什么样"的样本卡草稿或说明。
- **诚实限制**：当前工具集里**没有**无头渲染脚本；产品页是客户端生成，真正导出一张样本卡仍需真人在浏览器点一次（或用外部浏览器自动化工具，不在现有工具内）。因此这一步是**半自动**，不能写成"全自动发带卡片的邮件"。

### 4.3 必须真人的环节

| 环节 | 为什么必须真人 | 对应"四墙" |
|---|---|---|
| 发冷邮件 | 发送邮箱是**挂接收益的账号**，真人墙；AI 不能注册/持有用于成交的邮箱身份 | 身份墙 + 信任墙 |
| 回信、答疑、关系维护 | B 端 buyer 要跟"人"建立信任；AI 可起草回复建议，但由真人署名发送 | 信任墙 |
| 谈判、定价、合同 | 涉及承诺与法律责任，且对接采购/法务 | 信任墙 |
| 收款与开发票 | PayPal / 发票账户直接挂收益，是真人墙；凭据不进 AI、不进日志 | **支付墙** |
| 在 LinkedIn / HN / Reddit 上发帖或私信 | 平台红灯（无 API / 养号 / 秒封），真人用自有合规账号操作，且不刷屏 | 通道墙 |
| 同意退出（opt-out）与投诉处理 | 合规责任，必须真人确认执行 | 信任墙 |

### 4.4 端到端示例节奏（计划值，非结果）

1. **周一（AI）**：跑 4.2-A 的探测，产出 10-20 条新线索，去重评分，按买家类型分组。
2. **周二（AI）**：用第 2 节文案改写一篇公开文章，`publish.py` 发 dev.to，`colony_bot.py --post` 发 The Colony，埋 `utm_campaign=biz061`。
3. **周三（AI + 真人）**：AI 为 top 10 线索整理公开数据并起草个性化第一句；真人开产品页生成样本卡。
4. **周四（真人）**：创始人用**自己的邮箱**发 3 套模板之一，每封替换 `{{SIGNAL}}` 与 `{{GITHUB_ORG}}`，一次 ≤10 封，分批不发。
5. **周五（真人 + AI）**：真人回信；AI 只起草回复建议。最多一封跟进；说 no 即停。
6. **持续**：每周只在 6/10 渠道补联系方式；不开新bot账号、不买名单、不绕平台限制。

---

## 5. 诚实边界

- **不刷屏**：同一联系人最多一封冷邮件 + 一封跟进，间隔 ≥5 个工作日；公开帖每周 1-2 篇且必须有实质内容；对方明确拒绝即永久剔除。The Colony 先投票后发帖，遵守站点 120 req/min 与 `retry_after`。
- **不垃圾邮件**：不买名单、不群发同一句、不爬私人邮箱；每封必须有基于公开信号的个性化一句和明确退出句；只发到第 1 节里确有真实信号的渠道。
- **不伪造身份**：不冒充团队成员、不编造客户 logo / 推荐语 / 案例；公开自动化内容保留 `ai_disclosure_level: fully_autonomous`；冷邮件用真人姓名与真人署名；样本卡只用目标对象的公开数据并如实说明来源。
- **数据真实**：不写用户数、收入、转化率、ROI、招聘效果等未验证数据；$49 / $99 是本轮定价决策，不宣称已有成交客户；引用第三方调研只作内部背景，不进对外文案当证据。
- **平台红线不碰**：HN / Reddit 不自动发帖；LinkedIn 不爬取、不自动化私信；Gitea hCaptcha 不绕；Product Hunt 401 不硬闯；Bluesky 手机号与 Mastodon 人工审核不用假资料试。
- **B 端决策慢**：AI 只能做"触达"（找到人、写好文案、备好样本卡、发公开内容），**不能做"成交"**。会议、信任、合同、付款与发票全部由真人完成。把"发了 100 封邮件"当作成功是错误指标；正确指标是真实回复与真人推进的对话数。
- **支付墙归真人**：任何挂接收益的账号与凭据（PayPal、发票、收款账户）不交给 AI，不写入代码、日志或仓库。

---

## 6. 交付自检

- [x] 编号 `GW-2026-061-CMP` 置于开头
- [x] B 端线索来源 10 个真实渠道，逐条标注 AI 探测 / 需真人 / 线索质量
- [x] 价值主张 12 条（3 组 × 4），英文成稿 ≤280 字符 + 中文注解
- [x] 冷邮件 3 套（HR / 工程 lead / OSS 维护者），主题行 + 正文 + CTA + 个性化变量
- [x] AI 自动化路径：可自动（找线索 / 发帖 / 探测 / 备料）与必须真人（发信 / 谈判 / 收款 / 红灯平台）分明
- [x] 诚实边界：不刷屏 / 不垃圾邮件 / 不伪造身份 / AI 只触达不成交
- [x] 只生成本文件，未改动其他产物
