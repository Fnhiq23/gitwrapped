# GitWrapped · 分发资产包（DIST-15）

> **产物编号：GW-2026-015-CMP** ｜ 类型：CMP ｜ 状态：ACTIVE ｜ 生成：2026-11-28 ｜ 负责人：AI-Agent
>
> 配套：`LAUNCH.md`（长文案）· `GROWTH.md`（打法与指标）。本文件**不重复**那些长文，只给可直接复制粘贴的分发零件。
>
> **落地页（所有链接都指向它，sharecode 必须保留）**：
> `https://aa199405c86db004c.app.workbuddy.host/?sharecode=CPC7U5NIYZ`

---

## 0. 统一约定（复制前看一眼）

- `sharecode=CPC7U5NIYZ` 是线上访问凭据，**任何渠道链接都必须带上**，且它是第一个参数，UTM 用 `&` 往后接。
- 参数只加 `utm_source` / `utm_medium` / `utm_campaign` 三个，足够归因，别再加别的。
- `utm_campaign` 全渠道统一填 `launch`；后续做"年度总结"第二波时改成 `year end`。
- 英文 pitch 保留英文，其余全部中文。

---

## 1. UTM 追踪方案

### 1.1 五渠道参数表

| 渠道代号 | 渠道 | `utm_source` | `utm_medium` | `utm_campaign` | 用途 |
|---|---|---|---|---|---|
| `ph` | Product Hunt | `producthunt` | `referral` | `launch` | 首日冲榜主入口 |
| `x` | X / Twitter | `twitter` | `social` | `launch` | thread 与日常推文 |
| `reddit` | Reddit | `reddit` | `social` | `launch` | r/SideProject 等评论区 |
| `hn` | Hacker News | `hackernews` | `referral` | `launch` | Show HN 正文/评论 |
| `ih` | Indie Hackers | `indiehackers` | `social` | `launch` | 创业故事帖 |

### 1.2 完整 URL 示例（逐条复制）

**ph · Product Hunt**
```
https://aa199405c86db004c.app.workbuddy.host/?sharecode=CPC7U5NIYZ&utm_source=producthunt&utm_medium=referral&utm_campaign=launch
```

**x · X / Twitter**
```
https://aa199405c86db004c.app.workbuddy.host/?sharecode=CPC7U5NIYZ&utm_source=twitter&utm_medium=social&utm_campaign=launch
```

**reddit · Reddit**
```
https://aa199405c86db004c.app.workbuddy.host/?sharecode=CPC7U5NIYZ&utm_source=reddit&utm_medium=social&utm_campaign=launch
```

**hn · Hacker News**
```
https://aa199405c86db004c.app.workbuddy.host/?sharecode=CPC7U5NIYZ&utm_source=hackernews&utm_medium=referral&utm_campaign=launch
```

**ih · Indie Hackers**
```
https://aa199405c86db004c.app.workbuddy.host/?sharecode=CPC7U5NIYZ&utm_source=indiehackers&utm_medium=social&utm_campaign=launch
```

### 1.3 无后端归因：已实现（GW-2026-017）

> **注意**：归因代码**已经写进 `js/app.js` 并实测通过**（GW-2026-017），不要再加一遍下面的旧伪代码，否则会覆盖真实实现。

产品里的真实逻辑（页面加载即执行）：

```js
const p = new URLSearchParams(location.search);
const src = p.get('utm_source') || p.get('ref');
if (src) {
  localStorage.setItem('gw_source', JSON.stringify({ source: src.slice(0,40), at: Date.now() }));
  localStorage.setItem('gw_visits', String(parseInt(localStorage.getItem('gw_visits')||'0',10)+1));
}
```

**怎么用（零后端闭环）**：

- 带 `?utm_source=twitter` 的链接进来，来源与时间戳写入 `gw_source`（JSON），`gw_visits` 累计访问次数；直访不写，读时落 `direct`。
- 想接 Analytics：读 `JSON.parse(localStorage.getItem('gw_source')).source`，在生成/下载时上报 `window.analytics?.track('generate', { source })`。
- PayPal.Me 口令可带来源（如 `GITWRAP-X`、`GITWRAP-PH`），付款后和 localStorage 里的 `source` 对照，即可把"访问 → 生成 → 下载 → 付款"按渠道拆开。**只存来源字符串，不存任何 GitHub 数据**，与产品定位不冲突。

---

## 2. X / Twitter 三套变体（每条 ≤280 字符）

> 下方字符数按**纯文本**统计（已 ≤280）；Twitter 实际把链接算作 23 字符，所以发布时只会更短。三条都含 hook + CTA，可直接发。链接用第 1.2 节的 `x` 那条。

### 变体 A｜硬核技术向（278 字符）

```
GitHub 早把 PushEvent 里的 commits 字段删了，可一堆 Wrapped 工具还在拿它数 commit。

我换成 Search API 的 total_count 才拿到精确数。零后端：静态页 + Canvas 本地画图 + 免费 CDN，不存数据，边际成本 $0。

试试并找茬 → https://aa199405c86db004c.app.workbuddy.host/?sharecode=CPC7U5NIYZ&utm_source=twitter&utm_medium=social&utm_campaign=launch
```
- **Hook**：点名一个具体的技术坑，同行秒懂。
- **CTA**：`试试并找茬` —— 技术人群吃"邀请批评"这一套，比"来看看"有效。

### 变体 B｜情绪共鸣向（261 字符）

```
我完全不知道自己过去 90 天写了多少代码。GitHub 知道，但它只给我一片绿色方格。

所以我做了张卡片：commit 数、最活跃仓库、最长连续天数，一眼看完这三个月。像 Spotify Wrapped，但给开发者。没有登录，没有 Token。

看看你的 90 天 → https://aa199405c86db004c.app.workbuddy.host/?sharecode=CPC7U5NIYZ&utm_source=twitter&utm_medium=social&utm_campaign=launch
```
- **Hook**：一句自嘲式痛点，"绿色方格"是所有开发者的共同记忆。
- **CTA**：`看看你的 90 天` —— 低门槛好奇心驱动。

### 变体 C｜数据爆料向（232 字符）

```
刚拉了下数据：有人 90 天写了 800+ commits，最长连续 47 天。

最活跃的仓库，藏着一个人真实的工作重心。我把这些数字变成一张 1080×1350 的卡片——你敢看看自己是多少吗？

输入用户名 → https://aa199405c86db004c.app.workbuddy.host/?sharecode=CPC7U5NIYZ&utm_source=twitter&utm_medium=social&utm_campaign=launch
```
- **Hook**：先抛真实数字制造好奇和攀比。
- **CTA**：`你敢看看自己是多少吗` —— 激发晒card 冲动，自带 UGC 引导。

---

## 3. Product Hunt 首图与 Gallery 截图建议

> 规格：Gallery 每张 **1270 × 760 px**（PH 推荐比例），PNG/JPG，≤5MB。首图会被裁成方形缩略图，**关键文字居中、四周留白**。整套视觉统一：深色底 + 渐变方块，和 favicon 一致。

### 3.1 首图（Thumbnail / 第 1 张）

| 项 | 规格 |
|---|---|
| 尺寸 | 1270 × 760 px |
| 画面 | 正中放一张**成品卡片**（有真实数据的那种），背景虚化同款卡片叠 2–3 张做景深 |
| 文字 | 只放一行大标题：`Your GitHub 90 days, as one card.` 左下角小字 `No login · No backend` |
| 禁忌 | 不要塞功能列表、不要塞价格、不要小到看不清——缩略图只认"一张好看的卡" |

### 3.2 Gallery 第 2–7 张

| 序号 | 主题 | 画面内容 | 图上文字（≤10 词） |
|---|---|---|---|
| 2 | 三步流程 | 三个并排图标框：输入用户名 → 浏览器画图 → 下载 PNG，箭头连接 | `Type. Draw. Download.` |
| 3 | 五项指标 | 放大卡片局部，逐个高亮 commit / 最活跃仓库 / 活跃天数 / 最长连续 / 活跃仓库数 | `5 stats, one glance` |
| 4 | 零后端架构 | 极简示意图：Browser → GitHub Public API → Canvas，中间画一道红线划掉 Server / DB / Login | `Zero backend. $0 cost.` |
| 5 | 水印即渠道 | 左右对比：带水印卡 vs 无水印卡；中间画一个分享箭头指向"你的时间线" | `Share it, spread it` |
| 6 | $5 去水印 | 干净卡片特写 + PayPal.Me 小标识，角标 `honor system` | `$5 removes the watermark` |
| 7 | 真实数据 / 社会证明 | 放 2–3 张用户晒过的卡片拼贴（用 gallery.html 里的示例卡），配真实数字 | `Made by devs, shared by devs` |

> 拍摄/导出提示：卡片本体用产品真实生成的 PNG，别用设计稿mock——PH 用户对"截图 vs 概念图"很敏感。第 7 张若还没真实用户，就用 `gallery.html` 的示例卡并**注明 sample**，别伪造。

---

## 4. 一句话电梯 Pitch（5 个版本，中英对照）

| # | 场景 | 中文 | English |
|---|---|---|---|
| 1 | 社交简介 / Bio | 把 GitHub 最近 90 天，变成一张可晒的 Wrapped 卡片——零后端、不存数据。 | Your GitHub last 90 days, as one shareable Wrapped card — no backend, no data stored. |
| 2 | 电梯 30 秒（陌生人） | 像 Spotify Wrapped，但给开发者：输入用户名，浏览器本地画出一张卡，看看你三个月写了多少代码。 | Like Spotify Wrapped, but for developers — type a username and get a card of their last 90 days, drawn entirely in your browser. |
| 3 | 投资人 / 合伙人 | 一个零边际成本的生意：数据免费、开发者都在 GitHub、卡片自己传播，所以静态页就能覆盖全球，$5 去水印变现。 | A zero-marginal-cost business: free data, developers already there, and the card spreads itself — a static page reaches the world, monetized at $5 per watermark removal. |
| 4 | 技术同行 / Hacker | 无后端、无 Token、零存储；commit 数走 Search API 的 total_count 求精确，其余指标从 events 采样——这是限流下的取舍。 | No backend, no token, nothing stored — exact commits from Search API's total_count, other stats sampled from events; that's the tradeoff under rate limits. |
| 5 | 潜在付费用户（转化） | 免费卡带水印，你晒一次就帮我分发一次；想干净点，$5 自己去水印，诚信制，不搞假防盗版。 | Free cards carry a watermark — share one and you distribute it for me. Want it clean? $5, honor system, no fake DRM. |

---

## 5. 邮件 / 私信一句话开场（3 条，每条 ≤50 字）

> 真诚不推销：先给价值、请求要小、把理由放在"对对方有用"上。开头一句直接抄，后面接 `GROWTH.md` 4.3 的完整模板。

1. **给博主**
   ```
   我给你的 GitHub 做了张卡片，纯当好玩，送你一张无水印的。
   ```
   （24 字｜先送礼，不提请求）

2. **给普通开发者**
   ```
   看到你写的那篇 {主题}，顺手用你的用户名试了下我做的工具，想听你说好不好玩。
   ```
   （33 字｜具体提到对方作品，证明不是群发）

3. **给 newsletter 作者**
   ```
   不推销，就觉得你读者可能会觉得这张卡有点意思，先给你看看。
   ```
   （27 字｜明确"不推销"，把角度换成"对粉丝有用"）

---

## 6. 24 小时发布节奏表（北京时间）

> 换算基准：11 月美西 = PST（UTC−8），美东 = EST（UTC−5），北京 = UTC+8。
> PH 按**美西日历**重置，必须 00:01 PT 抢首日；因此整个 24 小时窗口从北京当天 16:00 开始。

| 顺序 | 渠道 | 北京时间（当天） | 对应美国时间 | 为什么这个点 |
|---|---|---|---|---|
| 1 | Product Hunt | **16:01** | 00:01 PT | PH 榜单按美西日重置，首发票权重最高，抢第一秒 |
| 2 | X / Twitter | **21:00** | 08:00 ET | 美东开发者起床刷推，thread 给 PH 导流，两个热度叠加 |
| 3 | Reddit | **21:30** | 08:30 ET | r/SideProject 美东上午高峰；和 X 错开 30 分钟，避免同时守两个评论区 |
| 4 | Indie Hackers | **23:00** | 07:00 PT | IH 美国用户为主，美西早间上线，承接白天看到 PH/X 的人 |

**顺序纪律**：

1. **PH 必须第一**，它是锚点，其余三个都往落地页导流；晚发 PH 等于把首日排名让出去。
2. 发 Reddit 后**前 2 小时守评论区**（到北京 23:30），每条都回——早期互动率决定能不能上热门。
3. X 的 thread 发完后 30 分钟内自己顶一条"补充一个技术细节"，把技术向用户引到评论区。
4. IH 最后发，因为它是"讲故事"的长内容，适合承接已经被前三个渠道触达、愿意深读的人。
5. 四个渠道**用各自的 UTM 链接**（第 1.2 节），别用裸链——否则第 1 节全白做。
6. 24 小时内人肉守完，第二天按 `GROWTH.md` 第八节填表，看各渠道单访客收入再决定把时间挪给谁。
