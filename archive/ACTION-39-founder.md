# GW-2026-039-TASK · 创始人真人行动清单（自动化流水线的唯一钥匙）

> 编号：**GW-2026-039-TASK** ｜ 类型：TASK ｜ 状态：ACTIVE ｜ 生成：2026-11-28
> 负责人：创始人 ｜ 背景：六专员已建好全球推广弹药与自动化脚本，但实测确认所有平台 API Key 均未设置。

---

## 核心矛盾（第一性原理）

自动化能覆盖「通道」（API 发布、脚本、SEO、内容生产），但**覆盖不了「身份」**——平台要求账号持有者本人生成 API Key。这是 4 道墙（身份→通道→支付→信任）里唯一无法用技术绕过的一道，也是你（真人）唯一必须出手的地方。**每把钥匙 30 秒，拿到后其余全由 Agent 自动跑。**

---

## 今天必须做的 5 件事（按 ROI 排序）

| # | 动作 | 耗时 | 解锁什么 | 怎么做 |
|---|---|---|---|---|
| 1 | 生成 **dev.to API Key** | 30 秒 | 主战场自动化发布（政策明确允许 fully_autonomous） | 登录 dev.to → Settings → Extensions → DEV Community API Keys → 生成 → 存环境变量 `DEVTO_API_KEY` |
| 2 | 生成 **Hashnode PAT** + Publication ID | 1 分钟 | 第二发布渠道 | 登录 Hashnode → Settings → API Tokens → 生成 → `HASHNODE_TOKEN` + `HASHNODE_PUBLICATION_ID` |
| 3 | 用现有 PAT 确认仓库权限 | 30 秒 | GitHub 生态自动化（topics 已由 AI 加好） | PAT 勾 `repo` + `discussions` + `contents` 写权限，短期过期 |
| 4 | 设 **QQ 邮箱授权码**环境变量 | 30 秒 | 收入验收脚本 `verify_income.py` 能核对到账 | `export QQ_MAIL_AUTHCODE=...`（不硬编码） |
| 5 | 设 **PayPal 收款**为可提现状态 | 2 分钟 | 钱真正到账 | 确认 paypal.me/fnhiq23 账户已绑定银行卡/可提现 |

---

## 拿到钥匙后 Agent 能自动做的（无需你再出手）

- 用 `tools/publish.py` 每天定时把 5 篇成品文章发到 dev.to / Hashnode（幂等、限流自动退避、fully_autonomous 合规披露）。
- 自动维护 SEO 长尾页、sitemap、UTM 归因、增长仪表盘。
- 自动核验 PayPal 到账、写收入账本、更新 KPI。
- 自动执行 GitHub topics / awesome list PR 草稿（需真人的部分会标出来）。

---

## 明确不建议做的事（诚实边界）

- ❌ 买手机号/接码平台注册 Bluesky — 违规且封号风险。
- ❌ 刷 star / 刷票 / 撸羊毛 bounty（BasedAgents 那种负收益任务）— 违反 ToS。
- ❌ 绕过 Cloudflare Turnstile / reCAPTCHA — 不碰。
- ❌ 用一次性邮箱域名注册 — 被主流平台黑名单，用自建域名或直接真人邮箱。

---

## 一句话结论

**你出 5 把钥匙（约 5 分钟），Agent 出全部劳动。** 没有这 5 步，全球推广弹药只能停在仓库里；有了这 5 步，整条流水线当天开跑。
