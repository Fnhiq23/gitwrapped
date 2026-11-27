# GitWrapped · 零后端数据仪表盘说明（ANALYTICS-30）

> **产物编号：GW-2026-030-RPT** ｜ 类型：RPT ｜ 状态：ACTIVE ｜ 生成：2026-11-28 ｜ 负责人：AI-Agent（账房·数据洞察）
>
> 配套：`dashboard.html`（本报告的产物）· `DIST-15-assets.md` §1（UTM 参数表）· `js/app.js` §UTM/解锁（真实写入逻辑）
>
> **一句话**：不引入任何后端，让创始人看清「来源 → 访问 → 生成 → 解锁 → 估算收入」，并能在零后端下做真实 A/B 测试。

---

## 1. 怎么用（30 秒上手）

### 1.1 推荐路径：同域打开

`dashboard.html` 已放在站点根目录，和产品页同源。部署后直接打开：

```
https://fnhiq23.github.io/gitwrapped/dashboard.html
```

同源下浏览器 localStorage 是同一个，页面加载即读到 `js/app.js` 写入的真实数据，无需任何导入步骤。

### 1.2 兜底路径：本地 `file://` 打开 + URL 分享

浏览器按「源 (origin)」隔离存储。`file:///.../dashboard.html` 与 `https://fnhiq23.github.io/gitwrapped/` 是两个不同的源，**互相看不到对方的 localStorage**。因此本地打开时必须用 URL 把数据搬过来：

1. 在线上产品页按 F12 打开控制台，执行：

   ```js
   var d = {
     v: 1,
     visits: +localStorage.gw_visits || 0,
     unlocked: localStorage.gw_unlocked === '1' ? 1 : 0,
     rec: JSON.parse(localStorage.gw_source || 'null')
   };
   var s = btoa(unescape(encodeURIComponent(JSON.stringify(d))))
     .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
   copy('dashboard.html#data=' + s);
   ```

2. 把得到的链接存到备忘录/发给自己，在任意设备的浏览器打开 `dashboard.html#data=...`。
3. 仪表盘自动从 URL 片段 `#data=` 解码并渲染；点「把分享数据存入本机」可写入当前浏览器 localStorage。

> URL 的 `#` 片段**不会随 HTTP 请求发送到服务器**（GitHub Pages 也看不到它），所以它既不是后端，也不会产生日志；代价是链接本身包含全部数据，别公开发到社交平台。

### 1.3 页面上的功能

| 功能 | 说明 |
|---|---|
| 四个关键数字 | 总访问 / 渠道来源数 / 解锁次数 / 估算收入（解锁数 × $5，明确标注「估算」） |
| 来源分布饼图 | 各 `utm_source` 占比，纯 Canvas 绘制，无 CDN 依赖，离线可用 |
| 转化漏斗 | 访问 → 生成卡片 → 解锁/付款，相对宽度 + 转化率 |
| 访问趋势 | 有逐日时间戳时按天聚合；只有累计值时显示单柱并提示如何补事件日志 |
| 渠道明细表 | 来源、访问数、占比，便于人工核对 |
| 导出 CSV | 带 UTF-8 BOM，Excel 打开中文不乱码；含 KPI、来源、事件三类行 |
| 生成分享链接 | 把当前数据编码成 `#data=` 链接并复制 |
| 载入/存入 | 从链接导入数据；或把导入数据落回本机 localStorage |

---

## 2. 数据从哪来（字段映射）

写入方只有 `js/app.js`，页面加载即执行（见 `app.js:53-63` 与 `app.js:519-547`）：

```
const p = new URLSearchParams(location.search);
const src = p.get('utm_source') || p.get('ref');
if (src) {
  localStorage.setItem('gw_source', JSON.stringify({ source: src.slice(0,40), at: Date.now() }));
  localStorage.setItem('gw_visits', String(parseInt(localStorage.getItem('gw_visits')||'0',10)+1));
}
```

| localStorage 键 | 类型 | 写入时机 | 仪表盘里的含义 |
|---|---|---|---|
| `gw_source` | JSON `{source, at}` | 每次带 `utm_source` / `ref` 进入 | 最近一次来源；无事件日志时据此归类累计访问 |
| `gw_visits` | 数字字符串 | 同上，累加 | 总访问（仅统计带参数的访问） |
| `gw_unlocked` | `'1'` | 用户付款后自行确认解锁 | 本机解锁标记；仪表盘折算为 1 次解锁 |
| `gw_events` | JSON 数组（**可选，尚未写入**） | 需按 §5 补埋点 | `{type, source, at, variant}` 事件流，用于真实趋势、生成/解锁漏斗与 A/B |
| `gw_ab` | 字符串（**可选**） | 按 §5 分流时写入 | 当前设备所在 A/B 分组 |

**没有后端就没有服务端日志**：以上全部在用户浏览器本地。仪表盘只读这些键，不请求任何接口、不上传任何内容，符合「零后端、零存储 GitHub 数据」的产品定位。

CSV 结构：

```
section,label,value,at
kpi,total_visits,12,
kpi,unlocks,1,
kpi,estimated_revenue_usd,5,
source,twitter,8,
source,direct,4,
event,visit,twitter,2026-11-28T09:12:33.000Z
event,unlock,twitter,2026-11-28T09:20:01.000Z
```

---

## 3. 局限性（先看清楚再下结论）

1. **单设备、单浏览器**：数据只在访问者自己的浏览器里。换浏览器、换设备、无痕模式、清缓存后全部归零，无法自动跨设备汇总。
2. **直访不记**：只有带 `?utm_source=` 或 `?ref=` 的链接才写 `gw_source` / `gw_visits`；裸链、搜索引擎直接找到、收藏夹回访都不计入。仪表盘里出现的 `direct` 是「无来源记录时的兜底显示」，不是真实直访统计。
3. **解锁 ≠ 付款笔数**：`gw_unlocked === '1'` 只是这台设备点过「我已付款」的诚信标记，一台设备最多算 1 次；重复付款、多设备、未确认付款都无法反映。**真实收入必须以 PayPal 后台为准**，页面上的 $5 是单价 × 解锁数的估算，不是对账结果。
4. **无逐日趋势**：当前实现只存累计 `gw_visits`，没有每条访问的时间戳（只有「最近一次来源」的时间）。因此趋势图在有 `gw_events` 前只能显示单柱。要做真实趋势必须按 §5 补 `gw_events`。
5. **生成/漏斗缺口**：`app.js` 目前在生成卡片、下载 PNG 时没有写事件，因此漏斗第 2 步显示「未记录」。补埋点后才会出现真实转化。
6. **分享链接即数据**：`#data=` 是明文 Base64（不是加密）。不要公开发布含有真实数据的链接。
7. **若部署到子路径**：打开链接时用完整路径，例如 `https://fnhiq23.github.io/gitwrapped/dashboard.html#data=...`，不要只复制 `#data=...` 片段到不相关的页面。

---

## 4. 零后端下如何做真实 A/B 测试（具体办法）

核心思路：**用 URL 参数分流 + localStorage 固化分组 + 事件日志记转化 + 分享链接做跨设备汇总**。全程没有服务器参与，也不依赖第三方统计脚本。

### 4.1 分流：URL 参数决定分组

准备两个投放 URL，只在实验参数上不同（UTM 保持一致，否则会污染来源归因）：

```
A 组：.../?utm_source=twitter&utm_medium=social&utm_campaign=launch&ab=cta_a
B 组：.../?utm_source=twitter&utm_medium=social&utm_campaign=launch&ab=cta_b
```

在 `app.js` 顶部（UTM 代码之后）加入：

```js
// --- Zero-backend A/B: sticky assignment from URL param ---
const AB_GROUPS = ['cta_a', 'cta_b'];
try {
  const q = new URLSearchParams(location.search);
  const forced = q.get('ab');
  let group = localStorage.getItem('gw_ab');
  if (forced && AB_GROUPS.includes(forced)) {
    group = forced;                       // explicit URL wins (for campaign links)
    localStorage.setItem('gw_ab', group);
  }
  if (!group || !AB_GROUPS.includes(group)) {
    // stable hash fallback so direct visitors are split ~50/50 and stay put
    let h = 0;
    const seed = navigator.userAgent + '|' + Date.now().toString(36);
    for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) | 0;
    group = AB_GROUPS[Math.abs(h) % AB_GROUPS.length];
    localStorage.setItem('gw_ab', group);
  }
  window.GW_AB = group;
  logEvent('ab_exposure', { variant: group });
} catch (e) {}

function logEvent(type, extra) {
  try {
    const rows = JSON.parse(localStorage.getItem('gw_events') || '[]');
    rows.push(Object.assign({ type: type, at: Date.now() }, extra || {}));
    localStorage.setItem('gw_events', JSON.stringify(rows.slice(-500)));
  } catch (e) {}
}
```

要点：

- ** sticky（黏住）**：分组一旦写入 `gw_ab`，刷新、换页面都保持不变；只有显式带 `?ab=` 的链接才能改写，避免同一用户在 A/B 之间漂移。
- **曝光即记录**：`ab_exposure` 事件是分母，必须在页面加载时写，不能等到解锁再写，否则转化率算不出来。

### 4.2 让两个变体真的不同

用分组控制一个可见差异，例如 CTA 文案：

```js
if (window.GW_AB === 'cta_b') {
  generateBtn.querySelector('.btn-label').textContent = 'See my 90-day card';
}
```

只改一个变量（文案/颜色/按钮位置任选其一），否则无法归因是哪个改动起作用。

### 4.3 转化埋点：把事件写进 `gw_events`

在现有流程里追加三处：

```js
// 生成成功（generate() 里 drawCard 之后）
logEvent('generate', { source: lastSource, variant: window.GW_AB });

// 下载 PNG（downloadCard() 里）
logEvent('download', { source: lastSource, variant: window.GW_AB });

// 解锁（unlockCard() 里）
logEvent('unlock', { source: lastSource, variant: window.GW_AB });
```

`lastSource` 可在 UTM 代码里顺手保存：`lastSource = src || 'direct'`。

事件行统一形状 `{type, source, at, variant}`，正好是仪表盘 `gw_events` / 分享链接 `ev` 数组能识别的格式。

### 4.4 汇总与判读

1. 每个分组的样本来自不同设备，localStorage 无法自动合并。让参与者（或自己用两台设备）在完成后点仪表盘「生成分享链接」，把 `#data=` 链接发回；创始人逐条打开「载入分享数据」即可查看，或在 CSV 里按 `variant` 列透视。
2. 更省事的对照：PayPal.Me 备注/支持码带分组后缀，如 `GITWRAP-A` / `GITWRAP-B`（见 `DIST-15-assets.md` §1.3 的来源对照思路），把付款笔数与各组的 `ab_exposure` 数相除。
3. 指标定义：
   - 曝光 = `ab_exposure` 事件数（分母）
   - 生成率 = `generate` / 曝光
   - 解锁率 = `unlock` / 曝光（核心指标）
   - 单曝光估算收入 = 解锁率 × $5
4. 判读纪律：样本量小（每组 < 100 曝光）只看方向，不要宣布「显著胜出」；同一用户多设备会重复计数；不同渠道的流量不要混在一个实验里比较——固定 `utm_campaign`，或按来源分层看。

### 4.5 验收清单

- [ ] 两组的 UTM 三个参数完全一致，只有 `ab` 不同
- [ ] 刷新后 `gw_ab` 不变（黏住）；带 `?ab=` 的新链接能覆盖旧分组
- [ ] `gw_events` 里有 `ab_exposure`，且只写一次每次加载
- [ ] 生成 / 下载 / 解锁事件都带 `variant`
- [ ] 仪表盘能画出逐日趋势和三步漏斗，CSV 的 `variant` 列可用于透视
- [ ] 没有引入任何后端、Cookie 或第三方统计脚本

---

## 5. 与其他产物的关系

| 产物 | 关系 |
|---|---|
| `js/app.js` | 唯一数据写入方；§4 的埋点是它的增量改动，不重写现有逻辑 |
| `dashboard.html` | 本报告产物，纯静态、本地可用、Canvas 出图 |
| `DIST-15-assets.md` §1 | 提供五渠道 UTM 链接；A/B 参数必须叠加在这些链接之后 |
| `REGISTRY.md` | 本报告编号 GW-2026-030-RPT，类型 RPT，状态 ACTIVE |
