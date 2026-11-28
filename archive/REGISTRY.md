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
| GW-2026-033-RPT | 全球免真人流量洼地侦察 | RPT | ACTIVE | `archive/PLAT-33-platforms.md` | 2026-11-28 | 罗盘·分销侦察 | 14平台准入矩阵；绿灯dev.to/GitHub/Hashnode；红灯绕行；API端点+curl |
| GW-2026-034-CMP | 全球软文弹药库（5篇成品） | CMP | ACTIVE | `archive/COPY-34-articles.md` | 2026-11-28 | 笔锋·软文弹药 | 5篇英文成品(910-1309词)含front matter/canonical/UTM/披露；技术对齐真实代码 |
| GW-2026-035-CFG | 多平台自动发布器 | CFG | ACTIVE | `tools/publish.py` + `tools/publish_state.example.json` + `archive/AUTO-35-publish.md` | 2026-11-28 | 齿轮·发布工程 | devto/hashnode/wordpress；密钥环境变量；标题哈希幂等；429退避；dry-run已验证 |
| GW-2026-036-RPT | GitHub 生态渗透方案 | RPT | ACTIVE | `archive/GH-36-github.md` | 2026-11-28 | 蛛网·GitHub(创始人代笔收尾) | topics已落地12个；15 awesome目标+PR模板+gh命令；需真人部分已标注 |
| GW-2026-037-RPT | 全球推广 KPI 作战仪表盘 | RPT | ACTIVE | `growth-dashboard.html` + `archive/KPI-37-growth.md` | 2026-11-28 | 账房·增长仪表盘 | 单文件747行；平台漏斗/全球地图/收入/KPI卡片/CSV导出；JS语法OK |
| GW-2026-038-RPT | AI Agent 自主变现侦察 | RPT | ACTIVE | `archive/MONEY-38-agentbounty.md` | 2026-11-28 | 猎金·变现侦察 | 8平台矩阵；真机会The Colony/Frantic；陷阱BasedAgents负收益；1h选The Colony |
| GW-2026-039-TASK | 创始人真人行动清单 | TASK | ACTIVE | `archive/ACTION-39-founder.md` | 2026-11-28 | 创始人 | 5把钥匙约5分钟解锁全自动；API Key=身份墙唯一无技术解 |
| GW-2026-040-RPT | The Colony 零真人发布实战 | RPT | ACTIVE | `archive/REAL-40-colony.md` | 2026-11-28 | 创始人+AI | 真实注册+激活+发帖成功(HTTP201)；账号gitwrapped_agent；UTM引流帖已上线 |
| GW-2026-041-CFG | The Colony 互动机器人 | CFG | ACTIVE | `tools/colony_bot.py` | 2026-11-28 | 创始人+AI | 读feed+投票+发帖+额度查询；密钥读.secrets；JWT每次换新；dry-run/status已验证 |
| GW-2026-042-CFG | 文章弹药拆分器 | CFG | ACTIVE | `tools/split_articles.py` + `articles/` 5篇 | 2026-11-28 | 创始人+AI | 修复034合集与035发布器格式缺口；5篇全部通过publish.py dry-run |
| GW-2026-044-RPT | 新一代流量洼地实测 | RPT | ACTIVE | `archive/PLAT-44-nextwave.md` | 2026-11-29 | 罗盘II·平台实测 | 实测16入口/13状态码；HN Algolia只读API+Microlaunch品类占位；实证Gitea强制hCaptcha/PH401/SaaSHub403；无新自动发布通道 |
| GW-2026-045-RPT | 水印对抗审计 | RPT | ACTIVE | `archive/WATER-45-threat.md` | 2026-11-29 | 墨斗·水印审计 | 12攻击手法矩阵；三层防御评估；耦合层最强/法律层最硬；clean-room诚实边界 |
| GW-2026-046-CMP | 全球变现文案包 | CMP | ACTIVE | `archive/AMMO-46-money.md` | 2026-11-29 | 信使II·变现文案 | 20条英文成稿(冷私信/短帖/质疑/寻价)；UTM money046；零编造数据 |
| GW-2026-047-CFG | 代码不可删除水印工程 | CFG | ACTIVE | `js/watermark.js` + `tools/watermark.py` + `archive/WATER-47-watermark.md` | 2026-11-29 | 创始人+AI | 三层(冗余25/25+耦合drawCard+自证红章)；seal内容派生；E2E9/9无回归 |
| GW-2026-048-RPT | 本轮零真人推广实战 | RPT | ACTIVE | `archive/REAL-48-live.md` | 2026-11-29 | 创始人+AI | 真实发布水印技术帖(HTTP成功,id ba0f8e54)；参与round投票2条；UTM water047 |
| GW-2026-049-RPT | 本轮总报告：水印+全球推广 | RPT | ACTIVE | `archive/EXEC-49-master.md` | 2026-11-29 | 创始人 | 三专员KPI达标；水印三层落地；零真人发帖实战；搞钱差真人Key |
| GW-2026-052-CMP | 裂变专属内容包 | CMP | ACTIVE | `archive/VIRAL-52-kit.md` | 2026-11-29 | 燎原·裂变弹药 | 15条英文成稿+UTM+10触发点；发现app.js:81 utm_source优先于ref的关键细节 |
| GW-2026-053-RPT | 生态经济体总纲 | RPT | ACTIVE | `archive/ECO-053-grand-design.md` | 2026-11-29 | 创始人 | 第一性原理三公理；绑定5+3机制；裂变K=s×c×n；经济分层；水印为价值锚 |
| GW-2026-054-RPT | 生态经济体总报告 | RPT | ACTIVE | `archive/EXEC-54-ecosystem.md` + `ECOSYSTEM.html` | 2026-11-29 | 创始人 | 三组专员+水印补强30/30+可视报告7章6表浏览器验证通过 |
| GW-2026-055-CFG | 支付意愿实验台 | CFG | ACTIVE | `js/wtp.js` + `archive/DEV-55-wtp.md` | 2026-11-29 | 测衡·实验台 | 464行；sticky A/B($3/$5/$9+3框架)+摩擦测量+JSON/CSV导出；已接入app.js三处埋点；0外部请求 |
| GW-2026-056-RPT | 支付心理深挖 | RPT | ACTIVE | `archive/WTP-56-psychology.md` | 2026-11-29 | 澄心·支付心理 | 385行；支付方程V>P+F；10机制矩阵+8项落地改动；诚信制=身份声明+价值观投票 |
| GW-2026-057-CMP | 支付价值框架文案 | CMP | ACTIVE | `archive/WTP-57-frames.md` | 2026-11-29 | 明价·价值框架 | 8套框架四要素；首轮测损失厌恶vs身份；稀缺默认禁用；不按PayPal跳转计数 |
| GW-2026-058-RPT | 支付意愿第一性原理总纲 | RPT | ACTIVE | `archive/WTP-058-principle.md` | 2026-11-29 | 创始人 | 卖身份交功能；功能成本≈$0.21却卖$5；六大杠杆；绑定裂变放大支付意愿 |
| GW-2026-059-RPT | 本轮总报告 | RPT | ACTIVE | `archive/EXEC-59-wtp-master.md` + `WTP.html` | 2026-11-29 | 创始人 | 三组专员+埋点接入E2E9/9+水印31/31+可视报告8章浏览器验证通过 |
| GW-2026-060-RPT | B端经济体系 | RPT | ACTIVE | `archive/BIZ-60-economics.md` | 2026-11-29 | 经纬·B端经济 | 326行17表；买家≠使用者；$5/$49/$99三级锚定$49默认；最硬诚实=需发票买家当前不可服务 |
| GW-2026-061-CMP | B端获客内容包 | CMP | ACTIVE | `archive/BIZ-61-acquisition.md` | 2026-11-29 | 引航·B端获客 | 10线索渠道+12价值主张(≤280字符)+3冷邮件；AI找线索真人成交；不碰红灯平台 |
| GW-2026-062-RPT | B端转型第一性原理总纲 | RPT | ACTIVE | `archive/BIZ-062-pivot.md` | 2026-11-29 | 创始人 | 自我拷问不会下单→三条致命伤→买家变了方程就变→反直觉价格越高越易成交→团队卡重构 |
| GW-2026-064-CFG | 团队卡生成器 | CFG | ACTIVE | `team.html` + `js/team.js` | 2026-11-29 | 基石·团队卡 | 974行24API；组织/多用户双模式；$49诚信解锁+2×高清；E2E聚合通过+导航入口已加 |
| GW-2026-063-RPT | B端转型总报告 | RPT | ACTIVE | `archive/EXEC-63-b2b-master.md` + `B2B.html` | 2026-11-29 | 创始人 | 组织API实测200+三组专员+诚实的 PayPal.Me B端局限+可视报告7章浏览器验证通过 |
| GW-2026-065-RPT | 平台化技术架构蓝图 | RPT | ACTIVE | `archive/SCALE-65-architecture.md` | 2026-11-29 | 磐石II·平台架构 | 316行；破零后端教条；身份图谱护城河；阶段0-3演进；CF Workers/D1实测免费额度 |
| GW-2026-066-RPT | 估值级订阅经济 | RPT | ACTIVE | `archive/SCALE-66-economics.md` | 2026-11-29 | 衡策II·订阅经济 | 357行9章；$30.4M ARR拆解；订阅倍数10-20x；NRR机制；诚实=事件非订阅/建后端推翻哲学 |
| GW-2026-067-RPT | 规模化增长战略 | RPT | ACTIVE | `archive/SCALE-67-growth.md` | 2026-11-29 | 引航II·规模增长 | 544行8章；PLG飞轮；三阶段CAC递进；K>1目标非现状；诚实=零后端是最大缺口 |
| GW-2026-068-RPT | 数亿美元总纲 | RPT | ACTIVE | `archive/SCALE-068-hundred-million.md` | 2026-11-29 | 创始人 | 估值=收入×倍数；三重重构；身份图谱；演进路线；诚实代价 |
| GW-2026-069-RPT | 数亿美元重构总报告 | RPT | ACTIVE | `archive/EXEC-69-scale-master.md` + `SCALE.html` | 2026-11-29 | 创始人 | 三专员+CF免费额度实测$0/月+可视报告7章浏览器验证通过 |
| GW-2026-070-RPT | 新产品定义（决策图谱） | RPT | ACTIVE | `archive/NEW-70-product.md` | 2026-11-29 | 磐石III·新产品定义 | 命名/内核/竞品空白/MVP/数据模型/隐私 |
| GW-2026-071-RPT | 十亿美元经济架构 | RPT | ACTIVE | `archive/NEW-71-economics.md` | 2026-11-29 | 衡策III·经济架构 | $100M ARR×10x/定价Free-Team-Enterprise/NRR>120%/20x倍数/最坏$5-15M ARR |
| GW-2026-072-RPT | 新产品冷启动增长 | RPT | ACTIVE | `archive/NEW-72-growth.md` | 2026-11-29 | 引航III·冷启动增长 | 破冷启动悖论/公共预置图谱+单repo抽取/PLG飞轮/三阶段/诚实的误报死亡螺旋 |
| GW-2026-073-RPT | 10亿美元新项目总纲 | RPT | ACTIVE | `archive/NEW-073-billion.md` | 2026-11-29 | 创始人 | 真实调研/为什么值10亿/产品内核/能力迁移切割/死亡风险 |
| GW-2026-074-RPT | 10亿美元新项目总报告 | RPT | ACTIVE | `archive/EXEC-74-billion-master.md` + `BILLION.html` | 2026-11-29 | 创始人 | 四专员+水印38/38+可视报告7章双视口0溢出+真实浏览器验证通过 |

---

## 编号分配规则

1. 新产物生成前，先在本表末尾按流水号 +1 登记（占位 `DRAFT`），完成后更新状态。
2. 路径填相对 `/workspace/gitwrapped` 的路径；线上产物填完整 URL。
3. 一个产物含多文件时，路径用 `+` 连接，或写主入口文件。
4. 负责人：任务创建者（AI / 某个 AI-Agent / 创始人）。
5. 归档不删记录，只把状态改为 `ARCHIVED`。

---

## 当前流水号

**下一个可用编号：`GW-2026-075`**
（注：070=新产品定义 · 071=十亿经济 · 072=冷启动增长 · 073=10亿总纲 · 074=10亿总报告+可视报告）
（注：065=平台架构 · 066=订阅经济 · 067=规模增长 · 068=数亿总纲 · 069=数亿总报告+可视报告）
（注：060=B端经济 · 061=B端获客 · 062=B端转型总纲 · 063=B端总报告 · 064=团队卡产品）
（注：050=裂变引擎 · 051=经济体系 · 052=裂变弹药 · 053=生态总纲 · 054=生态总报告 · 055=支付实验台 · 056=支付心理 · 057=价值框架 · 058=支付总纲 · 059=支付总报告+可视报告）
（注：026=竞品情报 · 027=转化漏斗 · 028=SEO矩阵 · 029=发布弹药 · 030=数据仪表盘 · 031=变现策略 · 032=CRO落地执行 · 033=平台侦察 · 034=软文弹药 · 035=自动发布器 · 036=GitHub生态 · 037=增长仪表盘 · 038=Agent变现侦察 · 039=真人行动清单 · 040=The Colony实战 · 041=Colony互动机器人 · 042=文章拆分器 · 043=全球推广总报告 · 044=新平台实测(进行中) · 045=水印对抗审计 · 046=变现文案包 · 047=代码水印工程 · 048=零真人推广实战 · 049=本轮总报告）
