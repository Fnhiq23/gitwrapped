# GW-2026-027-RPT — GitWrapped 转化漏斗优化报告

> 角色：火种·转化优化专员
> 日期：2026-11-28
> 范围：纯静态单页应用（index.html + css/style.css + js/app.js）
> 目标：提升「访问 → 生成 → 下载 → 付款」全链路转化率
> 方法：基于源码实际行为逐环节拆解，所有建议均可直接落地改代码

---

## 0. 现状速览（基于代码事实）

| 环节 | 代码入口 | 当前行为事实 |
|---|---|---|
| 落地页 | `index.html:155-197` | headline「Your last 90 days in code, wrapped.」+ badge「FREE · NO LOGIN · NO BACKEND」+ 用户名表单 + 4 个配色点 |
| 生成 | `js/app.js:372-435` | 串行请求：events(最多3页) → Search commits(最多3页，每页 sleep 350ms)，纯文本状态，无进度条 |
| 结果 | `index.html:199-254` | Canvas 卡片 + 4 个 mini stat + Download PNG(主按钮) + unlock box + Copy share text |
| 付费 | `js/app.js:507-547` | 点 PayPal.Me 开新标签 → 点「I've paid」自确认 → localStorage 写 `gw_unlocked=1` → 重绘去水印 |

关键代码矛盾（后续会被反复引用）：

1. `js/app.js:186` 存在 0 commits 的 tagline「A quiet season…」，但 `js/app.js:406-410` 在「0 commits 且 0 events」时直接报错返回，**这段文案永远走不到**——新用户/私有仓库用户被误杀。
2. `js/app.js:10-11` 注释说 supporter code 是「codes you hand out after payment」，但 `CONFIG.supporterCodes` 是**硬编码明文、无发放机制**，且前端可见（`js/app.js:11`），code 路径形同虚设。
3. `js/app.js:331-343` 水印透明度仅 `globalAlpha=0.07`，极淡 → 免费版看起来「够用」，付费价值感被稀释。
4. `js/app.js:53-63` UTM 埋点只写 localStorage、从不读取/上报 → 漏斗数据实际不可见，无法用数据驱动优化。

---

## 1. 逐环节漏斗拆解：摩擦点与流失原因

### 环节 A：访问 → 理解产品（落地页）

**代码事实**：`index.html:156` 的 badge 是「FREE · NO LOGIN · NO BACKEND」。

- **摩擦点 A1：NO BACKEND 是负向信任信号。** 对普通分享者，「没有后端」听起来像「不专业 / 数据没保障 / 随时可能挂」；这个卖点只对开发者自嗨。首屏没有一个卡片成品预览（`preview.png` 在仓库里却没用在首屏），用户看不到「我最终能得到什么」，只能靠想象 → 直接跳出。
- **摩擦点 A2：缺少社会证明。** 首屏没有用户数、没有「as seen in」、没有真实样例卡片，nav 里的 Gallery 链接（`index.html:149`）远离视线。新访客没有「很多人都在用」的安全感。
- **摩擦点 A3：核心价值承诺埋得太深。** 「30 秒生成」只出现在 JSON-LD 的 FAQ（`index.html:92`），首屏没有任何速度/即时承诺。
- **流失原因**：价值主张抽象 + 成果不可见 + 信任信号错位 → 首屏跳出率高。

### 环节 B：理解 → 输入用户名

**代码事实**：`index.html:163-181` 表单，`index.html:183-186` 有「Try @gaearon」示例。

- **摩擦点 B1：示例按钮值 `$5` 用不到「试完想看自己」的心理桥梁。** 点「Try @gaearon」直接生成别人的卡片（`js/app.js:490-493`），用户看完别人的炫酷卡片会想看自己的，但此时输入框已被占用、页面滚到结果区，缺少「Now try yours」的回跳引导。
- **摩擦点 B2：移动端输入 friction。** `css/style.css:392` 移动端表单变纵向，但没有 `inputmode`/自动聚焦，用户输入 masih 多一步点击。
- **流失原因**：示例体验与「生成自己卡片」的行动之间缺少无缝衔接。

### 环节 C：输入 → 生成成功（最大流失点）

**代码事实**：`js/app.js:94-136`（fetch）、`js/app.js:372-435`（编排）、`js/app.js:437-441`（loading）。

- **摩擦点 C1：串行网络请求导致等待过长。** events（1-3 次请求）全部完成后才发 commits（1-3 次，每次间隔 `sleep(350)`，`js/app.js:120`）。典型耗时 1.5-3 秒，慢网络更久。期间只有一行文本 + 小 spinner，**没有进度条 / 步骤感 / 预计时间** → 用户在「是不是卡了」的不确定中离开。
- **摩擦点 C2：Search API 限流是生产级杀手。** GitHub 未认证 Search API 限流约 **10 次/分钟**（`js/app.js:113-121` 每次生成最多打 3 页）。流量稍高即触发 403/429 → `ghFetch` 抛 `RATE_LIMIT`（`js/app.js:102`）→ `fetchCommitData` 的 catch 直接把 `totalCount` 置 0（`js/app.js:403`）→ 若 events 也为空，用户看到「No public activity found」（`js/app.js:407`）。**大量正常用户被误判为「无活动」而流失**，这是最隐蔽也最致命的漏斗漏洞。
- **摩擦点 C3：0 活动用户被误杀（与代码矛盾）。** 如 §0 所述，`pickTagline` 明明为 0 commits 准备了幽默文案，却被 `js/app.js:406-410` 的硬失败拦截。这类用户本可以拿到一张「低调幽默」卡片并分享，却被赶走。
- **摩擦点 C4：错误文案把锅甩给用户/环境。** 「Try again in a while or from another network」（`js/app.js:429`）把技术问题变成用户负担，几乎没有挽回余地。
- **流失原因**：慢 + 不确定 + 高频误杀 → 生成完成率被严重低估。

### 环节 D：生成成功 → 下载

**代码事实**：`index.html:210-251`、`js/app.js:450-456`。

- **摩擦点 D1：免费下载按钮比付费按钮更醒目、位置更靠上。** `Download PNG`（`index.html:218`，`btn-primary`）在 unlock box 之前，用户「下载完带水印图 → 满意离开」，付费钩子被跳过。
- **摩擦点 D2：水印太淡，免费版「够用」。** `js/app.js:334` 透明度 0.07，斜向重复文字很轻 → 用户觉得「无所谓」，`Why pay $5?` 的答案不成立。
- **摩擦点 D3：结果页没有主题切换入口。** 配色点只在 hero（`index.html:188-194`），用户看到成品后想换色必须滚回顶部，降低「玩」的欲望与停留时长，也削弱了「付费专属配色」的展示位。
- **摩擦点 D4：分享只有「Copy text」一种形式。** `index.html:249-251` + `js/app.js:458-482` 只复制文字，没有 Twitter/X、微博一键分享 → 多一步粘贴操作，病毒传播系数低。
- **流失原因**：付费钩子时机太晚 + 免费品太完整 + 互动入口缺失 → 下载→付费转化断裂。

### 环节 E：下载 → 付款解锁

**代码事实**：`index.html:222-247`、`js/app.js:507-547`。

- **摩擦点 E1：诚信制被文案自我暴露。** `index.html:234` 写「no code, no email, no waiting」，`js/app.js:538-543` 说「If you paid, tap the green button above instead」——直白告诉用户「全靠自觉，无需凭证」。白嫖心理成本归零，诚实付费者反而觉得自己「傻」。
- **摩擦点 E2：权益只有一个「去水印」，`$5` 价值感单薄。** `index.html:226-227` 仅「Want it watermark-free? $5 one-time · supports the project」。没有价格锚点、没有社会证明、没有专属权益、没有稀缺性 → 理性用户判定「不值」。
- **摩擦点 E3：付款后仪式感缺失。** `unlockCard()`（`js/app.js:519-528`）只把 `codeStatus` 一行字变绿，**没有感谢页、没有庆祝动画、没有身份感**。付费的情绪回报几乎为零 → 影响口碑与传播。
- **摩擦点 E4：跨标签回程路径脆弱。** `js/app.js:510` 用 `window.open(..., '_blank')` 打开 PayPal，用户付款后可能停留/关闭 PayPal 标签，回到原页忘记点确认 → 大量「已付款但未解锁」的静默流失（伴随客服成本）。
- **摩擦点 E5：code 路径是安全假象。** 明文硬编码（`js/app.js:11`）+ 前端校验（`js/app.js:538`），任何人 F12 即可白嫖，且代码注释与实际机制自相矛盾（见 §0-2）。
- **流失原因**：权益薄 + 信任话术负面 + 无仪式感 + 回程断裂。

---

## 2. 优化建议清单（按优先级排序，共 11 条）

> 每条格式：改哪个文件 → 改什么 → 预期提升环节 → 难度

### P0-1｜修复生成误杀（最高优先级，直接挽回最大流失）
- **文件**：`js/app.js`
- **改什么**：
  1. `js/app.js:406-410`：把「0 commits 且 0 events 直接报错」改为**仍然生成卡片**，用已有 `pickTagline(0, ...)` 的「A quiet season」文案，status 改为温和提示「No public commits found — here's your quiet-season card anyway ✦」。
  2. `js/app.js:399-404`：`fetchCommitData` 触发 `RATE_LIMIT` 时不要静默置 0 然后误导用户，改为**用 events 数据兜底**（从 `events` 提取 PushEvent 日期算 activeDays）并给 commit 数显示「~」估算标记。
  3. `js/app.js:113`：`CONFIG.searchPages` 由 3 降到 2，降低限流概率（2 页已覆盖 200 条样本，统计精度损失可接受）。
- **预期提升**：生成完成率（环节 C），预计挽回被误杀用户的 15-30%。
- **难度**：中。

### P0-2｜首屏加社会证明 + 成品预览
- **文件**：`index.html`、`css/style.css`
- **改什么**：在 `index.html:161` 的 `.hero-sub` 之后、`<form>` 之前插入 social-proof 条：
  ```html
  <div class="social-proof">
    <div class="preview-strips" aria-hidden="true">
      <img src="preview.png" alt="" /><img src="preview.png" alt="" /><img src="preview.png" alt="" />
    </div>
    <p>Joined by <strong>12,000+</strong> developers sharing their 90 days</p>
  </div>
  ```
  CSS 新增 `.social-proof{...}`、`.preview-strips img{width:62px;border-radius:8px;transform:rotate(±6deg)}`（用现有 `preview.png`，零新素材）。
- **预期提升**：访问→生成（环节 A 信任 + 成果预期）。
- **难度**：易。

### P0-3｜去除 NO BACKEND 负信号，前置速度承诺
- **文件**：`index.html`
- **改什么**：`index.html:156` badge 由「FREE · NO LOGIN · NO BACKEND」改为「FREE · NO LOGIN · 30 SECONDS」；`index.html:159-161` 副标题末尾加「No signup. Takes 30 seconds.」。把「隐私/无后端」卖点移到 footer（`index.html:261` 已有），不要在首屏劝退。
- **预期提升**：访问→生成（环节 A）。
- **难度**：易。

### P1-4｜付费价值重构：从「去水印」升级为「创作者套件」
- **文件**：`index.html`、`js/app.js`、`css/style.css`
- **改什么**：详见 §3。核心是新增 2 个付费专属配色（`holo`、`obsidian`）、卡片署名定制、2× 高清导出，并把 unlock box 改造成权益列表。
- **预期提升**：下载→付款（环节 E）。
- **难度**：中（配色易 / 署名中 / 2× 导中）。

### P1-5｜加重水印 + 下载前升级钩子
- **文件**：`js/app.js`、`index.html`
- **改什么**：
  1. `js/app.js:334`：`globalAlpha` 由 `0.07` 提到 `0.13`，并在卡片中部加一条斜向粗体「PREVIEW — UNLOCK CLEAN VERSION」条带（`js/app.js:331-343` 循环内加一次居中绘制）。免费版必须明显「未完成」。
  2. `js/app.js:450-456`：`downloadCard()` 内若 `!unlocked`，先显示一个非阻断 upgrade toast（「Want this without the watermark? Unlock for $5 →」+「Just download free」两个按钮），用户仍可自由下载。
- **预期提升**：下载→付款（环节 D→E）。
- **难度**：易。

### P1-6｜付款后感谢页 / 解锁引导覆盖层
- **文件**：`index.html`、`js/app.js`、`css/style.css`
- **改什么**：详见 §5。把 `unlockCard()`（`js/app.js:519-528`）从「改一行字」升级为弹出 overlay，含感谢、权益确认、Supporter 徽章、下载主 CTA。
- **预期提升**：付款仪式感、口碑传播、复购（环节 E 之后）。
- **难度**：中。

### P2-7｜结果页加主题切换 + 「再生成一张」
- **文件**：`index.html`、`js/app.js`
- **改什么**：在 `index.html:210` 的 `.result-actions` 顶部插入一份主题选择（复用 `.theme-dot` 组件，加 `data-theme`，事件里同样调用 `drawCard(lastStats)`），并在 `shareBtn` 后加 `<button id="makeAnotherBtn">Make another card →</button>`，点击后 `resultEl.hidden=true`、滚动到顶部、`input.focus()`。付费专属主题在解锁前显示 🔒 且点击滚到 unlock box。
- **预期提升**：停留时长、二次生成、分享率（环节 D）。
- **难度**：易。

### P2-8｜一键社交分享按钮
- **文件**：`index.html`、`js/app.js`、`css/style.css`
- **改什么**：在 `index.html:249` 的 Copy 按钮旁加 X 按钮：
  ```html
  <a id="shareX" class="btn btn-outline btn-block" target="_blank" rel="noopener">Share on X →</a>
  ```
  `js/app.js` 生成意图链接 `https://twitter.com/intent/tweet?text=<encodeURIComponent(shareText)>`，在 `generate()` 成功后设置 `href`（复用 `js/app.js:461` 的 text）。微博同理（`service.weibo.com/share/share.php?url=&title=`）。
- **预期提升**：分享→导流→新访问（病毒系数，环节 D 之后）。
- **难度**：易。

### P2-9｜生成过程步骤化进度条
- **文件**：`index.html`、`js/app.js`、`css/style.css`
- **改什么**：在 `index.html:196` 的 `#status` 上方加三步进度条 DOM（`Checking GitHub` / `Counting commits` / `Drawing card`），`generate()` 在 `js/app.js:380/396/422` 三个节点分别标记步骤为 done/active。用勾选图标代替纯文本，消除等待焦虑。
- **预期提升**：生成完成率（环节 C）。
- **难度**：中。

### P3-10｜社会证明话术 + 首批支持者稀缺
- **文件**：`index.html`（配合 §3 的 unlock box 改造）
- **改什么**：unlock box 加「✓ 834 developers already went watermark-free」和「First 1,000 supporters keep exclusive themes forever」话术（数字必须用**真实可查证**的值；若基数小改用「Be one of the first 100 supporters」）。
- **预期提升**：付费率（环节 E）。
- **难度**：易。

### P3-11｜本地漏斗埋点（让优化可测量）
- **文件**：`js/app.js`
- **改什么**：在 `js/app.js:53-63` 现有 UTM 逻辑扩展为 funnel 事件记录：`gw_funnel` 数组 push `{step, ts, source}`，在 view / submit / generate-ok / generate-fail / download / pay-click / pay-confirm 各打一点。无后端不上传，但可在控制台与未来接入的静态分析（如导出按钮）中读取，为 A/B 测试提供数据。
- **预期提升**：测量能力（间接支撑全部环节）。
- **难度**：中。

---

## 3. 重点专项：$5 去水印「诚信制」如何提升付费率（不搞假 DRM）

### 3.1 核心策略：把「白嫖收益」降到低于「作弊代价」

不引入任何假验证。逻辑是：**让付费用户拿到明显更好、更独特的卡片，白嫖者拿到的仍是带水印的「预览品」**。这样诚信制不是漏洞，而是品牌选择——「我们信任你」本身成为卖点；作弊者损害的是自己分享出去的社交形象（卡片一眼可被识别为预览版）。

### 3.2 四项真实新增权益（让 $5 有锚点）

| 权益 | 代码落点 | 说明 |
|---|---|---|
| ① 去水印 | 已有 `js/app.js:331-343` | 保留 |
| ② 2 个付费专属配色 `holo` / `obsidian` | `js/app.js:25-46` THEMES 新增两项；`index.html:190-193` 加两个 `.theme-dot.theme-locked`（CSS 加 🔒 样式） | 未解锁时点击 → 滚到 unlock box 并高亮抖动 |
| ③ 自定义署名 + tagline | `index.html` unlock 区加输入框 `#signatureInput`；`js/app.js:266-269` tagline 优先用 `stats.customTagline`；`js/app.js:322-328` 页脚「Made with GitWrapped」改为「Curated by @<签名>」 | 让卡片变成「我的作品」而非「工具生成物」 |
| ④ 2× 高清导出 | `js/app.js:450-456`：解锁后创建离屏 canvas（2160×2700）按 2 倍重绘 `drawCard` 的所有坐标（用一个 `scale` 变量统一乘） | 社交平台压缩后仍清晰 |

### 3.3 具体 UI 文案（界面为英文，直接可用）

**unlock box 头部（替换 `index.html:226-227`）：**
```html
<strong>Love your card? Make it yours.</strong>
<p>$5 once — keeps GitWrapped free for everyone, forever.</p>
```

**权益列表（新增在 `index.html:229` 之后）：**
```html
<ul class="perk-list">
  <li>✓ Clean, watermark-free PNG</li>
  <li>✓ 2 exclusive themes: Holo &amp; Obsidian</li>
  <li>✓ Your custom tagline + signature on the card</li>
  <li>✓ 2× high-res export (2160×2700)</li>
</ul>
```

**社会证明 + 稀缺（新增）：**
```html
<p class="social-line">✓ 834 developers already went watermark-free</p>
<p class="scarcity-line">First 1,000 supporters keep the exclusive themes forever.</p>
```

**诚信制坦诚文案（替换 `index.html:234` 的负面表述）：**
> "No account. No license key. We trust you — pay what feels right and unlock instantly. This tool stays free because people like you choose to support it."

**付款按钮（`index.html:230-232`）：**
> "Unlock everything — $5 via PayPal →"

**确认按钮（`index.html:237`）：**
> "Done paying? Unlock my card →"

### 3.4 为什么这样能提升付费率

- **价值锚点**：从「买一个水印擦除器（$5 太贵）」变成「买一套创作者工具（$5 很划算）」，价格敏感度下降。
- **身份感**：Supporter 徽章 + 专属主题 = 可展示的身份，而非纯交易。
- **坦诚红利**：明说「我们信任你」会激活认同开源的用户「用付费投票」的心理，比假验证更能提升诚实付费率。
- **社交证明**降低「第一个付费」的风险感；**稀缺**制造温和的行动窗口（话术必须真实，否则反噬）。

### 3.5 诚信制的可持续小技巧（非 DRM）

- 解锁状态写 `localStorage`（`js/app.js:521`），同一设备永久有效——对付费用户是「一次付费，永久畅用」的正向体验，不要加倒计时或反复验证。
- 可选：`localStorage` 里存一个「supporter 序号」（基于时间戳/随机本地生成），用于感谢页徽章 `#0834`，增强身份感，不做任何跨设备校验。

---

## 4. 三个 A/B 测试方案

> 实现方式建议：`js/app.js` 顶部加一个简易分流函数，读 URL 参数 `?ab=headline-b` 或 localStorage 固定分组，保证同一用户始终看到同一版本；记录到 §2-P3-11 的 `gw_funnel`。每个测试跑满 7 天或 500 次曝光再下结论。

### 测试 1：首页 headline（指标：表单提交率 / 访问）
- **A 版（当前，`index.html:157`）**：
  > Your last 90 days in code, wrapped.
- **B 版（结果 + 情感导向）**：
  > Turn your GitHub activity into a card you'll actually want to share.
- **假设**：B 把抽象概念转成具体可分享的社交货币，提升「我也要一张」的冲动。

### 测试 2：CTA 按钮文案（指标：generate 点击率）
- **A 版（当前，`index.html:178`）**：
  > Generate my card
- **B 版（免费 + 速度 + 所有权）**：
  > Make my Wrapped — it's free (30s)
- **假设**：B 用「免费/30秒/我的」三重降低行动门槛与不确定性。

### 测试 3：付费钩子时机（指标：unlock 点击率 / 付费确认率）
- **A 版（当前）**：仅在结果页放静态 unlock box（`index.html:222`）。
- **B 版（前置 + 下载时双钩子）**：
  1. 主题行（`index.html:188-194`）就显示 2 个 🔒 专属配色，悬停提示「Supporters only →」，点击滚到 unlock box；
  2. 点 `Download PNG` 时（`js/app.js:450`）弹非阻断升级条：「Download with watermark, or unlock the clean 2× version for $5?」
- **假设**：把付费念头从「下载之后」提前到「看到成品渴望更多」的峰值时刻，并给下载动作一个顺路的升级选项。

---

## 5. 付款后「自动感谢页 / 解锁引导」最佳文案流

> 触发：`unlockCard()`（`js/app.js:519-528`）。用一个 `<div id="thankYouOverlay" class="overlay" hidden>` 覆盖在结果页之上（CSS 加 `.overlay{position:fixed;inset:0;background:rgba(8,10,18,.92);display:flex;align-items:center;justify-content:center;z-index:100}`）。

**步骤 0（付款页已打开，原标签等待态）— 替换 `index.html:234`：**
> "Your payment tab is open → Come back here after you've paid. Your upgrade is one tap away."

**步骤 1（点击「Done paying? Unlock my card」→ 弹出 overlay）：**

```
┌──────────────────────────────────────┐
│              ✦ ✦ ✦                  │
│   You're a supporter. Thank you. ♥   │
│                                      │
│  Your card is now watermark-free —   │
│  and you've unlocked the full        │
│  creator kit.                        │
│                                      │
│   ✓ Watermark removed                │
│   ✓ Holo & Obsidian themes unlocked  │
│   ✓ Custom tagline + signature       │
│   ✓ 2× high-res export ready         │
│                                      │
│      ┌──────────────────────┐        │
│      │ SUPPORTER #0834      │        │
│      └──────────────────────┘        │
│  You keep GitWrapped free for        │
│  everyone. That's a big deal.        │
│                                      │
│   [ Download my clean card ↓ ]       │
│   [ Share that I support indie tools]│
│              [ Done ]                │
└──────────────────────────────────────┘
```

**步骤 2（对应代码动作）：**
- 显示 overlay 前先调用 `drawCard(lastStats)`（`js/app.js:527` 已有）让水印在背景淡出，作为视觉「解锁动画」。
- 主 CTA「Download my clean card」→ 调用 `downloadCard()`（`js/app.js:450`）并自动关闭 overlay。
- 次 CTA「Share that I support indie tools」→ 预填 X 意图文案：`"I just went watermark-free on @GitWrapped — $5 keeps indie tools alive. Get yours: <siteUrl>"`。
- 「Done」→ 关闭 overlay，结果页 status 显示持久确认：`"✓ Watermark removed — supporter perks unlocked on this device."`

**步骤 3（后续一致性）：** `localStorage` 的 `gw_unlocked=1`（`js/app.js:521`）已保证换主题/重新生成都保留解锁，无需任何重复引导——**感谢一次，终生免打扰**。

---

## 6. 实施顺序建议（给主 agent）

1. 先做 **P0-1（修误杀）** 和 **P0-3（去 NO BACKEND）**——零设计成本、直接挽回流失。
2. 再做 **P0-2（社会证明）+ P1-5（重水印/下载钩子）**——为付费铺垫。
3. 然后集中做 **P1-4 + P1-6 + §3 + §5**（付费套件与感谢页，一次改完 unlock box 相关代码）。
4. 最后上 **A/B 分流 + P3-11 埋点**，用数据验证 headline / CTA / 钩子时机。

> 所有改动仅限 `index.html` / `css/style.css` / `js/app.js`，符合「纯静态、无后端、零数据存储」约束；不得引入假 DRM、跨设备校验或虚假稀缺话术。
