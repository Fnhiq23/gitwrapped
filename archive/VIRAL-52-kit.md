# GW-2026-052-CMP · 裂变专属内容包（3 大场景 / 15 条英文成稿 / 10 个触发点）

> **产物编号：GW-2026-052-CMP** ｜ 类型：CMP ｜ 状态：ACTIVE ｜ 生成：2026-11-29
> 角色：燎原·全球推广组裂变弹药专员 ｜ 项目：GitWrapped（MIT 开源、纯前端、零登录、零后端）
> 落地页：`https://fnhiq23.github.io/gitwrapped/` ｜ 收款：`https://paypal.me/fnhiq23/5USD`
>
> **本文件与前三波不重复**：`AMMO-29` 是发布弹药（开源新闻点 + 30 天日历），`AMMO-46` 是变现文案（冷私信/社交短帖/质疑回复/寻价），`COPY-34` 是 5 篇成品文章。本波唯一主题是**用户分享时自带邀请**，全部内容服务于「分享 → ref → 新用户 → 回激励」闭环。
>
> **统一追踪后缀（15 条全部复用）**：
> `?ref=CODE&utm_source=CODE&utm_medium=<渠道>&utm_campaign=viral052&utm_content=<编号>`
> 其中 `CODE` 必须替换为分享者自己的邀请码（≤40 字符，建议 `v52-<你的GitHub用户名>`，如 `v52-alice`）；`<渠道>` 与 `<编号>` 按第 3 节表格填写。
>
> **诚实声明（数字口径）**：本文件不含任何用户数、收入额、邀请转化率或已达邀请数。所有「15 条 / 10 个触发点 / 3 组」均为本次产出的内容数量，不是运营结果。文中提及的产品能力均可在源码核对：90 天窗口与 300 条采样（`js/app.js:21-34`）、免费 4 主题 + 付费 2 主题（`js/app.js:37-71`）、$5 去水印 + 自定义署名 + 2160×2700 导出（`js/app.js:535-552`）、来源只存本机 `localStorage`（`js/app.js:78-99`）。**分享本身不会去水印、不会解锁付费主题**，文案不承诺这一点。

---

## 0. 使用前置说明（必读）

1. **内置分享按钮当前不带邀请码**：`js/app.js:562-574` 复制的文案是 `Get your own 👉 <siteUrl>`，没有 `?ref=`。本包的 15 条是「带 ref 的手动变体」，用于替换按钮文案、置入 toast、画廊提示或让用户手动粘贴；不要对外声称按钮已自动附加邀请。
2. **为什么 `utm_source` 也要写成 CODE**：`js/app.js:81` 的规则是 `p.get('utm_source') || p.get('ref')`——`utm_source` 优先级高于 `ref`。若邀请链接只带 `ref=CODE` 却另挂了 `utm_source=x`，记录的来源会变成 `x`，邀请人丢失。因此本包统一让 `utm_source=CODE` 与 `ref=CODE` 同值，`utm_campaign`/`utm_content` 仅作元数据随链接携带。
3. **来源字符串被截断到 40 字符**（`js/app.js:83`），邀请码务必短；中文/空格可能影响可读性，建议纯 ASCII。
4. **回激励没有后端**：`localStorage` 只存在于**被邀请者自己的浏览器**，创始人无法跨设备聚合。所谓「回激励」是社交回执 + 人工致谢位，不是自动积分、返现或解锁。见第 2 节。

---

## 1. 裂变文案 15 条（英文成品，可直接复制）

> 复制时把 `CODE` 换成你自己的邀请码；`utm_content` 已按编号写死，便于 dashboard 归因。
> 每条末尾的传播钩子（hook）单独标注，方便二次加工成标题/签名。

### A 组 · 分享诱导（5 条）

> 用户**刚生成/刚下载卡片**时看到，目标是让他把卡片和邀请链接一起发出去。
> 诱导点使用「成套对比 / 解锁对话 / 帮朋友也做一张」，**不**承诺分享能解锁付费功能。

---

**A1｜两卡片才叫记分牌（生成后主投）**
```
My 90 days are on a card now. One card is a screenshot; two cards are a scoreboard. Send this to the one person who should compare: https://fnhiq23.github.io/gitwrapped/?ref=CODE&utm_source=CODE&utm_medium=invite&utm_campaign=viral052&utm_content=a1
```
> Hook：*One card is a screenshot. Two cards are a scoreboard.*
> 中文要点：把「分享」重新定义为让内容从截图变成排行榜，不牵扯付费。

---

**A2｜诚实版「解锁」（反套路，可信度最高）**
```
Sharing won't remove the watermark — that's the $5 button. It unlocks the only thing that actually matters: someone willing to look at your card. Send it: https://fnhiq23.github.io/gitwrapped/?ref=CODE&utm_source=CODE&utm_medium=invite&utm_campaign=viral052&utm_content=a2
```
> Hook：*It unlocks the only thing that matters: someone who'll look.*
> 中文要点：先主动否认「分享解锁付费」，再给「解锁对话」这个真实回报，避免虚假诱导。

---

**A3｜帮朋友也做一张（30 秒）**
```
This took me 30 seconds. Yours will too. Make one and let's find out who actually shipped more in the last 90 days: https://fnhiq23.github.io/gitwrapped/?ref=CODE&utm_source=CODE&utm_medium=invite&utm_campaign=viral052&utm_content=a3
```
> Hook：*30 seconds. Who actually shipped more?*
> 中文要点：低门槛 + 同侪比较，把邀请包装成「帮我解决一个悬念」。

---

**A4｜下载后二次引导（下载完成 toast）**
```
Card downloaded. The image is yours; the link is the part that travels. Drop it where your friends are and let them generate their own 90 days: https://fnhiq23.github.io/gitwrapped/?ref=CODE&utm_source=CODE&utm_medium=invite&utm_campaign=viral052&utm_content=a4
```
> Hook：*The image is yours. The link is the part that travels.*
> 中文要点：区分「留存图」和「传播链接」，给下载后的下一步明确动作。

---

**A5｜署名卡 + 邀请归属（解锁后/付费用户主投）**
```
Post the card, then leave this link under it. Every friend who makes their own card comes in through your invite — you get the credit, they get a card: https://fnhiq23.github.io/gitwrapped/?ref=CODE&utm_source=CODE&utm_medium=invite&utm_campaign=viral052&utm_content=a5
```
> Hook：*You get the credit. They get a card.*
> 中文要点：明确「邀请归属」这一唯一真实的回激励，符合零后端能力边界。

---

### B 组 · 邀请拉新（5 条）

> 发给**具体的人**（熟人 / 队友 / 求职者 / 公开帖），核心是社交货币：「看我的 90 天」+「你也有专属卡」。

---

**B1｜发给老朋友（看我的 90 天）**
```
Hey — I made a card of my last 90 days on GitHub. One number, slightly humbling. Here's mine, and here's yours: https://fnhiq23.github.io/gitwrapped/?ref=CODE&utm_source=CODE&utm_medium=dm&utm_campaign=viral052&utm_content=b1 — no login, takes 30 seconds.
```
> Hook：*Here's mine. Here's yours.*
> 中文要点：先给自己的卡（社交货币），再给对方的入口；「slightly humbling」自嘲降低炫耀感。

---

**B2｜发给队友（团队悬念）**
```
Team question: who actually shipped the most in the last 90 days? I made my card. Make yours and let's settle it: https://fnhiq23.github.io/gitwrapped/?ref=CODE&utm_source=CODE&utm_medium=dm&utm_campaign=viral052&utm_content=b2
```
> Hook：*Make yours and let's settle it.*
> 中文要点：用「未解问题」驱动回复，比「支持一下」更容易被点开。

---

**B3｜发给正在求职的朋友（你也有专属卡）**
```
You mentioned the job hunt — a 90-day GitHub card is a cleaner way to show you code than saying "I code a lot". You can drop it into a resume or personal site. Make yours: https://fnhiq23.github.io/gitwrapped/?ref=CODE&utm_source=CODE&utm_medium=dm&utm_campaign=viral052&utm_content=b3 (mine's not flattering, but I posted it anyway.)
```
> Hook：*Cleaner than saying "I code a lot".*
> 中文要点：给具体用途（简历/个人站），不引用未经核实的「很多人都在用」数据。

---

**B4｜公开发帖（别信我的数，查你自己的）**
```
My last 90 days in code, on one card. Don't take my word for the number — check yours instead. One username, 30 seconds: https://fnhiq23.github.io/gitwrapped/?ref=CODE&utm_source=CODE&utm_medium=social&utm_campaign=viral052&utm_content=b4
```
> Hook：*Don't trust my number. Check yours.*
> 中文要点：把炫耀转为邀请，天然适合 X / Bluesky 配图发。

---

**B5｜发给「我最近很卷」的朋友（挑战式）**
```
You said you've been grinding. Cool — prove it. 90 days, one card, no excuses: https://fnhiq23.github.io/gitwrapped/?ref=CODE&utm_source=CODE&utm_medium=dm&utm_campaign=viral052&utm_content=b5 I posted mine, your turn.
```
> Hook：*You said you've been grinding. Prove it.*
> 中文要点：只用于熟人间玩笑语境，不群发；被邀请者自带「应战」动机。

---

### C 组 · 病毒钩子（5 条）

> 短句/梗，适合 X、朋友圈、签名档、评论回复。每条附追踪链接，任何人复制后把 `CODE` 换成自己即可二次传播。

---

**C1｜我的 90 天比你卷**
```
My 90 days out-grinded yours. Prove me wrong: https://fnhiq23.github.io/gitwrapped/?ref=CODE&utm_source=CODE&utm_medium=signature&utm_campaign=viral052&utm_content=c1
```
> Hook：*My 90 days out-grinded yours.*
> 中文要点：最强对比句，天然引发「我比你高」的反驳式参与。

---

**C2｜你也有专属卡**
```
You have a 90-day card too. You just haven't looked yet: https://fnhiq23.github.io/gitwrapped/?ref=CODE&utm_source=CODE&utm_medium=signature&utm_campaign=viral052&utm_content=c2
```
> Hook：*You already have one. You just haven't looked.*
> 中文要点：把「生成」说成「发现已存在的东西」，降低行动门槛。

---

**C3｜数字不会撒谎**
```
The commit count doesn't lie. Mine didn't flatter me either: https://fnhiq23.github.io/gitwrapped/?ref=CODE&utm_source=CODE&utm_medium=social&utm_campaign=viral052&utm_content=c3
```
> Hook：*The count doesn't lie.*
> 中文要点：自嘲式真实感，避免「晒数据」的攻击性。

---

**C4｜连续天数会告状**
```
My longest streak says I was consistent once. Your card will tell on you too: https://fnhiq23.github.io/gitwrapped/?ref=CODE&utm_source=CODE&utm_medium=social&utm_campaign=viral052&utm_content=c4
```
> Hook：*Your card will tell on you.*
> 中文要点：不写具体天数（不编造），用「tell on you」制造轻幽默。

---

**C5｜签名档通用款**
```
90 days. One card. No excuses. Make yours: https://fnhiq23.github.io/gitwrapped/?ref=CODE&utm_source=CODE&utm_medium=signature&utm_campaign=viral052&utm_content=c5
```
> Hook：*90 days. One card. No excuses.*
> 中文要点：三段式节奏，长度适合 GitHub / X 签名档长期挂载。

---

## 2. 裂变闭环设计说明

### 2.1 闭环总览（每条文案都走同一条链）

```
文案里的邀请链接（?ref=CODE + utm_source=CODE）
  → 新用户点开：app.js:80-88 读取来源，写 gw_source / gw_visits+1
  → 新用户生成卡：funnel('view'→'submit'→'generate-ok')，每条都带 source
  → 新用户下载/付费：funnel('download' / 'pay-click' / 'pay-confirm')
  → 新用户看到自己的卡，再次复制本包文案：CODE 换成他自己的
  → 回到第一步（下一轮裂变）
```

**回激励（零后端，三层，均非自动发奖）**：
1. **可见回执**：被邀请者本机的 `gw_source` 里存着邀请人的 CODE；他在 `dashboard.html` 能看到「我来自谁」。这是邀请人唯一被「看见」的路径。
2. **社交回执**：B/C 组的挑战/对比钩子被二次传播时，原始邀请人的 CODE 随链接继续扩散。
3. **人工致谢位**：运营者定期查看各渠道导出的 CSV，手动在画廊/README 致谢 top inviters。**明确是人工运营，不是积分、返现或自动解锁**。

### 2.2 逐条闭环映射

| 编号 | 分享/邀请动作 | ref 如何写入 | 新用户落点 | 回激励形态 |
|---|---|---|---|---|
| A1 | 生成后触发成套对比 | 邀请码随链接进入对方 `gw_source` | 对方点开→生成自己的卡 | 对比结果促使对方回贴，邀请码继续扩散 |
| A2 | 下载后诚实版「解锁」 | 同上 | 同上 | 「解锁对话」的社交回报 |
| A3 | 帮朋友做一张 | 同上 | 30 秒生成 | 悬念揭晓时邀请人被提及 |
| A4 | 下载完成 toast | 同上 | 同上 | 链接 = 传播载体，图片 = 留存 |
| A5 | 解锁后署名卡邀请 | 同上 | 同上 | `utm_content=a5` 标记「付费用户邀请」层级 |
| B1 | 私聊发自己+对方的卡 | 同上 | DM 点开→生成 | 熟人关系自带回执 |
| B2 | 团队悬念邀请 | 同上 | 队友生成→比较 | 结果回流到团队对话 |
| B3 | 求职场景价值邀请 | 同上 | 生成→放简历 | 受助者主动反馈 |
| B4 | 公开帖「查你自己的」 | 同上 | 公开帖点开 | 转发链保留邀请码 |
| B5 | 熟人挑战式邀请 | 同上 | 应战式生成 | 挑战关系天然回帖 |
| C1–C5 | 签名/短句长期挂载 | 任何人复制后替换 CODE | 长尾点击进入 | 邀请码随每次复制继续扩散 |

### 2.3 零后端归因方式（能做什么 / 不能做什么）

**能做的（真实实现，可核对源码）**
- `js/app.js:78-88`：读 `utm_source` 或 `ref` → `gw_source={source, at}`（source ≤40 字符），`gw_visits`+1。
- `js/app.js:90-99` + `511/552/591/613/641/699/736/756`：每个行为写 `gw_funnel`，含 `view / submit / generate-ok / download / pay-click / pay-confirm / locked-theme-click / toast-upgrade`，每条都带 source。
- `dashboard.html` / `growth-dashboard.html`：读取本机 `localStorage` 展示来源分布与漏斗，支持导出 CSV。

**不能做的（必须如实告知）**
- 无法跨用户聚合：数据只在**每个用户自己的浏览器**里；创始人看不到全局邀请树。
- 直访不记来源（`dashboard.html:230` 显示 `direct`）。
- `utm_campaign` / `utm_content` **不被 app.js 读取**，仅随链接保留，供导出 CSV 或将来接入外部统计时使用。
- 无 cookie / 无服务器日志 / 无跨设备追踪；因此**无法自动给邀请人发奖**，也不应承诺。

---

## 3. UTM 参数规范（统一命名表）

### 3.1 参数字典

| 参数 | 命名规则 | 取值示例 | 说明 |
|---|---|---|---|
| `utm_source` | 邀请链接＝邀请码 CODE（≤40 字符，ASCII）；公开渠道＝平台名 | `v52-alice` / `x` / `dm` / `signature` / `gallery` / `embed` | **app.js 优先读它**，所以邀请链接必须把它写成 CODE，否则邀请人丢失 |
| `ref` | 与 `utm_source` 同值（邀请链接必填） | `v52-alice` | app.js 在缺 `utm_source` 时读它；这里是冗余兜底 |
| `utm_medium` | 固定枚举，见下表 | `invite` / `dm` / `social` / `signature` / `embed` | 描述传播机制，不描述人 |
| `utm_campaign` | 本波固定 | `viral052` | 与 `launch` / `opensource` / `wrapped034` / `money046` 隔离 |
| `utm_content` | `<编号>-<语义标签>`，小写连字符 | `a1-scoreboard` / `c1-outgrind` | 精确区分 15 条文案，用于 A/B 与二次传播追踪 |

### 3.2 15 条对照表（直接抄）

| 编号 | 场景 | `utm_source` | `utm_medium` | `utm_content` |
|---|---|---|---|---|
| A1 | 分享诱导·成套对比 | CODE | `invite` | `a1-scoreboard` |
| A2 | 分享诱导·诚实解锁 | CODE | `invite` | `a2-honest-unlock` |
| A3 | 分享诱导·帮朋友 | CODE | `invite` | `a3-30seconds` |
| A4 | 分享诱导·下载后 | CODE | `invite` | `a4-link-travels` |
| A5 | 分享诱导·署名邀请 | CODE | `invite` | `a5-get-credit` |
| B1 | 邀请拉新·老朋友 | CODE | `dm` | `b1-mine-and-yours` |
| B2 | 邀请拉新·队友 | CODE | `dm` | `b2-settle-it` |
| B3 | 邀请拉新·求职 | CODE | `dm` | `b3-resume-proof` |
| B4 | 邀请拉新·公开发帖 | CODE | `social` | `b4-check-yours` |
| B5 | 邀请拉新·挑战 | CODE | `dm` | `b5-prove-it` |
| C1 | 病毒钩子·比卷 | CODE | `signature` | `c1-outgrind` |
| C2 | 病毒钩子·你也有 | CODE | `signature` | `c2-already-have-one` |
| C3 | 病毒钩子·不撒谎 | CODE | `social` | `c3-count-doesnt-lie` |
| C4 | 病毒钩子·连续天数 | CODE | `social` | `c4-tell-on-you` |
| C5 | 病毒钩子·签名档 | CODE | `signature` | `c5-no-excuses` |

> 注意：第 1 节 URL 里的 `utm_content` 写的是纯编号（如 `a1`），上表给了更细的语义标签。**二选一，保持一致即可**；建议对外发布前统一替换成上表语义版，便于 dashboard 按文案识别。
>
> 公开渠道（创始人自己发，无个人邀请人）用另一套：`?utm_source=x&utm_medium=social&utm_campaign=viral052&utm_content=c1-outgrind`，不要带 `ref`。

---

## 4. 10 个裂变触发点（用户旅程节点）

| # | 节点 | 真实锚点（源码/页面） | 触发文案 | 形式 | 归因写入 |
|---|---|---|---|---|---|
| 1 | 首屏加载（带 ref 进入） | `js/app.js:756` `funnel('view')` | 「你是通过 @CODE 来的——也做一张」 | 轻量 toast，可关闭 | `gw_source` + `view` |
| 2 | 点击「试试示例」 | `js/app.js:595-598` `tryExample` | A3（30 秒做一张） | 按钮下方提示条 | `submit` / `generate-ok` |
| 3 | 提交生成（等待态） | `js/app.js:589-593` `funnel('submit')` | C2（你也有专属卡） | 等待文案轮播 | `submit`，带 source |
| 4 | 生成成功 | `js/app.js:511` `funnel('generate-ok')` | A1（两卡片记分牌） | 结果区主 CTA | `generate-ok` |
| 5 | 读到成就/tagline | `js/app.js:216-221,306-310` tagline 随数据变化 | C1 / C3 / C4 | 卡片下方钩子行 | 复用 `generate-ok` |
| 6 | 点击锁定主题 | `js/app.js:600-616` `locked-theme-click` | A2（诚实版解锁） | bump 动画 + 提示 | `locked-theme-click` |
| 7 | 下载 PNG 后 | `js/app.js:535-559` `download` + `upgradeToast` | A4（link travels） | 现有 toast 内加邀请按钮 | `download` |
| 8 | 解锁成功/感谢页 | `js/app.js:641,710-714` `pay-confirm` / `thanksDownload` | A5（署名卡邀请） | 感谢页文案 | `pay-confirm` |
| 9 | 画廊浏览他人卡片 | `gallery.html` / `js/gallery.js` | B2 / B4（你也有，来比） | 每卡「做你的」链接 | 带 `utm_source=gallery` |
| 10 | 复访 / 签名档 / 嵌入位 | `index.html:263` `shareBtn` · `embed.js` | C5（签名档通用款） | 长期挂载 + 嵌入组件 | 带 `utm_source=signature/embed` |

> 触发纪律：同一会话最多弹 2 次邀请引导；节点 1/6/7 可关闭且本次不再出现；节点 8 只对已完成解锁者显示；节点 10 是被动曝光，不计「弹窗」。

---

## 5. 合规红线（不可越过）

1. **不诱导虚假分享**：文案不得声称「分享才能看到结果」「分享即去水印/解锁付费主题」。本包 A2 已主动否认该说法；任何新增文案必须延续此口径。
2. **不刷 invite**：不用小号、脚本、互点群、购买流量制造邀请；`ref` 只是来源标签，不绑定返现、积分、抽奖或任何物质奖励。
3. **尊重平台规则**：Reddit / HN 先读版规，不发垃圾私信、不重复 Show HN；X 不刷屏、不发批量雷同 DM；微信生态不做「集赞/分享后解锁」类诱导（违反微信外链规范）；朋友圈钩子只作为个人分享，不组织奖励式转发。
4. **保护隐私**：只读取 GitHub 公开数据；`ref`/`utm_source` 仅作为本机字符串（≤40 字符）写入 `localStorage`，不上传、不跨站同步；不缓存他人隐私数据。
5. **不冒充官方**：GitWrapped 与 Spotify、GitHub 无隶属或背书关系；文案不得暗示官方合作。
6. **不夸大能力**：`dashboard` 数据为本机 localStorage，直访不记、无法跨用户聚合；对外说明归因时如实描述。付费为诚信制人工解锁，不承诺自动校验、发票或退款。
7. **不编造数字**：不写「已有 X 人邀请 / Y 人付款 / Z% 转化」。本文件所有数字均为产出数量或可核验的产品参数。

---

## 6. 发布前检查清单

- [ ] 15 条文案的 `CODE` 已替换为分享者邀请码（≤40 字符、纯 ASCII）。
- [ ] `utm_source` 与 `ref` 同值；邀请链接不带额外 `utm_source=平台名`。
- [ ] `utm_campaign=viral052` 全部一致；`utm_content` 已按第 3.2 节统一为语义版。
- [ ] 无痕窗口验证：点邀请链接 → 生成 → 下载 → 在 `dashboard.html` 看到来源=CODE。
- [ ] 分享按钮文案仍是原版（不带 ref）；本包文案以手动/ toast / 签名档形式投放。
- [ ] 同一会话邀请引导不超过 2 次；可关闭项本次不再出现。
- [ ] 全部文案不含用户数、收入额、转化率等未核实数字。
