# GW-2026-036-RPT · GitHub 生态渗透作战方案

> **编号**：GW-2026-036-RPT
> **角色**：蛛网 · GitHub 生态渗透专员
> **生成日期**：2026-11-28
> **状态**：ACTIVE
> **目标仓库**：`Fnhiq23/gitwrapped`
> **线上地址**：https://fnhiq23.github.io/gitwrapped/
> **收款**：PayPal.Me `fnhiq23/5USD`（`https://www.paypal.me/fnhiq23/5USD`）
> **凭据边界**：本方案中所有需要真人身份 / PAT / 浏览器登录的动作，均在第 5、7 节显式标注。方案**不包含**刷 star、刷 fork、批量注册、冒名投稿、规避速率限制等任何违规操作。

---

## 0. 执行摘要

| 维度 | 结论 | 落地状态 |
|---|---|---|
| Topics | 已落地 12 个，建议补 8 个凑满 20 上限 | ✅ 12 个已核实；⏳ 8 个待执行 |
| Awesome List | 20 个真实目标，A 级 14 个优先投 | ⏳ 需真人 PR，提交前逐个核实活跃度 |
| Discussions | 需开启 + 3 篇置顶帖 + UGC issue 模板 | ⏳ 需真人 PAT（`write:discussion`） |
| Profile README | `Fnhiq23/Fnhiq23` 才是正确仓库名 | ⏳ 需真人建仓（一次性） |
| gh CLI | 大部分只读/编辑可自动化，写操作需 PAT | ⏳ 需短期 token |
| Star/Fork | 只走真实内容 + awesome + dev.to 导流 | 🚫 严禁刷量 |

**一句话战略**：GitHub 是免真人绿灯平台（email-only 注册 + PAT/GitHub API 全自动），但**流量要靠真实内容换**，不是靠机器刷。本方案把"能被自动化的部分"压到最小，把"必须真人的部分"列成一张 5 分钟清单。

### 红线声明（不可协商）

| 禁止行为 | 原因 | 后果 |
|---|---|---|
| 刷 star / fork / watch | 违反 GitHub ToS 与 Acceptable Use Policies | 账号封禁、仓库下架、域名连带风险 |
| 用脚本批量给 awesome 列表提 PR | 视为 spam | 维护者拉黑、IP/账号被投诉 |
| 冒用他人身份投稿或写虚假推荐语 | 欺诈 | 声誉与法律风险 |
| 绕过 API 速率限制（多 token 轮询） | 违反 API 条款 | token 吊销、API 访问终止 |
| 在 issue / PR 里放付款链接 | 几乎必被删/封 | 账号受限 |

---

## 1. GitHub Topics 优化

### 1.1 现状（2026-11-28 经 API 核实）

仓库当前 topics（12 个，已全部落地）：

```
canvas, contributions, data-visualization, developer-tools, git, github,
github-stats, javascript, no-backend, opensource, productivity, wrapped
```

核实命令（只读，无需 token）：

```bash
curl -s -H "Accept: application/vnd.github+json" \
  "https://api.github.com/repos/Fnhiq23/gitwrapped/topics" \
  | python3 -c "import sys,json; print(json.load(sys.stdin)['names'])"
```

### 1.2 建议 topics 矩阵（GitHub 上限 20 个）

| # | topic | 状态 | 流量来源 / 为什么有流量 | 优先级 |
|---|---|---|---|---|
| 1 | `github` | ✅ 已落地 | 平台级大词；topic 页日均曝光极高 | P0 |
| 2 | `wrapped` | ✅ 已落地 | Spotify Wrapped 年度心智；见 1.3 竞品证据 | P0 |
| 3 | `github-wrapped` | ⏳ 建议补 | 精准长尾，`github` + `wrapped` 交叉词，竞品普遍使用 | P0 |
| 4 | `github-stats` | ✅ 已落地 | 统计类搜索词；竞品 `github-stats` 高频 | P0 |
| 5 | `contributions` | ✅ 已落地 | 贡献图/年度总结搜索词 | P1 |
| 6 | `contribution-graph` | ⏳ 建议补 | "贡献图"精准词，卡片核心内容 | P1 |
| 7 | `data-visualization` | ✅ 已落地 | 数据可视化大词，跨语言流量 | P1 |
| 8 | `visualization` | ⏳ 建议补 | 更短的同义词，覆盖不同搜索习惯 | P1 |
| 9 | `canvas` | ✅ 已落地 | HTML5 Canvas 生态，awesome-canvas 等列表按此词收录 | P0 |
| 10 | `html` | ⏳ 建议补 | 纯前端技术栈标签，覆盖面广 | P2 |
| 11 | `css` | ⏳ 建议补 | 同上；四套配色主题相关 | P2 |
| 12 | `javascript` | ✅ 已落地 | 语言级大词 | P1 |
| 13 | `frontend` | ⏳ 建议补 | 前端开发者浏览习惯词 | P2 |
| 14 | `developer-tools` | ✅ 已落地 | 开发者工具目录站按此抓取 | P1 |
| 15 | `opensource` | ✅ 已落地 | MIT 开源身份标识，awesome 列表偏好 | P1 |
| 16 | `no-backend` | ✅ 已落地 | 差异化卖点，稀缺词，易被记住 | P2 |
| 17 | `productivity` | ✅ 已落地 | 生产力工具泛流量 | P2 |
| 18 | `year-in-review` | ⏳ 建议补 | 年度报告品类词，年底流量峰值 | P0 |
| 19 | `api` | ⏳ 建议补 | GitHub API 使用示例，开发者搜索词 | P2 |
| 20 | `png-generator` | ⏳ 建议补 | "生成图片卡片"功能词 | P2 |

> 注意：`static-site`、`git` 等可备选。若想替换已有的低价值词，建议先删 `productivity`、`no-backend` 再补 `github-wrapped`、`year-in-review`。**不要超过 20 个**，API 会返回 422。

### 1.3 为什么这些词有流量：真实证据

`https://github.com/topics/wrapped` 页面（2026-11-28 抓取）显示该 topic 下已聚集大量同类项目，且互相使用 `github-wrapped`、`year-in-review`、`developer-tools`、`data-visualization` 等标签：

| 竞品仓库 | Stars | 关键 topics | 更新时间 | 启示 |
|---|---:|---|---|---|
| `aunefyren/wrapperr` | 455 | `wrapped` `visualization` `statistics` `summary` | 2026-07-29 | `wrapped` + `visualization` 组合有效 |
| `RaunoT/rewindarr` | 381 | `wrapped` `plex` `self-hosted` | 2026-11-27 | 该 topic 当月仍有新项目 |
| `Chaphasilor/jellyfin-rewind` | 377 | `wrapped` `opensource` `spotify` | 2026-01-17 | `opensource` + `wrapped` |
| `mtwn105/YourYearInCode` | 107 | `github` `wrapped` `githubwrapped` | 2025-12-26 | `githubwrapped` 变体词值得试 |
| `middlewarehq/unwrapped` | 80 | `productivity` `stats` `pull-requests` `wrapped` | 2024-08-08 | "Spotify Wrapped for developers" 定位 |
| `Schroedinger-Hat/open-source-wrapped` | 25 | `developer-experience` `wrapped` `github-wrapped` | 2024-10-31 | `github-wrapped` 精准词 |
| `ShihanRishad/GitHub-Yearly-Recap` | 14 | `github` `developer-tools` `recap` `wrapped` `github-wrapped` `year-in-review` | 2026-01-04 | 与本项目最直接同赛道的标签组合 |
| `habibiahm/wrapyourgit` | 8 | `github-api` `data-visualization` `developer-tools` `github-stats` `wrapped` `year-in-review` | 2026-11-24 | 几乎与本项目同标签，证明词汇有效 |

**结论**：`github-wrapped`、`year-in-review`、`github-stats`、`data-visualization`、`developer-tools` 是同赛道项目的高频共识词，补上它们能进入 GitHub topic 发现页与"相似仓库"推荐池。

### 1.4 三种设置方法（含端点修正）

> **重要修正**：任务书中写的 `PATCH /repos/{owner}/{repo}` 是**通用仓库编辑端点**，不能设置 topics。GitHub 设置 topics 的正确端点是 **`PUT /repos/{owner}/{repo}/topics`**（整体覆盖）。下方给出正确命令。

#### 方法一：网页（需真人登录，最稳）

1. 打开 `https://github.com/Fnhiq23/gitwrapped`
2. 仓库首页右侧 **About** 面板 → 齿轮图标 ⚙️
3. 在 **Topics** 输入框逐个输入 topic，回车确认
4. 滚动到底部点 **Save changes**
5. 刷新仓库首页，确认 About 区标签显示

#### 方法二：gh CLI（推荐，一条命令）

```bash
# 单个添加（可重复执行，不会覆盖已有）
gh repo edit Fnhiq23/gitwrapped --add-topic github-wrapped
gh repo edit Fnhiq23/gitwrapped --add-topic year-in-review
gh repo edit Fnhiq23/gitwrapped --add-topic contribution-graph
gh repo edit Fnhiq23/gitwrapped --add-topic visualization
gh repo edit Fnhiq23/gitwrapped --add-topic html
gh repo edit Fnhiq23/gitwrapped --add-topic css
gh repo edit Fnhiq23/gitwrapped --add-topic frontend
gh repo edit Fnhiq23/gitwrapped --add-topic api
gh repo edit Fnhiq23/gitwrapped --add-topic png-generator

# 查看结果
gh api repos/Fnhiq23/gitwrapped/topics --jq '.names[]'
```

> 这 10 条命令会在已认证且拥有 admin/write 权限时立即生效；未登录会提示 `gh auth login`。

#### 方法三：REST API 全量覆盖（适合一次性写入 20 个）

```bash
cat > /tmp/gitwrapped-topics.json <<'EOF'
{
  "names": [
    "github", "wrapped", "github-wrapped", "github-stats", "contributions",
    "contribution-graph", "data-visualization", "visualization", "canvas",
    "html", "css", "javascript", "frontend", "developer-tools", "opensource",
    "no-backend", "productivity", "year-in-review", "api", "png-generator"
  ]
}
EOF

# 需要带 repo 写权限的 token（见第 5.1 节）
gh api -X PUT repos/Fnhiq23/gitwrapped/topics \
  --input /tmp/gitwrapped-topics.json \
  -H "Accept: application/vnd.github+json"
```

### 1.5 验证与回滚

```bash
# 验证数量与内容
gh api repos/Fnhiq23/gitwrapped/topics --jq '.names[]' | sort
gh api repos/Fnhiq23/gitwrapped/topics --jq '.names | length'

# 若写错，可单个移除
gh repo edit Fnhiq23/gitwrapped --remove-topic png-generator
```

---

## 2. Awesome List 提交清单

### 2.1 目标清单（20 个真实仓库）

> **数据来源**：`sindresorhus/awesome`（权威 awesome 元索引，543,886 ★，2026-09-02 更新）+ GitHub Search API 实测。
> **核实时间**：2026-11-28。**提交前必须重新核实活跃度**（见 2.2），列表可能被归档或变更规则。
> **优先级**：A = 主题强相关，优先投；B = 主题相关但需更贴合描述；C = 仅作索引/观察，谨慎投。

| # | 仓库路径 | Stars | 最近 push | 为什么适合 | 优先级 |
|---:|---|---:|---|---|---|
| 1 | `AntBranch/awesome-github` | 2,189 | 2026-03-12 | 收录 GitHub 工具/项目/资源，"GitHub 数据可视化工具"正中主题 | A |
| 2 | `phillipadsmith/awesome-github` | 977 | 2024-03-04 | 老牌 GitHub 主题列表；活跃度一般，先查 CONTRIBUTING | B |
| 3 | `raphamorim/awesome-canvas` | 1,878 | 2026-06-14 | 项目用 Canvas 本地绘制 PNG，技术栈完全对口 | A |
| 4 | `zingchart/awesome-charting` | 2,121 | 2024-02-18 | charting + dataviz 资源；卡片是数据可视化的一种 | B |
| 5 | `javierluraschi/awesome-dataviz` | — | 未核实 | Data Visualization 专类，权威索引收录；提交前查活跃度 | A |
| 6 | `agamm/awesome-developer-first` | 1,900 | 2026-11-09 | Developer-First Products，免登录/免后端产品高度契合 | A |
| 7 | `aviaryan/awesome-no-login-web-apps` | 3,445 | 2026-09-25 | **免登录**是产品核心卖点，主题高度一致 | A |
| 8 | `sorrycc/awesome-javascript` | 35,035 | 2026-11-26 | 浏览器端 JS 库集合；纯前端无依赖是加分项 | B |
| 9 | `sergey-pimenov/awesome-web-animation` | 1,611 | 2026-09-20 | 卡片生成/主题切换含视觉动效时适用 | B |
| 10 | `MyHoneyBadger/awesome-github-wiki` | 502 | 2026-10-31 | GitHub 相关生态，可作为周边资源条目 | C |
| 11 | `thomasbnt/awesome-web-monetization` | 360 | 2026-10-19 | 项目有 $5 去水印变现，可作为"开源变现案例" | B |
| 12 | `Wechat-ggGitHub/Awesome-GitHub-Repo` | 17,453 | 2026-06-10 | 中文 GitHub 高质量项目收录；需中文 PR 描述 | A |
| 13 | `abhisheknaiidu/awesome-github-profile-readme` | 31,694 | 2026-09-11 | 与第 4 节 Profile README 打法联动，先贡献再引流 | B |
| 14 | `durgeshsamariya/awesome-github-profile-readme-templates` | 5,339 | 2026-05-05 | Profile README 模板/示例，可提交含 GitWrapped 区块的示例 | B |
| 15 | `awesome-css-group/awesome-css` | — | 未核实 | 四套配色主题 + 纯 CSS；需确认仍接受 PR | C |
| 16 | `stevemao/awesome-git-addons` | — | 未核实 | Git 周边工具；项目基于 GitHub API，关联度中等 | C |
| 17 | `jyguyomarch/awesome-productivity` | 3,417 | 2024-08-14 | 开发者生产力工具；活跃度低，非优先 | C |
| 18 | `sdras/awesome-actions` | 28,469 | 2024-09-01 | 项目未使用 GitHub Actions，仅在写集成教程时才投 | C |
| 19 | `sindresorhus/awesome-nodejs` | 67,657 | 2026-09-02 | 项目无 Node.js；仅当未来加 CLI 时投 | C |
| 20 | `sindresorhus/awesome` | 543,886 | 2026-09-02 | **元索引**，不投 PR；用于发现更多真实列表（见 2.2） | C |

> **诚实说明**：表中"未核实"两项来自权威索引但 API 查询超时，**不能假定其仍活跃**，提交前必须自查。C 级列表不建议作为首批目标——投错主题比不投更伤账号声誉。

### 2.2 提交前核实清单（逐个执行，不可跳过）

对每个目标仓库跑一次只读检查：

```bash
# 1) 仓库是否还在、是否 fork、最近推送时间、issues 数
gh api repos/AntBranch/awesome-github \
  --jq '{full_name,stargazers_count,pushed_at,open_issues_count,fork,archived,disabled}'

# 2) 是否明确写了投稿规则
gh api repos/AntBranch/awesome-github/contents/CONTRIBUTING.md \
  --jq '.content' | base64 -d | head -60

# 3) 最近是否还有 PR 被合并（判断"接受 PR"）
gh api "repos/AntBranch/awesome-github/pulls?state=closed&per_page=5&sort=updated&direction=desc" \
  --jq '.[] | [.number,.title,.merged_at] | @tsv'
```

核实判定表：

| 检查项 | 绿灯 | 红灯（跳过） |
|---|---|---|
| 仓库状态 | `archived: false`、`disabled: false`、`fork: false` | 已归档 / 已禁用 / 纯 fork |
| 最后 push | 12 个月内有更新 | 超过 2 年无更新 |
| CONTRIBUTING | 有明确投稿格式 | 写明"不接受 PR / no submissions" |
| 最近合并 PR | 近 6 个月有合并记录 | 近 2 年无合并、PR 全被关闭 |
| README 条目格式 | 与你的条目格式一致 | 只接受特定类别（如仅工具、仅书籍） |

### 2.3 PR 描述模板（可直接复制）

> 使用前把 `[目标列表名]`、`[对应分类]`、`[一行定制理由]` 替换掉。制作 PR 时**不要**附带付款链接、不要夸大数字、不要复制粘贴同一段话到所有列表。

```markdown
Hi [maintainer / awesome-github maintainers],

I'd like to suggest adding a small project of mine to your list.

**Project:** GitWrapped — https://github.com/Fnhiq23/gitwrapped
**Live demo:** https://fnhiq23.github.io/gitwrapped/

**What it does (one line):** Turn your last 90 days of public GitHub
activity into a shareable 1080×1350 PNG card — fully in the browser,
no login, no backend, no data stored. MIT licensed.

**Why it fits "[目标列表名]" (specifically under [对应分类]):**
[一行定制理由]

**Why I think it's worth including:**
- It is a real, working, open-source tool (MIT), not a link-only idea.
- It uses only public GitHub REST API endpoints and HTML5 Canvas.
- It has a live demo linked above, so you can verify in ~30 seconds.

I fully understand if it doesn't fit your scope — please feel free to
close this PR without any explanation. If you'd prefer a different
section, wording, or format, I'm happy to adjust it in a follow-up commit.
I won't submit this project to the same list again.

Thanks for curating and maintaining this resource.

— [你的 GitHub 用户名]
```

### 2.4 各列表定制首句（替换模板中的 `[一行定制理由]`）

| # | 列表 | 定制首句（英文，直接复制） |
|---:|---|---|
| 1 | AntBranch/awesome-github | It is a GitHub-native tool built on the public REST API that visualises a user's 90-day contribution history. |
| 2 | phillipadsmith/awesome-github | It is a small open-source GitHub data visualisation tool that fits your "tools" section. |
| 3 | raphamorim/awesome-canvas | The whole card is drawn and exported to PNG client-side with the Canvas 2D API — a practical, real-world Canvas use case. |
| 4 | zingchart/awesome-charting | It turns GitHub activity metrics into a shareable visual card (a compact dataviz use case). |
| 5 | javierluraschi/awesome-dataviz | It is a lightweight dataviz example: five metrics rendered as a shareable PNG card. |
| 6 | agamm/awesome-developer-first | It works with zero signup, zero config and zero backend — a developer-first product by design. |
| 7 | aviaryan/awesome-no-login-web-apps | You only type a public username; there is no account, OAuth, or token anywhere in the flow. |
| 8 | sorrycc/awesome-javascript | It is a zero-dependency, vanilla JavaScript browser app using Canvas and the GitHub REST API. |
| 9 | sergey-pimenov/awesome-web-animation | It includes animated theme switching and a shareable visual output rendered entirely in the browser. |
| 10 | MyHoneyBadger/awesome-github-wiki | It is a GitHub ecosystem utility with documentation hosted in the repo wiki. |
| 11 | thomasbnt/awesome-web-monetization | It is an MIT-licensed tool with a transparent one-time "remove watermark" model and no ads or subscriptions. |
| 12 | Wechat-ggGitHub/Awesome-GitHub-Repo | 这是一个 MIT 开源的纯前端 GitHub 数据可视化小工具，输入用户名即可在本地生成 90 天活动卡片。 |
| 13 | abhisheknaiidu/awesome-github-profile-readme | The project's gallery shows real profile-card examples developers can adapt for their own profile README. |
| 14 | durgeshsamariya/awesome-github-profile-readme-templates | We provide a ready-made "my GitHub in one card" block that fits your template collection. |
| 15 | awesome-css-group/awesome-css | The card layout and four themes are implemented in plain CSS with no framework. |
| 16 | stevemao/awesome-git-addons | It is a lightweight GitHub-activity companion built on public API data. |
| 17 | jyguyomarch/awesome-productivity | It saves developers the work of manually summarising their own contribution history. |
| 18 | sdras/awesome-actions | Only submit after adding an actual GitHub Action to the project — otherwise skip. |
| 19 | sindresorhus/awesome-nodejs | Only submit after adding a Node.js CLI — otherwise skip. |
| 20 | sindresorhus/awesome | Do not submit; use it only to discover more lists. |

### 2.5 礼貌提交与"不刷屏"规则

| 规则 | 具体做法 |
|---|---|
| 数量节奏 | 首批只投 5 个 A 级列表；间隔 2～3 天投下一批；30 天内同一仓库只投 1 次 |
| 不并行轰炸 | 同一天最多 2 个 PR；同一维护者的多个仓库不要同日投 |
| 一次成型 | PR 只含 1 个项目、1 次提交；不追加"顺便推荐另一个项目" |
| 不放收款链接 | PR 正文与代码 diff 中**不得**出现 PayPal.Me / 价格 / 促销话术 |
| 不催 merge | 提交后不私信维护者；14 天后最多礼貌留言 1 次；30 天无回应可自行关闭 PR |
| 被拒即止 | 被关闭或明确拒绝后，不再重投、不换账号重投、不在 issue 里追问 |
| 真实身份 | 用真人 GitHub 账号提交；不使用小号矩阵、不批量注册 |
| 内容真实 | 只写可验证的功能；stars 数字不夸大；demo 必须可访问 |

### 2.6 被拒或无响应的处理

| 情况 | 建议动作 |
|---|---|
| PR 被关 + 理由"不符合主题" | 接受，记录到台账，不再投同类目 |
| PR 被关 + 理由"需放到 XX 分类" | 按理由改好后**另开新 PR**，并在描述中引用旧 PR 编号 |
| 无响应 > 30 天 | 关闭自己的 PR，标记"未收录"，不追催 |
| 维护者要求补充截图/演示 | 附 `preview.png`（仓库已有），24 小时内回复 |
| 收到负面反馈 | 感谢 + 改进产品，不辩论、不刷屏解释 |

---

## 3. GitHub Discussion / Issue 引流

### 3.1 开启 Discussions

**网页路径（需真人登录）**：仓库 → **Settings** → 向下找到 **Features** → 勾选 **Discussions** → Save。

**API 方式（需 admin + `repo` 权限的 token）**：

```bash
# 开启 Discussions（PATCH 仓库本身，这里 PATCH 是正确的）
gh api -X PATCH repos/Fnhiq23/gitwrapped \
  -f has_discussions=true

# 验证
gh api repos/Fnhiq23/gitwrapped --jq '.has_discussions'
```

> 若返回 `403`，说明 token 缺少仓库 admin 权限——这是**真人动作**，请用浏览器完成，不要共享或借用他人 token。

### 3.2 分类设计（建议 4 个）

| 分类名 | Emoji | 用途 | 是否可问答 |
|---|---|---|---|
| Announcements | 📢 | 置顶帖、版本更新、活动公告 | 否（仅维护者发帖） |
| Show and tell | 🎉 | 用户晒自己的卡片（UGC 主入口） | 否 |
| Q&A | 🙏 | 使用问题、API 限流疑问 | 是（可标记答案） |
| Ideas | 💡 | 新主题、新统计维度建议 | 是 |

创建分类的 GraphQL 命令（需 `write:discussion` 权限）：

```bash
REPO_ID=$(gh api repos/Fnhiq23/gitwrapped --jq .node_id)

gh api graphql -f query='
mutation($repoId:ID!){
  createDiscussionCategory(input:{
    repositoryId:$repoId,
    name:"Show and tell",
    emoji:"🎉",
    description:"Share the card you generated with GitWrapped"
  }){ category { id name } }
}' -f repoId="$REPO_ID"
```

> 其余 3 个分类把 `name`、`emoji`、`description` 替换后重复执行。**网页端操作更简单**：Settings → Discussions → Categories → New category。

### 3.3 置顶帖模板（3 篇，发在 Announcements）

> 发帖路径：Discussions → New discussion → 选 **Announcements** → 发布后右上角 `...` → **Pin discussion**。置顶需真人浏览器操作。

**置顶帖 1：欢迎 + 使用入口**

```markdown
# Welcome to GitWrapped 👋

GitWrapped turns your last 90 days of public GitHub activity into a
shareable 1080×1350 PNG card — no login, no backend, no data stored.

▶ Generate yours: https://fnhiq23.github.io/gitwrapped/
📖 Source (MIT): https://github.com/Fnhiq23/gitwrapped

**Start here:** go to **Show and tell** and share the card you made.
Seeing other people's cards is the fastest way to get inspired.

Rules: be kind, only share cards you generated yourself, and keep
discussions on topic. Questions? Use **Q&A**. Ideas? Use **Ideas**.
```

**置顶帖 2：Show and tell 引导（UGC 核心）**

```markdown
# Show us your card 🎉

Got your card? Paste it here! A good post includes:

1. Your card (PNG), or a link to it
2. The 90-day numbers you got (commits / repos / active days / streak)
3. Which theme you picked (Aurora / Cyber / Sunset / Mono)

We occasionally feature community cards in the online gallery:
https://fnhiq23.github.io/gitwrapped/gallery.html

By posting here you agree that your card may be displayed in the gallery
with credit to your GitHub username. If you'd rather not be featured,
just say so in your post.
```

**置顶帖 3：贡献与变现说明（透明化，提升信任）**

```markdown
# Open source, and how this project is funded

GitWrapped is MIT licensed. You can fork it, self-host it, and modify it
— see DEPLOY.md in the repo.

The only funding is an optional one-time $5 "remove watermark" payment
via PayPal. There is no subscription, no ads, and no tracking of your data.
Free cards always keep the watermark and a link back to the site.

Want to help? Good first issues: more themes, more languages, accessibility,
and better sampling for users with 300+ commits. PRs welcome.
```

### 3.4 Issue 模板：引导用户分享卡片（UGC 飞轮）

在仓库根目录创建 `.github/ISSUE_TEMPLATE/share-your-card.yml`（内容为文档，需真人把文件写入仓库）：

```yaml
name: 📸 晒出我的 GitWrapped 卡片
description: 分享你生成的卡片，帮助我们做社区画廊
title: "[Card] "
labels: ["show-and-tell"]
body:
  - type: markdown
    attributes:
      value: |
        谢谢分享！你的卡片可能会被加入[在线画廊](https://fnhiq23.github.io/gitwrapped/gallery.html)。
        请只分享你自己生成的卡片。
  - type: input
    id: username
    attributes:
      label: GitHub 用户名
      description: 卡片是基于哪个公开账号生成的？
      placeholder: octocat
    validations:
      required: false
  - type: dropdown
    id: theme
    attributes:
      label: 选择的主题
      options:
        - Aurora
        - Cyber
        - Sunset
        - Mono
    validations:
      required: false
  - type: input
    id: image
    attributes:
      label: 卡片图片地址
      description: 可直接粘贴图片（拖拽上传），或给出公开图床链接
      placeholder: https://...
    validations:
      required: true
  - type: textarea
    id: numbers
    attributes:
      label: 你的 90 天数据
      placeholder: "312 commits · 14 repos · 67 active days · 9-day streak"
    validations:
      required: false
  - type: checkboxes
    id: consent
    attributes:
      label: 授权
      options:
        - label: 我同意这张卡片（含我的用户名）被展示在公开画廊中
          required: true
```

写入命令（在仓库根目录执行；这是给创始人的操作，本方案未执行）：

```bash
mkdir -p .github/ISSUE_TEMPLATE
cat > .github/ISSUE_TEMPLATE/share-your-card.yml <<'EOF'
# 将上面 YAML 内容粘贴到这里
EOF
git add .github/ISSUE_TEMPLATE/share-your-card.yml
git commit -m "docs: add UGC card-sharing issue template"
git push
```

同时在 `README.md` 的"开源与贡献"段落加一行：

```markdown
- **晒出你的卡片**：在 [Discussions → Show and tell](https://github.com/Fnhiq23/gitwrapped/discussions) 发帖，
  或用 [issue 模板](https://github.com/Fnhiq23/gitwrapped/issues/new?template=share-your-card.yml)
  分享，有机会出现在[在线画廊](https://fnhiq23.github.io/gitwrapped/gallery.html)。
```

### 3.5 UGC 回流闭环

| 环节 | 动作 | 自动化程度 |
|---|---|---|
| 用户生成卡片 | 站点下载 PNG，水印带网址 | ✅ 已自动 |
| 用户分享 | Discussion / issue 模板 | ⏳ 需模板上线 |
| 人工筛选 | 每天花 2 分钟看新帖，打 `featured` 标签 | 🔴 需真人 |
| 进入画廊 | 把图片加入 `gallery.html` 数据数组 | ✅ 可 AI 改文件，真人 commit |
| 反哺 SEO | 画廊页被搜索引擎收录，新用户看到社交证明 | ✅ 自动 |

---

## 4. GitHub Profile README 引流

### 4.1 正确做法（关于 `Fnhiq23/Fnhiq23` 失败的原因）

**GitHub Profile README 的唯一正确形式**：在**个人账号**（不是 Organization）下创建一个**与登录名完全一致**的**公开**仓库，仓库根目录含 `README.md`。对本项目即：

```
https://github.com/Fnhiq23/Fnhiq23   ← 注意：不是 Fnhiq23/Fnhiq23.github.io
```

创建时勾选 **"This repository is my profile README"**（GitHub 会自动填好仓库名并添加 README.md）。

#### 失败原因排查表

| 可能的失败原因 | 症状 | 修正 |
|---|---|---|
| 建成了 `Fnhiq23/Fnhiq23.github.io` | 仓库存在但个人主页不显示 README | 那是 Pages 仓库；另建 `Fnhiq23/Fnhiq23` |
| 仓库名带了后缀/连字符/空格 | 个人主页无 README 区块 | 必须与 login **精确一致**（大小写不敏感） |
| 建成 Organization 仓库 | 个人主页无变化 | 必须在 **user** 账号下创建 |
| 仓库设为 Private | 公开访问 404 | 改为 Public |
| 根目录没有 `README.md` | 仓库存在但主页空白 | 根目录新建 `README.md`（不是 `docs/`） |
| 文件名为大写/其他扩展名 | 不渲染 | GitHub 识别 `README.md`（大小写容错有限，用标准写法） |
| 未登录或 token 权限不足 | 创建 API 返回 403/422 | 用真人浏览器，或带 `repo` 权限的 PAT |
| 同名仓库已存在但被改名/转移 | 报 "name already taken" | 检查 `gh repo list Fnhiq23 --limit 100` |

### 4.2 创建命令（需真人 PAT，一次性）

```bash
# 方式 A：gh CLI（需 gh auth login 或 GH_TOKEN）
gh repo create Fnhiq23/Fnhiq23 \
  --public \
  --description "GitHub profile of Fnhiq23 — builder of GitWrapped" \
  --clone

# 方式 B：网页（最稳，尤其当 CLI 报 422）
# https://github.com/new → Repository name 填 Fnhiq23 → 勾选
# "This repository is my profile README" → Create repository
```

> **注意**：`gh repo create` 的 `--clone` 会克隆到本地；若只想在远端创建，去掉 `--clone`。若提示仓库已存在，先 `gh repo view Fnhiq23/Fnhiq23` 确认现状，**不要删除已有仓库**。

### 4.3 Profile README 内容模板

```markdown
<div align="center">

# 👋 Hi, I'm Fnhiq23

I build small, zero-backend tools for developers.

[![GitWrapped](https://img.shields.io/badge/GitWrapped-90%20days%20%E2%86%92%20a%20card-6C5CE7)](https://fnhiq23.github.io/gitwrapped/)
[![Open source](https://img.shields.io/badge/license-MIT-yellow.svg)](https://github.com/Fnhiq23/gitwrapped)
[![Live demo](https://img.shields.io/badge/demo-Live-brightgreen.svg)](https://fnhiq23.github.io/gitwrapped/)

**🔥 GitWrapped** — Turn your last 90 days of public GitHub activity
into a shareable 1080×1350 PNG card. No login, no backend, no data stored.

👉 **[Generate your card →](https://fnhiq23.github.io/gitwrapped/)**

<img src="https://fnhiq23.github.io/gitwrapped/preview.png" width="520" alt="GitWrapped preview card">

[Star on GitHub ⭐](https://github.com/Fnhiq23/gitwrapped) ·
[Read the docs](https://github.com/Fnhiq23/gitwrapped#readme)

</div>

---

### Currently building

- 🧩 **GitWrapped** — MIT-licensed, pure front-end GitHub activity card generator
- 📚 Writing about zero-cost, zero-backend product building

### Let's connect

- GitHub: [@Fnhiq23](https://github.com/Fnhiq23)
- Issues & ideas: [open an issue](https://github.com/Fnhiq23/gitwrapped/issues)
```

**写作原则**：

| 要做 | 不要做 |
|---|---|
| 一段真实自我介绍 + 一个主打项目 | 堆砌 10 个项目的营销文案 |
| 一张预览图 + 一个 CTA 链接 | 放 PayPal 收款链接（易被举报 spam） |
| 用 badge 展示 MIT / Live demo | 写" fastest / best / #1"等夸大词 |
| 链接到 repo 与在线版 | 放自动 star 请求脚本或刷量话术 |

### 4.4 合规提醒

GitHub 对 Profile README 有内容政策：不得包含仇恨、色情、欺诈、虚假信息、垃圾营销。上述模板只展示真实项目与真实链接，合规。**不要在 profile README 里请求他人 star 或提供金钱换 star**——这属于操纵信号，违反 ToS。

---

## 5. 可执行的 gh CLI 命令清单

### 5.1 凭据准备（真人 / 短期 token）

| 方式 | 命令 | 是否需真人 | 说明 |
|---|---|---|---|
| 交互式登录 | `gh auth login` | 🔴 是（浏览器） | 首次配置最省事；Token 类型选 HTTPS |
| 短期 fine-grained PAT | 在 GitHub Settings → Developer settings → Fine-grained tokens 生成，设置过期时间 ≤ 90 天，只勾选目标仓库权限 | 🔴 是（网页生成一次） | **推荐**：权限最小、可过期、可撤销 |
| 用 token 登录 | `printf '%s' "$GH_TOKEN" \| gh auth login --with-token`（表格转义，实际为管道符） | 🟡 半自动 | token 从环境变量读入，不要硬编码进脚本 |
| CI / 脚本 | `export GH_TOKEN=...`（仅在 shell 会话中） | 🟡 环境注入 | 禁止写进仓库文件 |

用 token 登录的实际命令（上表 `\|` 仅为 markdown 表格转义，复制时用这一行）：

```bash
printf '%s' "$GH_TOKEN" | gh auth login --with-token
```

**Fine-grained PAT 建议权限**（只勾必要的）：

| 权限项 | 级别 | 用途 |
|---|---|---|
| Contents | Read and write | 提交 issue 模板 / README |
| Issues | Read and write | 管理 issue 模板 |
| Discussions | Read and write | 开启/发帖/置顶 |
| Metadata | Read-only（自动包含） | 读取仓库信息 |

> Classic PAT 若使用，勾选 `repo`、`public_repo`、`write:discussion`；同样设置短期过期并在用完后删除。

### 5.2 命令总表

> 标注说明：🟢 = 只读/本地，可自动；🟡 = 需 token 但可脚本执行；🔴 = 需真人浏览器/身份。

| # | 命令 | 作用 | 凭据 |
|---:|---|---|---|
| 1 | `gh auth status` | 检查登录状态 | 🟢 |
| 2 | `gh api repos/Fnhiq23/gitwrapped/topics --jq '.names[]'` | 读当前 topics | 🟢 |
| 3 | `gh repo edit Fnhiq23/gitwrapped --add-topic github-wrapped` | 加单个 topic | 🟡 PAT（write） |
| 4 | `gh api -X PUT repos/Fnhiq23/gitwrapped/topics --input topics.json` | 全量写 topics | 🟡 PAT（write） |
| 5 | `gh api -X PATCH repos/Fnhiq23/gitwrapped -f has_discussions=true` | 开启 Discussions | 🟡 PAT（admin） |
| 6 | `gh api graphql -f query='...createDiscussionCategory...'` | 建讨论分类 | 🟡 PAT（`write:discussion`） |
| 7 | `gh api repos/Fnhiq23/gitwrapped/discussions --jq '.[].title'` | 列讨论（找 node_id） | 🟢 |
| 8 | `gh api graphql -f query='...pinDiscussion...'` | 置顶讨论 | 🟡 PAT（`write:discussion`） |
| 9 | `gh repo create Fnhiq23/Fnhiq23 --public` | 建 Profile README 仓库 | 🔴 真人/一次性 |
| 10 | `gh api repos/<owner>/<list>/pulls?state=closed...` | 核实 awesome 是否收 PR | 🟢 |
| 11 | `gh pr create --repo <owner>/<list> --title ... --body-file ...` | 提交 awesome PR | 🔴 真人账号 |
| 12 | `gh issue list --repo Fnhiq23/gitwrapped --label show-and-tell` | 收集 UGC 卡片 | 🟢 |
| 13 | `gh repo view Fnhiq23/gitwrapped --json stargazerCount,forkCount` | 看增长数据 | 🟢 |
| 14 | `gh api rate_limit --jq '.resources.core'` | 查 API 余量 | 🟢 |

### 5.3 分阶段执行脚本

**阶段 1：只读核实（无需 token，可立即跑）**

```bash
#!/usr/bin/env bash
set -euo pipefail
REPO=Fnhiq23/gitwrapped

echo "== 当前 topics =="
gh api "repos/$REPO/topics" --jq '.names[]' | sort

echo "== 仓库状态 =="
gh api "repos/$REPO" --jq '{has_discussions,stargazers_count,forks_count,open_issues_count,pushed_at}'

echo "== Profile 仓库是否已存在 =="
gh api "repos/Fnhiq23/Fnhiq23" --jq '{full_name,private}' 2>/dev/null || echo "尚未创建（需真人建仓）"

echo "== API 余量 =="
gh api rate_limit --jq '.resources.core'
```

**阶段 2：自动写入（需已认证 token 且拥有写权限）**

```bash
#!/usr/bin/env bash
set -euo pipefail
REPO=Fnhiq23/gitwrapped

# 补齐 topics（逐个追加，安全可重跑）
for t in github-wrapped year-in-review contribution-graph visualization html css frontend api png-generator; do
  gh repo edit "$REPO" --add-topic "$t"
done

# 开启 Discussions
gh api -X PATCH "repos/$REPO" -f has_discussions=true

# 验证
gh api "repos/$REPO/topics" --jq '.names[]' | sort
gh api "repos/$REPO" --jq '.has_discussions'
```

**阶段 3：真人动作（脚本只生成文件，不代发）**

```bash
# 生成 PR 描述文件供真人复制（示例：AntBranch/awesome-github）
cat > /tmp/pr-awesome-github.md <<'EOF'
Hi maintainers,

I'd like to suggest adding GitWrapped (https://github.com/Fnhiq23/gitwrapped)
to your list. It is a GitHub-native tool built on the public REST API that
visualises a user's 90-day contribution history as a shareable PNG card.

[按 2.3 模板补全后再提交]

Thanks for curating this list.
EOF

echo "PR 草稿已生成：/tmp/pr-awesome-github.md —— 请真人检查后手动提交"
```

### 5.4 验证与回滚

```bash
# topics 回滚（单个）
gh repo edit Fnhiq23/gitwrapped --remove-topic <topic-name>

# Discussions 回滚（谨慎；会丢失讨论内容，需真人确认）
# gh api -X PATCH repos/Fnhiq23/gitwrapped -f has_discussions=false

# 确认没有误改仓库其他设置
gh api repos/Fnhiq23/gitwrapped --jq '{name,description,homepage,private,has_issues,has_wiki,has_discussions}'
```

---

## 6. Star / Fork 增长的真实打法

### 6.1 明确不刷（红线复述）

| 做法 | 为什么不做 |
|---|---|
| 买 star / 互刷群 / 脚本轮号 | 违反 GitHub ToS；虚假 star 不带来真实用户、画廊投稿或付款 |
| 用多个 PAT 轮换绕过限流 | 违反 API 条款；token 会被吊销 |
| 在 awesome PR 里塞多个项目 | 被判定 spam，连累账号 |
| 给每个新仓库自动 star 求回赞 | 低质信号，维护者一眼识破 |

> **核心判断**：$5 去水印的转化依赖于"真实用户看到卡片 → 想去掉水印"。刷来的 star 永远不会生成卡片，也就永远不会付款。**刷量是负 ROI 且违法合规风险极高。**

### 6.2 真实杠杆表

| 杠杆 | 具体动作 | 预期效果 | 自动化 | 归属 |
|---|---|---|---|---|
| Topics 发现页 | 补满 20 个精准词（第 1 节） | 进入 topic 浏览与"相似仓库" | 🟡 可脚本 | 已落地 12 |
| Awesome List | 首批 5 个 A 级列表 PR（第 2 节） | 长期稳定的高意图流量 | 🔴 真人 PR | 待执行 |
| dev.to 文章 | 用 `tools/publish.py` 发 5 篇已备好文章（`archive/COPY-34-articles.md`） | 技术读者 → 仓库 star + 在线版访问 | 🟡 脚本+真人 Key | 已有工具 |
| Discussions UGC | 置顶帖 + issue 模板 + 画廊回流 | 社交证明，降低新用户门槛 | 🔴 置顶需真人 | 待执行 |
| Profile README | `Fnhiq23/Fnhiq23` 展示主打项目 | 每个访问你主页的人看到 CTA | 🔴 一次性建仓 | 待执行 |
| 真实贡献 | 给相关开源项目提有价值的 PR/issue | 维护者注意到你，反向关注项目 | 🔴 真人 | 长期 |
| SEO 长尾 | `seo/` 6 页 + `llms.txt` | 被动搜索流量 | ✅ 已自动 | 已落地 |
| 画廊 | 收集社区卡片并展示 | 转化与信任 | 🟡 半自动 | 已落地 |

### 6.3 30 天真实增长节奏

| 周次 | 动作 | 产出目标 |
|---|---|---|
| 第 1 周 | 补齐 topics；开启 Discussions；建 Profile 仓库；发 2 篇 dev.to | 20 topics / 3 置顶帖 / 1 profile README |
| 第 2 周 | 投 5 个 A 级 awesome PR；上线 UGC issue 模板 | 5 个 PR（不催） |
| 第 3 周 | 发 3 篇 dev.to；处理 Discussion 与 issue 中的卡片投稿 | 10+ UGC 卡片，画廊更新 |
| 第 4 周 | 再投 5 个 B 级 awesome PR；复盘 GitHub Insights 流量来源 | 来源数据报告，调整词表 |

### 6.4 度量（只看真实指标）

```bash
# Star / Fork 趋势（只读）
gh api repos/Fnhiq23/gitwrapped --jq '{stars:.stargazers_count,forks:.forks_count}'

# 仓库访问来源（GitHub Insights 网页，需真人查看）
# https://github.com/Fnhiq23/gitwrapped/graphs/traffic
```

| 指标 | 看什么 | 不看什么 |
|---|---|---|
| Stars | 真实增长曲线、来自 awesome 的突然提升 | 单日暴增（可能是刷量痕迹） |
| Referrers | `dev.to`、`github.com/topics/*`、awesome 列表 | 无来源的"直接访问"暴增 |
| UGC | Discussion 帖数、issue 模板提交数 | 自己发的帖子数 |
| 转化 | 去水印付款笔数 | 页面停留时长等虚荣指标 |

---

## 7. 真人 / 凭据边界清单

| 动作 | 能否全自动 | 卡点 | 解决 |
|---|---|---|---|
| 读取/修改 topics | 🟡 能（需 write token） | token 权限 | 短期 fine-grained PAT |
| 开启 Discussions | 🟡 能（需 admin token） | admin 权限 | 真人网页兜底 |
| 建讨论分类/置顶帖 | 🟡 能（GraphQL） | `write:discussion` | 短期 PAT；置顶可网页 |
| 写 issue 模板文件 | 🟡 能（需 Contents write） | token + commit 身份 | 真人 commit 更稳 |
| 建 Profile README 仓库 | 🔴 不能 | 需真人账号所有权 | 一次性网页操作 |
| 提交 awesome PR | 🔴 不能 | 需真人身份与礼貌沟通 | 真人逐条提交 |
| 发 dev.to 文章 | 🟡 半自动 | dev.to API Key | 密钥走环境变量 |
| 收 PayPal 款 | 🔴 不能 | 真人账户与提现 | 创始人本人 |
| 查 GitHub Insights | 🔴 网页 | 需登录 | 真人浏览器 |
| 刷 star / 刷 fork | 🚫 禁止 | 违反 ToS | **不做，无许可** |

**给创始人的 5 分钟真人清单**：

1. 生成 fine-grained PAT（≤90 天过期，只选 GitWrapped 仓库的 Contents/Issues/Discussions 权限）
2. `gh auth login --with-token`（token 只存环境变量，不进文件）
3. 浏览器建 `Fnhiq23/Fnhiq23` profile 仓库（一次性）
4. 浏览器开启 Discussions + 置顶 3 帖
5. 检查 5 个 A 级 awesome 列表的 CONTRIBUTING，用真人账号提交 PR

---

## 8. 核实记录与来源

| 数据 | 核实方式 | 时间 | 结果 |
|---|---|---|---|
| 当前 12 个 topics | `GET /repos/Fnhiq23/gitwrapped/topics` | 2026-11-28 | 确认存在 |
| `wrapped` topic 竞品 | `github.com/topics/wrapped` 页面 | 2026-11-28 | 20+ 同类项目，标签规律已提取 |
| 20 个 awesome 列表 | `sindresorhus/awesome` README（606 个链接）+ Search API | 2026-11-28 | 全部为真实仓库；2 项活跃度未核实 |
| 14 个列表活跃度 | `GET /repos/{owner}/{repo}` | 2026-11-28 | stars / pushed_at 见 2.1 表 |
| API 端点修正 | GitHub REST 文档常识 + 实测 | 2026-11-28 | topics 用 `PUT /repos/{owner}/{repo}/topics`，非 `PATCH /repos/{owner}/{repo}` |

**主要来源**：

- https://github.com/Fnhiq23/gitwrapped
- https://fnhiq23.github.io/gitwrapped/
- https://github.com/topics/wrapped
- https://github.com/sindresorhus/awesome （awesome 列表权威索引）
- https://docs.github.com/en/rest/repos/repos#update-a-repository
- https://docs.github.com/en/rest/repos/repos#replace-all-repository-topics

> **免责与边界**：本方案仅含合规增长建议。所有需要真人身份或凭据的动作已明确标注；**不提供、不鼓励、不协助任何形式的刷量、批量注册、冒名投稿或规避平台限制**。任何执行前请自行复核 GitHub 当前条款与目标列表规则。
