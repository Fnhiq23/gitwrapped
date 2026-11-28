# GW-2026-055-CFG · 支付意愿实验台 wtp.js 设计说明

> 编号：**GW-2026-055-CFG** ｜ 类型：CFG ｜ 状态：ACTIVE（代码已提交，接入片段供创始人/负责人采用） ｜ 生成：2026-11-29
> 负责人：测衡·开发组支付意愿实验工程师
> 项目：`Fnhiq23/gitwrapped` · MIT · 线上 https://fnhiq23.github.io/gitwrapped/ · 仓库 https://github.com/Fnhiq23/gitwrapped
> 交付：`js/wtp.js`（新文件，纯原生 JS，零依赖、零后端、零网络请求、零 PII）
> 水印：`GW-SIG/C820C41EF75F3212/Fnhiq23/2026/MIT`
> 核心命题：**用户为什么舍得支付下单**——用零后端方式测量真实支付意愿，而不是拍脑袋定价。

---

## 0. 一句话结论

零后端没有「服务器记录谁付了多少」这个选项，所以把支付意愿拆成**四个可证伪的本地事实**：用户点了哪档价格、哪种话术让他付费、他口头说愿付多少、他在付款前犹豫了多久。全部落在访客自己的 `localStorage`（`gw_wtp_*` 命名空间），导出 JSON/CSV 离线分析。

---

## 1. 为什么这些实验能测出支付意愿（第一性原理）

定价不是算术题，是「感知价值 × 触发时机 × 摩擦成本」的乘积。三个因子都不可凭空推测，只能观测：

| 因子 | 实验 | 观测到的信号 | 能回答的问题 |
|---|---|---|---|
| 感知价值 / 价格敏感度 | 价格锚点测试 | $3/$5/$9 三档的点击分布 + 放弃率 | 用户觉得值多少？$5 是偏低还是偏高？ |
| 触发付费的话术 | 价值框架 A/B | 同一价格下，各框架的 `pay-confirm` 转化率 | 功能型 / 公益型 / 身份型，哪种触发付费？ |
| 显性支付意愿 | WTP 微型问卷 | "愿意付多少"的三档选择 | 与真实点击行为是否一致（意向—行为缺口）？ |
| 摩擦成本 | 停留时长 / PayPal 重开 | 看见付费区→点"我已付款"的毫秒数、PayPal 打开次数 | 犹豫越久越易放弃；反复打开=在做价值确认 |

**为什么这些信号可信**：它们都是**用户实际做出的动作**（点击、停留、返回），不是事后回忆。价格选择是 revealed preference（显示性偏好），问卷是 stated preference（陈述性偏好），两者对照才能识别「嘴上说愿意、手却不点」的偏差。

**为什么必须 A/B**：同一访客对同一价格的评价会被上下文锚定。把访客稳定分到不同框架组，才能让「框架 → 付费」的因果方向成立，而不是被价格档位、来源渠道等混杂因素污染。

---

## 2. 四个实验的实现细节

### 2.1 价格锚点测试（vanity anchor）

- `getVariant()` 首次调用生成一个 8 位随机 token，经 FNV-1a 哈希后均匀分到 `price ∈ {3,5,9}` 与 `frame ∈ {remove,support,creator}`，**写回 localStorage 永久固定**。刷新页面不会换组——这是 A/B 有效性的前提。
- `renderAnchorTest(containerId)` 把三档渲染成按钮，**顺序每访客随机打乱**（消除位置偏差），点击调用 `recordChoice(price)`；另有 "Not now" 调用 `recordSkip()`。
- 事件：`impression` / `price-choice` / `price-skip`。统计：`price_choices`、`skip_rate`。
- 解读：若 $9 占比高 → 价值被低估、可提价；若 $3 占绝对多数且 skip 高 → 价格敏感、需强化价值框架而非涨价。$5 是线上真实价，作为对照组锚点。

### 2.2 价值框架测试（同一价格，三种话术）

- 框架是**系统分配**的不是用户选的：`FRAMES = ['remove','support','creator']`，对应话术：
  - `remove`：**Remove the watermark**（功能/实用型）
  - `support`：**Support open source**（情感/公益型）
  - `creator`：**Unlock the creator kit**（身份/权益型）
- `recordFrame(frame)` 在付费区渲染时记录曝光（事件 `frame-assign`），`pay-confirm` 事件自带 `variant_frame`。统计 `frame_exposure` / `frame_pay_confirm` / `frame_conversion` 得出各框架付费率。
- 这就是零后端 A/B：无需服务器分配，本地 sticky 分组保证同一访客始终看到同一框架。

### 2.3 支付意愿问卷（非阻断）

- `askWTP(containerId)` 渲染一句提问「你愿意为『无水印 + 署名』付多少？」+ 三档按钮 `$1–3 / $5 / $10+`，点完即消失，**不遮挡主流程**。也支持自定义 `question` / `options` 与 `onAnswer` 回调。
- 事件 `wtp-answer`（含 `amount_mid` 数值映射 2/5/10，便于算均值）。若未传容器，只返回配置不渲染——方便接入方自己画 UI。

### 2.4 摩擦测量（停留时长 / PayPal 重开）

- 首次 `recordImpression()` 写入 `gw_wtp_seen`（首次曝光时间，不覆盖）。
- 每次打开 PayPal 链接调用 `recordPayPalOpen()`：事件 `paypal-open` 记 `n`（第几次）与 `since_ms`（距首次看到多久）。
- 点"我已付款"调用 `recordPayConfirm()`：事件 `pay-confirm` 记 `dwelling_ms`（总停留）与 `paypal_opens`（重开次数）。
- 统计 `avg_dwelling_ms` / `paypal_reopen_rate`。高停留 + 多重开 = 高摩擦，是放弃的前兆信号。

### 2.5 数据导出

- `getWTPData()` → 完整 JSON（`schema/version/sig/generatedAt/variant/events/summary/privacy`），可粘贴到 `dashboard.html`。
- `exportJSON()` → 格式化 JSON 字符串。
- `exportCSV()` → 事件级 CSV（含 BOM，Excel 中文不乱码，与 `dashboard.html` 的导出风格一致），浏览器自动下载并返回字符串。
- 事件上限 `MAX_EVENTS = 300`，避免 localStorage 无界增长。

---

## 3. 如何接入（精确代码片段）

> **本轮未改动 `app.js` / `index.html`**（按任务约束只新增两个文件）。以下片段供负责人按需采用；即使一行不接，`wtp.js` 也不会影响任何现有功能。

### 3.1 `index.html` 加载脚本（第 306–308 行）

在 `loop.js` 之后、`app.js` 之前插入（它不依赖 `GW_SIG`，也不修改水印对象）：

```html
<script src="js/watermark.js"></script>
<script src="js/loop.js"></script>
<script src="js/wtp.js"></script>   <!-- 新增：GW-2026-055-CFG -->
<script src="js/app.js"></script>
```

### 3.2 `index.html` 付费区容器（第 226–261 行 `#unlockBox` 内）

在 `.perk-list` 之后、签名行之前加两个空容器：

```html
<ul class="perk-list"> ... </ul>
<div id="wtpAnchor"></div>   <!-- 新增：价格锚点三档按钮 -->
<div id="wtpSurvey"></div>   <!-- 新增：非阻断式 WTP 问卷 -->
<div class="signature-row" id="signatureRow"> ... </div>
```

### 3.3 `js/app.js` 埋点（引用现有 DOM id / 函数，行号按当前 775 行版本）

**① 付费区曝光**——在 `unlockBtn` 点击处理（第 647–653 行）开头加：

```js
$('unlockBtn').addEventListener('click', () => {
  if (window.GW_WTP) {
    window.GW_WTP.recordImpression();
    window.GW_WTP.recordFrame();          // 记录该访客的框架曝光
    window.GW_WTP.recordPayPalOpen();     // 每次打开 PayPal 记一次摩擦
  }
  window.open(CONFIG.paymentUrl, '_blank', 'noopener');
  ...
```

**② 点"我已付款"**——在 `unlockCard()`（第 657 行）开头加：

```js
function unlockCard() {
  if (window.GW_WTP) { window.GW_WTP.recordPayConfirm(); }
  unlocked = true;
  ...
```

**③ 渲染实验 UI**——在结果区展示后（约第 517 行 `resultEl.scrollIntoView(...)` 之后）加，非阻断：

```js
if (window.GW_WTP) {
  window.GW_WTP.renderAnchorTest('wtpAnchor', {
    onPick: function (price) { /* 可选：把三档价写进 CTA 文案 */ }
  });
  window.GW_WTP.askWTP('wtpSurvey');
}
```

**④ 离线导出**——在开发者控制台手动调用即可，无需改代码：

```js
copy(window.GW_WTP.exportJSON());   // 粘贴到 dashboard.html
// 或 window.GW_WTP.exportCSV();    // 直接下载 CSV
```

> 全部埋点都用 `if (window.GW_WTP)` 守卫并 `try/catch` 包裹为佳；脚本未加载时静默跳过，零副作用。

---

## 4. 零后端 A/B 怎么成立、怎么汇总

1. **分配**：`getVariant()` 用 `Math.random()` + FNV-1a 生成 sticky 分组，写 `gw_wtp_assign`。同一浏览器刷新/重访始终是同一组。
2. **记录**：每个访客的浏览器只记自己的匿名事件到 `gw_wtp_events`（`bucket` 为随机 ID，不含任何身份信息）。
3. **回收**：零后端无法自动汇总——由访客/创始人**主动导出**（控制台粘贴 JSON 或按钮下载 CSV），汇总到 `dashboard.html` 或表格工具。这与 `loop.js` 的「收据回传」是同一套诚实机制。
4. **分析维度**：
   - 按 `variant_price` 分组 → 价格锚点接受度；
   - 按 `variant_frame` + `type=pay-confirm` → 各框架转化率；
   - 按 `amount_mid` → WTP 均值/中位数；
   - 按 `dwelling_ms` / `paypal_opens` → 摩擦分布。
5. **不联网**：模块没有任何 `fetch` / `XMLHttpRequest` / `sendBeacon` / 图片像素请求。

---

## 5. API 速查（`window.GW_WTP`）

| 函数 | 作用 |
|---|---|
| `getVariant()` | 取/建 sticky A/B 分组 `{bucket,price,frame,ts}` |
| `recordImpression(ctx?)` | 付费区曝光，启动停留计时 |
| `recordChoice(price)` / `recordSkip()` | 选了某档 / 放弃 |
| `renderAnchorTest(containerId, opts?)` | 渲染三档锚点按钮（乱序） |
| `recordFrame(frame?)` | 记录框架曝光 |
| `askWTP(containerId, opts?)` / `recordWTP(amount)` | WTP 问卷渲染 / 记答案 |
| `recordPayPalOpen()` | PayPal 链接打开（摩擦） |
| `recordPayConfirm()` | 点"我已付款"（停留结束） |
| `getStats()` | 本地聚合摘要 |
| `getWTPData()` / `exportJSON()` / `exportCSV()` | 导出离线数据 |
| `reset()` | 仅清空 `gw_wtp_*`，不影响其它模块 |

常量：`PRICE_TIERS=[3,5,9]`、`FRAMES=['remove','support','creator']`、`FRAME_LABEL`、`SIG`、`VERSION`。

**localStorage 键**：`gw_wtp_assign` / `gw_wtp_events` / `gw_wtp_seen` / `gw_wtp_opens`。与 app.js 的 `gw_source`、`gw_funnel`、`gw_visits`、`gw_unlocked`、`gw_signature` 及 loop.js 的 `gw_loop_*` 完全隔离；不写 `gw_unlocked`（付费闸门只读）。

---

## 6. 诚实局限（必须写清楚，避免误读）

1. **非真实支付**：`pay-confirm` 是用户**自称**已付款（诚信制），不等于 PayPal 真实到账。真实收入以 PayPal 后台为准。本模块测的是**行为与意向**，不是财务数据。
2. **样本偏差**：只有愿意本地导出的人才会进入汇总（自选择偏差）；单一浏览器 = 单一样本，跨设备去重无法在零后端下完成。
3. **锚定污染**：$3/$5/$9 展示本身会影响后续出价，测得的是「在此锚点情境下的愿付」，不是绝对保留价格。
4. **意向—行为缺口**：问卷的 stated preference 通常高于 revealed preference；两者不一致正是有价值的发现，不可只信其一。
5. **小样本噪声**：单访客的 `frame_conversion` 只能是 0 或 1，必须跨足够多访客合并才有统计意义；未做显著性检验前不要据此改价。
6. **无法跨设备归因**：与 `loop.js` 一样，邀请/来源的跨设备链路靠人工回传，不能自动关联到支付事件。
7. **隐私边界**：只记聚合行为（价格档、框架、时长、次数），**不记用户名、GitHub 资料、PayPal 账户、IP、UA**；事件 payload 统一截断到 60 字符。

---

## 7. 合规与水印

- 文件头携带 `GW-SIG/C820C41EF75F3212/Fnhiq23/2026/MIT`，与 `watermark.js` / `loop.js` 同一水印体系；运行时不修改 `window.GW_SIG`。
- `node --check js/wtp.js` 通过；冒烟测试覆盖 `getVariant / recordImpression / recordChoice / recordFrame / recordPayPalOpen / recordPayConfirm / recordWTP / getStats / exportJSON / exportCSV`。
- MIT 许可；无后端、无数据库、无登录、无网络请求。
