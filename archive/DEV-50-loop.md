# GW-2026-050-CFG · 裂变引擎 loop.js 接入说明

> 编号：**GW-2026-050-CFG** ｜ 类型：CFG ｜ 状态：ACTIVE（代码已提交 `7e8282f`；核心链路已接入，展示/看板部分待创始人决定） ｜ 生成：2026-11-29
> 负责人：磐石·开发组裂变引擎工程师
> 项目：`Fnhiq23/gitwrapped` · MIT · 线上 https://fnhiq23.github.io/gitwrapped/
> 交付：`js/loop.js`（新文件，约 650 行，纯原生 JS，零依赖、零后端、零网络请求）
> 设计目标：把「深度广度绑定 + 裂变」落到可运行代码——邀请码 → 来源记录 → 凭证回传 → 本地计数 → 徽章 → 解锁进度 → 分享再传播。

---

## 1. 它做了什么（第一性原理）

零后端没有「服务器记账」这个选项。因此把裂变拆成两个可证伪的本地事实：

1. **访客侧事实**：`?ref=GW-XXXXX` 到达时，访客浏览器把邀请码写进**自己的** localStorage（`gw_loop_parent` / `gw_loop_visits`）。这是真发生的访问，不是推测。
2. **邀请者侧事实**：邀请者的浏览器**永远无法跨设备**看到访客的 localStorage。所以由访客回传一段「收据」字符串，邀请者粘贴导入（`addInviteProof`），本地计数才 +1。

```
A 的页面 getInviteUrl() → ...?ref=GW-AAAAA
B 打开链接 → B.GWLoop.recordVisit() 记住 parent=GW-AAAAA
B 拿到收据 getProofText() → 发回给 A（人工：私信/评论/邮件都行）
A 粘贴到邀请者看板 addInviteProof() → A 的 invites +1 → 徽章/进度条更新
A 的分享文案 shareText() 又带自己的 ref → 循环
```

**不做什么**：不 fetch、不上传、不写 `gw_unlocked`、不改 `gw_source`/`gw_funnel`/`gw_visits`。付费闸门和原有归因完全隔离。

---

## 2. 接入现状与剩余改动

> **同步说明**：团队负责人已在提交 `7e8282f` 中完成核心接入——`index.html` 已引入 `js/loop.js`，`app.js` 已调用 `recordVisit(location.search)` 与 `GWLoop.shareText(s)`。下面标「已完成」的片段用于对照；标「待接入」的是**可选增强**，不接也不影响现有裂变计数与分享带 ref。

### 2.1 `index.html`（第 305–308 行，已完成）

```html
<script src="js/watermark.js"></script>
<script src="js/loop.js"></script>   <!-- 已由 team-lead 加入：GW-2026-050-CFG -->
<script src="js/app.js"></script>
```

> `loop.js` 放在 `app.js` 之前即可；它不依赖 `GW_SIG`，也不修改全局水印对象，只是自带同样的 `GW-SIG` 头。

### 2.2 `index.html` 结果区（第 263–265 行附近）

在 `shareBtn` 后面挂一个分享块容器（**待接入**，可选）：

```html
<button type="button" id="shareBtn" class="btn btn-outline btn-block">
  Copy share text
</button>
<div id="loopShareBlock"></div>   <!-- 新增：邀请码 + 裂变进度 + 徽章 -->
```

### 2.3 `js/app.js` 接入点（行号按当前 767 行版本）

**① 第 101–106 行（已完成）**——访客记录 ref，位于 `funnel()` 之后：

```js
// --- Fission: record an incoming invite on page load (zero-backend, local only) ---
try {
  if (window.GWLoop && window.GWLoop.recordVisit) {
    window.GWLoop.recordVisit(location.search);
  }
} catch (e) {}
```

**② 第 505 行 `lastStats = stats;` 后（待接入）**——把统计喂给徽章系统：

```js
if (window.GWLoop) { window.GWLoop.recordStats(stats); }
```

**③ 第 517 行 `resultEl.scrollIntoView(...)` 后（待接入）**——渲染裂变分享块：

```js
if (window.GWLoop) { window.GWLoop.renderShareBlock('loopShareBlock'); }
```

**④ 第 559 行 `funnel('download');` 后（待接入）**——解锁 "First Card" 徽章：

```js
if (window.GWLoop) { window.GWLoop.markCardGenerated(); }
```

**⑤ 第 574–576 行（已完成）**——分享文案自带 ref，已带降级 fallback：

```js
const text = (typeof window !== 'undefined' && window.GWLoop && window.GWLoop.shareText)
  ? window.GWLoop.shareText(s)
  : `My last 90 days in code: ${s.commits} commits, ${s.repoCount} repos, ${s.activeDays} active days. Get your own 👉 ${CONFIG.siteUrl}`;
```

> 全部调用都带 `if (window.GWLoop)` 守卫：**不接入时 app.js 行为完全不变**。①⑤ 已落地，裂变计数与带 ref 的分享已生效；②③④ 只是徽章/展示增强。

### 2.4 邀请者看板（不需要新建页面）

在现有 `dashboard.html` 的 `<script>` 之前插入：

```html
<script src="js/loop.js"></script>
<div id="loopDashboard"></div>
<script>
  if (window.GWLoop) { window.GWLoop.renderDashboard('loopDashboard'); }
</script>
```

或者不碰任何文件，控制台直接打印看板 HTML：

```js
GWLoop.renderDashboard()   // 返回 HTML 字符串
GWLoop.exportState()       // 导出本机全部裂变状态 JSON
```

看板自带：我的邀请码 / 邀请链接 / 进度条 / 各里程碑 / 徽章墙 / 凭证导入框 / 「复制我的收据」按钮 / 重置按钮。

---

## 3. 分享文案如何带 ref

```js
GWLoop.getCode()                                  // "GW-7KQ2M"（本机稳定，刷新不变）
GWLoop.getInviteUrl()                             // 当前页 URL + ?ref=GW-7KQ2M
GWLoop.getInviteUrl('https://fnhiq23.github.io/gitwrapped/')
// → https://fnhiq23.github.io/gitwrapped/?ref=GW-7KQ2M
GWLoop.shareText({ commits: 42, repoCount: 3, activeDays: 12 })
// → My last 90 days in code: 42 commits, 3 repos, 12 active days.
//    Get your own 👉 https://fnhiq23.github.io/gitwrapped/?ref=GW-7KQ2M
```

- `getInviteUrl(base)` 会**替换已有 `ref`**、保留其他 query 与 `#hash`，所以从任何落地页调用都不会串号。
- `getProofText()` 给访客用（回传收据）；`getSharePayload()` 给想复用 `dashboard.html#data=` 链接的人用，载荷同时含 `rec.source` 与 `loop.code/loop.parent`。
- `addInviteProof()` 三种输入都吃：`GWPROOF:...` 字符串、`dashboard.html#data=...` 链接、纯 JSON 对象。重复凭证、自己给自己的凭证、非自己邀请码的凭证都会被拒绝。

---

## 4. API 速查

| 函数 | 作用 |
|---|---|
| `getCode()` | 生成/读取本机稳定邀请码 `GW-XXXXX`（crypto 优先，排除易混字符） |
| `getInviteUrl(base?)` | 生成带 `?ref=<我的码>` 的分享链接 |
| `recordVisit(search?)` | 访客侧写入 `parent`/`chain`/访问记录；自访问不计 |
| `getProofText()` | 访客生成回传收据（带随机 nonce，用于去重） |
| `getSharePayload()` | 生成 dashboard.html 兼容 JSON（含 loop 字段） |
| `addInviteProof(blob)` | 邀请者侧导入收据 → 本地邀请数 +1（去重/防自邀） |
| `getInviteCount()` | 已导入且指向我邀请码的凭证数 |
| `getDeviceSeenRefs()` | 本机见过的 ref 访问数（诊断用，**不**算我的邀请） |
| `recordStats(stats)` | 喂入 commits/streak 等统计 |
| `markCardGenerated()` | 标记已出卡，解锁 First Card |
| `getBadges(stats?)` | 返回徽章数组并持久化 earned 时间：`First Card` / `Century Club` / `Streak Master` / `First Invite` / `Five Invites` / `10 Invites` / `Supporter` |
| `getProgress()` | `{invites, percent, next, remaining, rewards, paidUnlocked, deviceSeenRefs}` |
| `hasReward(id)` | 本地奖励标记：`invite-1` / `invite-5` / `invite-10` / `advocate` |
| `isPaidUnlocked()` | **只读** `gw_unlocked`，与现有付费状态兼容 |
| `shareText(stats?)` | 带 ref 的分享文案 |
| `renderShareBlock(target?)` | 分享块；传 id/元素则挂载并绑定按钮，不传返回 HTML 字符串 |
| `renderDashboard(target?)` | 邀请者看板；同上 |
| `getState()` / `exportState()` | 状态快照 / JSON 导出 |
| `reset()` | 只清 `gw_loop_*`，不动 `gw_unlocked`/`gw_source`/`gw_funnel` |

localStorage 键：`gw_loop_code` / `gw_loop_parent` / `gw_loop_chain` / `gw_loop_visits` / `gw_loop_events` / `gw_loop_stats` / `gw_loop_card_at` / `gw_loop_badges` / `gw_loop_rewards` / `gw_loop_proofs`。

---

## 5. 零后端裂变的诚实局限（必须让创始人知道）

1. **无法跨设备自动回写**。B 访问 A 的链接只写在 B 的设备上；A 的计数只有在 B（或 A 自己）人工把收据发回并导入后才变化。这是物理约束，不是代码偷懒。
2. **凭证是荣誉制，可被伪造**。收据只是本地生成的字符串，没有服务器签名；任何人都可自己造一个 `GWPROOF:`。这与现有 `$5 自助解锁` 的荣誉制是同一信任模型。**不要用它做真实分账或付费依据**；要反作弊必须上后端。
3. **邀请码 = 设备身份，不是人身份**。清缓存 / 无痕模式 / 换浏览器会生成新码；同一个人可能拥有多个码。
4. **`ref` 可被拦截或剥离**。浏览器插件、IM 预览、短链服务都可能改写 query；原有 `gw_source`（app.js 读取 utm_source/ref）仍作为兜底归因存在。
5. **裂变权益绝不自动写 `gw_unlocked`**。`gw_unlocked=1` 仍是「付了 $5」的唯一本地语义；邀请奖励只写在 `gw_loop_rewards`，需要创始人显式在 app.js 里决定如何兑现（例如 `GWLoop.hasReward('advocate')` 时开放某个非付费权益）。这样邀请活动不会稀释付费转化，也不会给免费卡去掉水印。
6. **无网络、无上传**：所有计算在浏览器内完成；`exportState()` 只输出字符串，是否分享由用户决定。

---

## 6. 验证与水印 coverage

```bash
cd /workspace/gitwrapped
node --check js/loop.js                       # 语法：PASS
python3.11 tools/watermark.py --verify        # 原有水印覆盖不受影响
python3.11 tools/watermark.py --verify-seal   # seal：PASS
```

浏览器冒烟（控制台）：

```js
GWLoop.getCode();                     // GW-XXXXX
GWLoop.getInviteUrl();                // 带 ?ref=
GWLoop.renderShareBlock();            // 返回 HTML 字符串
GWLoop.getProgress();                 // invites / percent / next
```

**水印覆盖说明**：`js/loop.js` 文件头已带完整标记 `GW-SIG/C820C41EF75F3212/Fnhiq23/2026/MIT`（与 `js/watermark.js`、其他 JS 文件同款三行 banner）。并发提交 `7e8282f` 把水印清单扩到 **30/30**（新增 `ECOSYSTEM.html` 等文件），但 `CODE_FILES` 尚未包含 `js/loop.js`。若创始人希望新文件纳入 coverage，在 `CODE_FILES` 的 `"js/gallery.js"` 后加一行 `"js/loop.js",`，再跑 `--verify` 即变 **31/31**（文件已带 marker，无需 `--apply`）。

**REGISTRY 提示**：编号 GW-2026-050 已在 `archive/REGISTRY.md` 的流水号注释中标为「裂变引擎(进行中)」；本次按约束未改该文件，请创始人补登正式一行（状态 ACTIVE，路径 `js/loop.js` + `archive/DEV-50-loop.md`）。

---

**接入成本**：核心链路（script 标签 + `recordVisit` + `shareText`）已由 team-lead 落地；剩余可选增强为 1 个容器 div + app.js 3 处各 1 行守卫调用，不接也不影响现有功能。KPI 达成：可直接运行的 JS 模块 + 邀请码/裂变计数/徽章/解锁进度/分享再传播闭环 + 本接入说明。
