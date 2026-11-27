# GW-2026-037-RPT · 全球推广 KPI 作战仪表盘说明

> 编号：**GW-2026-037-RPT** ｜ 类型：RPT ｜ 状态：ACTIVE ｜ 生成：2026-11-28
> 负责人：账房·全球增长仪表盘专员 ｜ 产物：`growth-dashboard.html`（单文件、纯静态、无 CDN）
> 一句话：把「全球推广 KPI」做成一屏作战视图，全部在本地浏览器计算，零后端、零上传。

---

## 0. 怎么用（30 秒）

1. 直接双击 `growth-dashboard.html` 用浏览器打开（本地 `file://` 即可，不依赖服务器）。
2. 打开即载入**示例数据**（带「填入真实数据」标签），所有图表都有内容。
3. 想换真实值，二选一：
   - 点「**读取本机真实数据**」：从同源 localStorage 读 `gw_visits` / `gw_funnel` / `gw_source` / `gw_unlocked` 折算；
   - 点「**复制示例 JSON**」→ 改真实值 → 粘贴回文本框 → 点「**导入 JSON**」。
4. 点「**导出 CSV**」留档（带 UTF-8 BOM，Excel 中文不乱码）。

> 与旧 `dashboard.html` 的差异：旧页只读 4 个键画饼图/漏斗/趋势；本页升级为全球推广作战视图，新增平台漏斗（含各环节转化率）、全球覆盖地图、收入进度、发布热力图、六专员 KPI 卡片、JSON 导入。两页互不修改、可并存。

---

## 1. KPI 定义与数据来源总表

| # | KPI | 定义 / 口径 | 数据来源（key / 脚本） | 真实值如何填 |
|---|---|---|---|---|
| 1 | **平台漏斗** | 入口平台访问 → 落地页访问（view）→ 生成卡片（generate-ok）→ 下载（download）→ 付款解锁（pay-confirm）；每层显示「占访问比」和「环节转化率」 | `gw_funnel`（`js/app.js:79-87` 的 `funnel()` 写入，步骤名见下）；`gw_visits`（`js/app.js:73`）；`gw_source`（`js/app.js:72`） | 同源打开点「读取本机真实数据」；或 JSON 里给 `funnel` / `sources` 填计数 |
| 2 | **全球覆盖地图** | 地区（北美/欧洲/亚太/其他）访问占比；气泡大小 = 占比 | 由 `sources`（UTM / ref）经页面内 `SOURCE_REGION` 映射聚合；示例用 `regions` 字段直接给定 | JSON 里给 `regions` 填 `{北美:n, 欧洲:n, 亚太:n, 其他:n}`，或由 `sources` 自动映射 |
| 3 | **收入追踪** | 累计收入 = 订单数 × 客单价 $5；订单数 = `pay-confirm` 次数；月目标默认 $100，显示进度环 + 进度条 | `gw_funnel` 的 `pay-confirm` 计数；`gw_unlocked`（`js/app.js:617`，本机诚信标记）；页面内 `revenue` 字段 | JSON 里给 `revenue:{orders,unitPrice,target}`；真实收入以 PayPal 后台为准 |
| 4 | **内容发布日历热力图** | 近 30 天 × 各平台（dev.to / Hashnode / GitHub / SEO长尾 / X社媒）每日发帖篇数，颜色越亮越多 | `gw_publish_log`（**尚未由产品写入**，见 §3）；JSON 的 `publishLog` 字段 | JSON 里给 `publishLog:[{date,platform,count},...]`，或写 `gw_publish_log` |
| 5 | **六专员 KPI 卡片** | 每人一个核心 KPI：当前值 / 目标值 / 完成度进度条 | JSON 的 `specialists` 字段；可选 `gw_kpi`（**尚未写入**） | JSON 里给 `specialists:[{name,role,kpi,current,target,unit},...]`；见 §4 目标表 |
| 6 | **数据导入导出** | 粘贴 JSON 本地计算；导出 CSV；全部数据只在本地浏览器 | 页面自身逻辑；`localStorage` 只读不上传 | 见 §2 / §5 |

> 漏斗步骤名（来自 `js/app.js`）：`view`（页面加载）、`submit`（提交用户名）、`generate-ok`（生成成功）、`download`（下载 PNG）、`pay-click`（点付款）、`pay-confirm`（确认付款）、`locked-theme-click`、`toast-upgrade`。本仪表盘主漏斗用前 5 个核心节点。

---

## 2. 本地数据键与脚本映射

| localStorage 键 | 写入方 | 形状 | 本仪表盘用途 |
|---|---|---|---|
| `gw_visits` | `js/app.js:73` | 数字字符串 | 兜底 `funnel.view`；只统计带 `utm_source`/`ref` 的访问 |
| `gw_source` | `js/app.js:72` | `{source, at}` | 最近一次来源；聚合 `sources` 与地区映射 |
| `gw_funnel` | `js/app.js:79-87` | `[{step, source, ts}]`（最多 200 条） | 漏斗计数、来源分布、订单数（`pay-confirm`） |
| `gw_unlocked` | `js/app.js:617` | `'1'` | `gw_funnel` 无记录时兜底 1 次解锁 |
| `gw_publish_log` | **无写入方，待补** | `[{date, platform, count}]` | 发布热力图 |
| `gw_kpi` | **无写入方，待补** | `[{name, role, kpi, current, target, unit}]` | 六专员 KPI 卡片（可选，示例已内置） |

零后端纪律：页面**不发起任何网络请求**、不引 CDN / 外部图表库，Canvas 与 CSS 原生绘制；导入的 JSON 不自动写回 localStorage（需手动在控制台写），关页后数据只在浏览器本地。

---

## 3. 如何填真实数据

### 3.1 读本机真实数据（推荐同源部署时）

把 `growth-dashboard.html` 与产品页一起部署到 `https://fnhiq23.github.io/gitwrapped/`，同源打开后点「读取本机真实数据」即可读到 `js/app.js` 写入的真实值。若本机无 `gw_visits`/`gw_funnel`，页面会提示并保留示例。

### 3.2 JSON 导入（跨设备 / 手工汇总时用）

点「复制示例 JSON」得到完整结构，改完再粘贴导入。结构：

```json
{
  "sources": { "dev.to": 1240, "hashnode": 860, "github": 720, "seo-longtail": 1180, "twitter": 340, "direct": 180 },
  "funnel": { "view": 4520, "generate-ok": 1520, "download": 860, "pay-click": 240, "pay-confirm": 18 },
  "regions": { "北美": 1820, "欧洲": 1240, "亚太": 980, "其他": 480 },
  "revenue": { "orders": 18, "unitPrice": 5, "target": 100 },
  "publishLog": [
    { "date": "2026-11-28", "platform": "dev.to", "count": 2 },
    { "date": "2026-11-28", "platform": "Hashnode", "count": 1 }
  ],
  "specialists": [
    { "name": "罗盘", "role": "渠道侦察 / 情报导航", "kpi": "有效渠道数", "current": 8, "target": 10, "unit": "个" }
  ]
}
```

字段缺失时自动用示例补齐；数字按 0/1 下限收敛，字符串截断防注入。导入只影响当前内存渲染，不写 localStorage。

### 3.3 补发布 state（让热力图变真实）

`gw_publish_log` 目前没有写入方，任选其一：

- 手工维护：在发布平台发帖后，在控制台执行
  `var a=JSON.parse(localStorage.gw_publish_log||'[]');a.push({date:new Date().toISOString().slice(0,10),platform:'dev.to',count:1});localStorage.gw_publish_log=JSON.stringify(a);`
- 或每次发布后把汇总 JSON 直接粘贴进本页「导入 JSON」。

### 3.4 来源 → 地区映射

内置映射 `SOURCE_REGION`：`dev.to/github/reddit → 北美`，`hashnode → 亚太`，`seo/seo-longtail/linkedin → 欧洲`，`twitter/x/direct → 其他`。未在映射中的来源归「其他」。若要自定义，在 JSON 里直接给 `regions` 赋值即绕过映射。

---

## 4. 六专员 KPI 目标值表

| 专员 | 代号 / 职责 | 核心 KPI | 示例当前值 | 目标值 | 口径说明 |
|---|---|---|---|---|---|
| 罗盘 | 渠道侦察 / 情报导航 | 有效渠道数 | 8 个 | **10 个** | 已验证能带来 UTM 访问的渠道数 |
| 笔锋 | 内容创作 / 发布弹药 | 月度发布篇数 | 18 篇 | **30 篇** | 当月各平台发帖总数（热力图同源） |
| 齿轮 | 工程 / CRO 优化 | 访问→生成转化率 | 33.6% | **45%** | `generate-ok / view` |
| 蛛网 | SEO 矩阵 / 分发网络 | 长尾页收录数 | 6 页 | **12 页** | `seo/` 目录被搜索引擎收录的页面数 |
| 账房 | 数据洞察 / 仪表盘 | 埋点覆盖率 | 70% | **100%** | 关键步骤已写 `gw_funnel` 的比例 |
| 猎金 | 变现 / 收入增长 | 月度收入 | $90 | **$100** | 当月 `pay-confirm × $5`，以 PayPal 为准 |

> 表中「示例当前值」仅为占位演示，目标值为建议值；真实值请通过 JSON 导入覆盖，并在看板卡片上标注的数据来源处核对。

---

## 5. 局限与判读纪律

1. **单设备**：localStorage 不跨设备/浏览器，换环境需导出 CSV 或 JSON 再汇总。
2. **直访不记**：只有带 `utm_source` / `ref` 的链接才写来源；裸链不计，示例里的 `direct` 是兜底显示。
3. **解锁 ≠ 付款笔数**：`gw_unlocked` 每台设备最多 1 次且为诚信标记；真实订单以 PayPal 后台为准，$5 为估算客单价。
4. **地区是映射推断**：UTM 不含国家，地区来自来源字符串映射，不是真实 IP 地理定位。
5. **样本量小只看方向**：漏斗/转化率在曝光 < 100 时不宣布「显著胜出」。
6. **零后端代价**：无服务端日志、无自动汇总、无法防篡改；这是产品定位的固有取舍。

---

## 6. 与其他产物的关系

| 产物 | 关系 |
|---|---|
| `js/app.js` | 唯一真实数据写入方；`gw_visits` / `gw_source` / `gw_funnel` / `gw_unlocked` 来源 |
| `dashboard.html` + `ANALYTICS-30-dashboard.md` | 旧版 Founder 仪表盘；本页为其全球推广 KPI 升级版，两者并存、互不修改 |
| `EXEC-32-cro-ship.md` | 六专员验收与 CRO 落地；本页把专员成果做成 KPI 卡片 |
| `SEO-28-matrix.md` / `seo/` | 长尾页矩阵；蛛网 KPI 的数据来源 |
| `MONEY-31-monetization.md` | 变现口径与 $5 客单价依据 |
| `REGISTRY.md` | 本产物编号 GW-2026-037-RPT，类型 RPT，状态 ACTIVE |
