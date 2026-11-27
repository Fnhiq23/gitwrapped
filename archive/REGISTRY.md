# GitWrapped · 产物档案（REGISTRY）

> 所有产物统一编号，集中建档。编号规则：`GW-YYYY-NNN-类型`
> - `GW` = GitWrapped
> - `YYYY` = 生成年份
> - `NNN` = 三位流水号（全局递增，不复用）
> - `类型` = 两到四位英文缩写（见下方类型表）
>
> 每个产物一条记录，含：编号 / 名称 / 类型 / 状态 / 路径或链接 / 生成时间 / 负责人 / 备注。
> 状态：`DRAFT`（草稿）→ `ACTIVE`（可用）→ `PUBLISHED`（已发布）→ `ARCHIVED`（归档）。

---

## 类型代码表

| 代码 | 含义 |
|---|---|
| `WEB` | 网页 / 前端产物 |
| `DOC` | 文档 / 指南 / 手册 |
| `CMP` | 营销 / 发布文案 |
| `CFG` | 配置 / 部署脚本 |
| `BRD` | 品牌资产（logo/favicon/图片） |
| `RPT` | 报告 / 分析 / 调研 |
| `TASK` | 任务 / 作战计划 |

---

## 主档案表

| 编号 | 名称 | 类型 | 状态 | 路径 / 链接 | 生成时间 | 负责人 | 备注 |
|---|---|---|---|---|---|---|---|
| GW-2026-001-WEB | 核心产品 index.html | WEB | PUBLISHED | `index.html` · [线上](https://aa199405c86db004c.app.workbuddy.host/?sharecode=CPC7U5NIYZ) | 2026-11-27 | AI | 纯前端生成卡片 |
| GW-2026-002-WEB | 数据逻辑 js/app.js | WEB | PUBLISHED | `js/app.js` | 2026-11-27 | AI | Search API 取精确 commit；零人工履约 |
| GW-2026-003-BRD | 品牌图标 favicon.svg | BRD | PUBLISHED | `favicon.svg` | 2026-11-28 | AI-Agent | 渐变方块 + git 分支 |
| GW-2026-004-WEB | 社区画廊页 | WEB | PUBLISHED | `gallery.html` + `css/gallery.css` + `js/gallery.js` | 2026-11-28 | AI-Agent | 8 张示例卡 + 灯箱 |
| GW-2026-005-DOC | 部署指南 | DOC | ACTIVE | `DEPLOY.md` | 2026-11-28 | AI-Agent | GitHub Pages / CF / Vercel |
| GW-2026-006-DOC | 增长作战包 | DOC | ACTIVE | `GROWTH.md` | 2026-11-28 | AI-Agent | Reddit/HN/LinkedIn + 30 天日历 |
| GW-2026-007-CMP | 发布文案包 | CMP | ACTIVE | `LAUNCH.md` | 2026-11-28 | AI-Agent | PH / X / IH |
| GW-2026-008-DOC | README | DOC | ACTIVE | `README.md` | 2026-11-28 | AI | 产品说明 + 收款配置 |
| GW-2026-009-CFG | 部署脚本 | CFG | ACTIVE | `scripts/deploy-github-pages.sh` | 2026-11-28 | AI-Agent | gh CLI 一键部署 |
| GW-2026-010-CFG | 域名模板 | CFG | DRAFT | `CNAME.example` | 2026-11-28 | AI-Agent | 改为 CNAME 即用 |
| GW-2026-011-BRD | 产品预览图 | BRD | PUBLISHED | `preview.png` | 2026-11-28 | AI | 端到端测试截图 |
| GW-2026-012-DOC | 创始人控制台 | DOC | ACTIVE | `FOUNDER.md` | 2026-11-28 | AI | 真人动作清单 |
| GW-2026-013-DOC | 产物档案 | DOC | ACTIVE | `archive/REGISTRY.md` | 2026-11-28 | AI | 本文件 |
| GW-2026-014-RPT | 线上部署验证报告 | RPT | ACTIVE | `archive/REP-014-live-deploy.md` | 2026-11-28 | AI | 真实浏览器端到端 |
| GW-2026-015-CMP | 分发资产包 | CMP | ACTIVE | `archive/DIST-15-assets.md` | 2026-11-28 | AI-Agent | UTM链接/推文变体/PH图规格/发布节奏 |
| GW-2026-016-RPT | 免登录流量实验清单 | RPT | ACTIVE | `archive/GROWTH-16-noauth.md` | 2026-11-28 | AI-Agent | 10目录站/GitHub引流/嵌入组件/20长尾词 |
| GW-2026-017-CFG | UTM 来源追踪 | CFG | ACTIVE | `js/app.js`（内嵌） | 2026-11-28 | AI | localStorage 记录 utm_source/ref |
| GW-2026-018-WEB | SEO/GEO 流量基建 | WEB | ACTIVE | `sitemap.xml` + `robots.txt` + `llms.txt` + 两页 JSON-LD | 2026-11-28 | AI-Agent | 结构化数据/站点地图/AI引擎说明 |
| GW-2026-019-CFG | 可嵌入增长组件 | CFG | ACTIVE | `embed.html` + `embed.js` | 2026-11-28 | AI | 一行代码分发，ref 归因，async 降级已测 |
| GW-2026-020-CFG | 限流错误提示优化 | CFG | ACTIVE | `js/app.js` | 2026-11-28 | AI | Search API 限流时给出明确重试提示 |
| GW-2026-021-CFG | GitHub Pages 正式上线 | CFG | PUBLISHED | `https://fnhiq23.github.io/gitwrapped/` | 2026-11-28 | 创始人+AI | 仓库 Fnhiq23/gitwrapped，全部链接换永久域名，去掉 sharecode |
| GW-2026-022-CFG | 邮箱验证码抓取工具 | CFG | ACTIVE | `tools/mail_otp.py` | 2026-11-28 | AI | IMAP 读 80306495@qq.com 验证码，授权码走环境变量，已实测 |
| GW-2026-023-RPT | 目录站自动提交可行性探测 | RPT | ACTIVE | `archive/REP-023-dir-probe.md` | 2026-11-28 | AI | BetaList有官方Agent API，但需自有域名 |
| GW-2026-024-CFG | 开源改造（MIT） | CFG | PUBLISHED | `LICENSE` + `README.md` | 2026-11-28 | 创始人+AI | MIT协议、badge、在线版引流、贡献引导 |
| GW-2026-025-CMP | GitHub 生态引流 | CMP | PUBLISHED | `Fnhiq23/agi-engine-v2` + `agi-engine-v3` README | 2026-11-28 | AI | 两仓库 README 底部加 GitWrapped 引流区块 |
| GW-2026-026-RPT | 竞品与机会侦察 | RPT | ACTIVE | `archive/INTEL-26-competitors.md` | 2026-11-28 | 猎鹰·竞争情报 | 15+竞品对比，$19买断竞品验证$5合理；年度窗口已开 |
| GW-2026-027-RPT | 转化漏斗优化 | RPT | ACTIVE | `archive/CRO-27-funnel.md` | 2026-11-28 | 火种·转化优化 | 11条优化+诚信制方案+3组A/B；P0-1已落地 |
| GW-2026-028-RPT | SEO 被动流量矩阵 | RPT | ACTIVE | `seo/` 6页 + `archive/SEO-28-matrix.md` + `sitemap.xml` | 2026-11-28 | 基石·SEO矩阵 | 6长尾落地页(4英1中1双语)，JSON-LD/XML校验通过 |
| GW-2026-029-CMP | 发布弹药包（第2波） | CMP | ACTIVE | `archive/AMMO-29-kit.md` | 2026-11-28 | 信使·发布弹药 | 5推文+ShowHN+10质疑回复+5故事+10pitch+30天日历 |
| GW-2026-030-RPT | 零后端数据仪表盘 | RPT | ACTIVE | `dashboard.html` + `archive/ANALYTICS-30-dashboard.md` | 2026-11-28 | 账房·数据洞察 | 来源饼图/趋势/漏斗/KPI/CSV导出/URL导入 |
| GW-2026-031-RPT | 变现组合设计 | RPT | ACTIVE | `archive/MONEY-31-monetization.md` | 2026-11-28 | 金库·变现策略 | 三方案+零后端付费设计+最快见钱路径 |
| GW-2026-032-RPT | 六专员验收+CRO落地执行 | RPT | ACTIVE | `archive/EXEC-32-cro-ship.md` | 2026-11-28 | 创始人+AI | CRO改造端到端9/9PASS；修复2个真实bug；收入工具修复 |

---

## 编号分配规则

1. 新产物生成前，先在本表末尾按流水号 +1 登记（占位 `DRAFT`），完成后更新状态。
2. 路径填相对 `/workspace/gitwrapped` 的路径；线上产物填完整 URL。
3. 一个产物含多文件时，路径用 `+` 连接，或写主入口文件。
4. 负责人：任务创建者（AI / 某个 AI-Agent / 创始人）。
5. 归档不删记录，只把状态改为 `ARCHIVED`。

---

## 当前流水号

**下一个可用编号：`GW-2026-033`**
（注：015=分发资产 · 016=免登录清单 · 017=UTM追踪 · 018=SEO基建 · 019=嵌入组件 · 020=限流提示 · 021=GitHub Pages上线 · 022=邮箱验证码工具 · 023=目录站探测 · 024=MIT开源 · 025=GitHub生态引流 · 026=竞品情报 · 027=转化漏斗 · 028=SEO矩阵 · 029=发布弹药 · 030=数据仪表盘 · 031=变现策略 · 032=CRO落地执行+收入工具修复）
