# GW-2026-057-CMP · 支付瞬间的价值重构：8 套付费区框架文案

> 编号：**GW-2026-057-CMP** ｜ 类型：CMP / 价值框架 ｜ 状态：ACTIVE ｜ 生成：2026-11-29
> 角色：明价·全球推广组价值框架文案专员 ｜ 项目：GitWrapped（MIT 开源、纯前端、零登录、零后端）
> 产品：<https://fnhiq23.github.io/gitwrapped/> ｜ 收款：<https://paypal.me/fnhiq23/5USD>（诚信制人工解锁）
> 本轮命题：**同一 $5，站在付款按钮前的最后一刻，用不同心理框架重构"我为什么该掏钱"**。
> 与已有材料的关系：`AMMO-46`（20 条变现话术：冷私信 / 社交帖 / 质疑回复 / 寻价）、`VIRAL-52`（裂变文案）已覆盖"触达与传播"，本文**不重复**；只聚焦付费区四要素（标题 / 副文案 / 按钮 / 支付后确认语）。
> 诚实声明：全文**不使用任何用户数、收入额、转化率等未发生的数据**；唯一外部锚点（GitHubCard $19）来自 `INTEL-26-competitors.md:18,36,176`（2026-10-31 第三方目录交叉验证），引用时保留出处口径。PayPal.Me 链接不带 UTM——该页不支持自定义参数。

---

## 0. 八套框架速览

| # | 框架 | 一句话机制 | 安装位置 |
|---|---|---|---|
| 1 | 功能 Feature | 客观罗列权益，对照组基线 | `#unlockBox` 标题区 |
| 2 | 身份 Identity | 署名 = "这是我的作品" | 标题 + 签名输入行提示 |
| 3 | 损失厌恶 Loss Aversion | 已生成的卡上有水印 = 已拥有的东西被稀释 | 标题（生成卡之后展示） |
| 4 | 社交货币 Social Currency | 分享出去别人愿意看 | 标题 + 下载后 toast |
| 5 | 价值观 Values | 用 $5 投票支持开放独立工具 | 标题 + PayPal 前一句话 |
| 6 | 锚定 Anchoring | 对标 $19 竞品，$5 显得便宜 | 标题 + 按钮旁注 |
| 7 | 互惠 Reciprocity | 定制署名卡 + 支持持续开发 | 标题 + 确认语 |
| 8 | 稀缺 Scarcity | 诚实版限量（**必须真实限量方可启用**） | 独立活动位，非默认 |

**四要素统一口径**：以下每套均含 `Title` / `Subtext` / `CTA` / `Confirmation`，英文为可直接上线成稿；中文为机制注解。`Confirmation` 是用户点击"我已付款 → 解锁我的卡"之后看到的确认语，不是 PayPal 到账通知——诚信制下不宣称"已验证付款"。

---

## 1. Feature｜功能框架（对照组基线）

**定位**：不做心理触发，只客观陈述。它是所有 A/B 测试的**对照组（control）**，用来判断"框架化表达"相对于"说明书式表达"是否有增量。

> **Title:** Everything in the creator suite
>
> **Subtext:** One $5 payment, no subscription. Watermark-free PNG, two exclusive themes (Holo & Obsidian), your custom signature and tagline, and a 2160×2700 export. The free card stays free.
>
> **CTA:** Get the creator suite — $5
>
> **Confirmation:** Done. The watermark is off, Holo and Obsidian are unlocked, and 2× export is ready. Thanks for keeping GitWrapped free for everyone.

**中文注解**
- **心理机制**：纯粹的认知fluent（易处理性）——降低不确定性，让理性脑快速核对"我买到什么"。没有损失、身份或情绪按钮，因此是自然的基线。
- **适用场景**：默认状态；流量来源不明确、用户画像混杂时；作为其它框架的对照。
- **风险**：信息完整但缺乏"为什么现在付"的理由，转化率通常偏低；不要为了塞进更多卖点而把副文案写成超过两行——卖点已在 perk-list（index.html:234-239）里，标题区重复一遍即可。

---

## 2. Identity｜身份框架（"署名 = 我的作品"）

**定位**：把 $5 从"买功能"重构为"把我的名字放上去"——产物从"某个工具的示例"变成"我的作品集"。

> **Title:** Your work deserves a clean showcase.
>
> **Subtext:** Put your handle on it, not ours. A watermark-free card with your signature reads like your own work. A "PREVIEW" stamp reads like our ad.
>
> **CTA:** Make it mine — $5
>
> **Confirmation:** It's yours. Your signature is on the card and our name is off it. Go put it somewhere that matters.

**中文注解**
- **心理机制**：所有权效应（endowment / self-expression）。用户刚生成的卡已经被心理上"认领"，此时强调"这上面应该是你的名字，不是我们的水印"，付款动作被重新定义为完成归属，而不是额外消费。对应 `index.html:230` 现有文案 "Make it yours" 的强化版。
- **适用场景**：求职/作品集场景；签名输入框（`signatureRow`）已被用户填写或悬停时——即时结合用户刚输入的内容触发最强。
- **风险**："not ours" 不要写成贬低产品或攻击竞品；免费版仍带署名水印是 MIT 授权条件，付费版去的是"PREVIEW"预览章与营销水印，不是删掉开源版权声明——文案须与 `WATER-47` 的法律边界一致（见第 8 节诚实边界）。

---

## 3. Loss Aversion｜损失厌恶框架（"别让水印稀释它"）

**定位**：付款瞬间最强的一种——用户**已经**生成了卡，投入（90 天数据 + 等待渲染）已成沉没成本，水印是对已有成果的折损。

> **Title:** You already made the card. Don't let a watermark dilute it.
>
> **Subtext:** Ninety days of commits, rendered into one clean card — then a "PREVIEW" stamp across the corner. $5 takes the stamp off for good.
>
> **CTA:** Remove the watermark — $5
>
> **Confirmation:** The stamp is gone. That card now shows exactly what you built.

**中文注解**
- **心理机制**：损失厌恶（Kahneman & Tversky）——同等金额下，"失去已拥有的完整性"比"获得新东西"痛感约 2 倍。关键在于 `subtext` 用 "You already made the card" 把卡片框定为**用户已拥有**、水印框定为**正在被拿走的东西**，从而让付款成为止损而非支出。
- **适用场景**：用户点击过 Download / 看到带水印预览之后立即展示；与 `#upgradeToast`（index.html:274-280）同位置，是该 toast 的高强度替换版本。
- **风险**：不能虚构损失（如"水印会让你丢掉工作"）；"Ninety days of commits" 仅在用户确实生成了 90 天卡时成立，预生成场景不要用；语气须克制，避免制造焦虑——开发者对恐吓式营销反感强烈，过度施压会把人推回免费版并引发差评。

---

## 4. Social Currency｜社交货币框架（"别人愿意看的卡"）

**定位**：把 $5 重构为"买一个值得发出去的形象"，触发晒图/被看见的社交回报。

> **Title:** Share a card people actually want to look at.
>
> **Subtext:** A card without a watermark looks like something you meant to share. One with a "PREVIEW" stamp looks like a screenshot. Make the version worth posting.
>
> **CTA:** Make it share-worthy — $5
>
> **Confirmation:** Your clean card is ready. Download it, post it, and tag us if you feel like it.

**中文注解**
- **心理机制**：社交货币与印象管理——人们分享能提升自身形象的内容。文案不承诺"会被转发多少"（那是编造数据），而是用对比判断（"像你打算分享的东西" vs "像一张截图")让用户在脑中预演分享场景。
- **适用场景**：大 V / 活跃开源作者 / 有个人品牌意识的用户；配"带水印 vs 无水印"对比图（`AMMO-46` 已建议过此类配图）效果最强。
- **风险**：`tag us if you feel like it` 是邀请而非索取，避免变成"转发才解锁"的诱导；不可写"posts like this get X views"之类未经验证的数据；免费版用户同样能分享，文案只说"哪个版本更值得发"，不说"免费版不能发"。

---

## 5. Values｜价值观投票框架（"用 $5 投票"）

**定位**：把交易重构为一次立场表达——$5 不是消费，是给"开放、独立、无广告、无数据收割"的工具投一票。

> **Title:** Keep dev tools open and independent.
>
> **Subtext:** MIT licensed, no login, no ads, no data harvesting. A $5 vote says you want tools like this to stay that way.
>
> **CTA:** Vote with $5
>
> **Confirmation:** Vote counted. Thank you — this is exactly why the free tier stays free and clean.

**中文注解**
- **心理机制**：价值观表达 / 身份一致性（identity-signaling）。开发者群体对"支持独立开发者、拒绝数据收割"有强认同，付款后获得的不是功能而是"我做了正确的事"的自我叙事，支付痛感显著下降。
- **适用场景**：开源社区（GitHub / Mastodon / HN）、已有"开源 vs 商业化"讨论的语境；`index.html:231` 现有副文案 "keeps GitWrapped free for everyone, forever" 即此框架的雏形，本套是其强化版。
- **风险**：所有声称（MIT / 无登录 / 无广告 / 无数据收割）必须与真实实现一致——`index.html` 确实有 localStorage 的 UTM 来源键（`AMMO-46` OBJ-4），因此**不能写"zero data stored"**，只能写"no data harvesting / no server"，措辞已按此校准；不要道德绑架（"不付就是不关心开源"），会给出口：免费版同样可用。

---

## 6. Anchoring｜锚定框架（"$5 vs $19"）

**定位**：给 $5 一个更高的参照物——同类竞品 GitHubCard 的 Pro Lifetime 一次性 $19（来源 `INTEL-26-competitors.md:18,36,176`，2026-10-31 交叉验证），使 $5 显得"便宜 3.8 倍"而非"额外支出"。

> **Title:** Same clean card. $5, not $19.
>
> **Subtext:** The closest comparable tool charges $19 once for a watermark-free card. Same result here for $5 — with no sign-up, no OAuth, and no card details on our site.
>
> **CTA:** Unlock for $5 — about a third of the price
>
> **Confirmation:** Unlocked. You paid $5 for what others charge $19 — and kept your login details to yourself.

**中文注解**
- **心理机制**：锚定效应（anchoring）——先呈现高价参照，让目标价格被感知为"折扣"而非"成本"。`INTEL-26` 已确认竞品卖点正是"无水印 + 4× 导出"，与本产品的"无水印 + 2× 导出"高度可比，锚点成立。
- **适用场景**：价格敏感型用户、学生、需要向自己解释"这钱花得值"的人；付费区按钮旁注。
- **风险**：① 任务原句 "no signatures needed" 在此校准为 **no sign-up / no OAuth**——因为 "signature" 在本产品里是付费权益（自定义署名），直译会造成"无需署名"的歧义；② 竞品价格与能力会变，引用必须带"最接近的同类工具"限定语且保留核查日期，不可写成绝对领先；③ 不攻击竞品、不写"他们收 $19 是抢钱"，只做中性对比；④ 我们的导出是 2160×2700（2×），竞品是 4×，"Same result" 指"同样得到无水印卡"，不宣称参数完全对等。

---

## 7. Reciprocity｜互惠框架（"定制署名卡 + 支持开发"）

**定位**：把 $5 重构为双向交换——用户得到一张有自己名字的定制卡（真人签名回赠），创作者得到继续修 API、加主题的时间。

> **Title:** A card with your name on it — and a build that keeps going.
>
> **Subtext:** Pay $5 and I'll send back a card signed with your GitHub handle. Your payment also buys the hours that keep the API quirks fixed and the themes coming.
>
> **CTA:** Get my signed card — $5
>
> **Confirmation:** Thank you. Reply with your GitHub handle and I'll send back a card signed with it — usually the same day.

**中文注解**
- **心理机制**：互惠原则（Cialdini）+"支持一个人"比"购买一个功能"更有情感回报。回赠物是**定制署名卡**（`AMMO-46` 私信流程中已承诺的真实履约项），因此承诺必须兑现。
- **适用场景**：已经"热"过的用户——回过私信、点过 star、给过反馈的人；一对一语境转化最强。
- **风险**：① **这是运营承诺，不是纯文案**——必须真的回赠署名卡，否则诚信制崩塌且招致公开差评；若无法保证当日回复，把 "usually the same day" 改为 "as soon as I can"，不要写死时效；② "buys the hours" 只说时间投入，不暗示有团队或服务器成本（本产品零后端）；③ 不适合冷流量——陌生用户没有互惠基础，会显得突兀，冷流量请用框架 2 或 3。

---

## 8. Scarcity｜稀缺框架（诚实版，**默认禁用**）

**定位**：唯一带真实时限/限额的框架。必须先有真实计数与真实权益变更，才允许上线。

> **Title:** Founding supporter edition — first 100.
>
> **Subtext:** The first 100 supporters get Obsidian with a "Founding supporter" mark on the card. After 100, the mark is retired. No countdown, no fake timer — I'll actually stop at 100.
>
> **CTA:** Claim a founding spot — $5
>
> **Confirmation:** You're supporter #___. Your Obsidian founding card is ready — the mark is real and the count is tracked.

**中文注解**
- **心理机制**：稀缺性（scarcity）与"早期身份"——限量让决策从"要不要买"变成"要不要错过"，同时保留 #___ 编号作为身份回报。
- **适用场景**：产品发布早期、真实创始人活动；仅当 founder 愿意维护计数并真的在第 100 名停止。
- **风险（最高）**：① **不真实限量则整条禁用**——没有计数系统、没有"第 100 名后移除标记"的实际动作，就是虚假稀缺，必须删除本套，不得改写为"限时优惠"蒙混；② 基础 $5 创作者套件（去水印 / 双主题 / 署名 / 2× 导出）**永远不设限**，稀缺只作用于额外的"Founding supporter"标记；③ "no fake timer" 是刻意写的诚实声明——它本身反而增强可信度，但前提是 founder 真的做到；④ 确认语里的 `#___` 必须填真实序号，不能留空或写假编号。
- **上线前置检查**：[ ] 计数来源真实可查 ｜ [ ] 第 100 名后标记确实停止发放 ｜ [ ] PayPal 收款与计数能人工对账 ｜ [ ] 不显示任何虚假倒计时。任一项未勾 → 本套不上线。

---

## 9. A/B 测试建议

### 9.1 首轮最该测的两套：**#3 损失厌恶 vs #2 身份**

**为什么先测这两套**
- 两者都直接作用于"用户刚生成了一张带水印的卡"这一付款前瞬间，语境最贴合本轮命题；且同为情感驱动，但效价相反——#3 是"别让已有的东西变差"（负向止损），#2 是"让它成为我的作品"（正向归己）。这是同一决策点上最干净的对照，能回答核心问题：**驱动付费的是"怕损失"还是"想拥有"？**
- #1 功能框架作为**对照组**必须始终保留第三个 bucket（或与历史基线比），否则无法判断"框架化"本身是否有效。

**如何配对（执行规则）**
- 位置：同一 `#unlockBox` 标题区（index.html:227-233），只替换 title + subtext + CTA；perk-list、签名输入框、按钮位置保持完全一致。
- 流量：同一入口按用户随机 50/50 分流（#3 / #2），另留自然流量中的历史数据作 #1 基线参照；**不要按来源配比**（DM 来的用户天然偏互惠，会污染结果）。
- UTM：付费区本身不加新参数；在 dashboard 用 `unlock-box-variant=loss|identity` 事件区分（如无事件埋点，则先用两个独立落地 URL 分流并各自带 `utm_campaign=wtp057_loss` / `wtp057_identity`）。
- 周期：跑满一个完整周（含工作日与周末），不要中途换文案；样本不足时**不宣布胜者**。

**看什么指标**
- 主指标：**付费区曝光 → 点击 PayPal 按钮 → 点击"我已付款/解锁我的卡"** 的转化率（以解锁状态为准，不以 PayPal 跳转为准——跳转不等于付款）。
- 辅助指标：签名输入框填写率（验证 #2 的"署名"钩子是否真的被接住）；免费版下载率（护栏：框架化不能把本来会下载免费版的人赶走）；退款/投诉数（护栏：#3 若施压过度会在这里暴露）。
- 纪律：零预算、流量小，若每组曝光低于几十次，只能看定性反馈（用户为什么付/不付的原话），**不得对外报"提升 X%"**。

### 9.2 第二轮候选：**#6 锚定 vs #5 价值观**

回答"理性算账 vs 理念认同"哪个更管用。配对与指标同上，额外看：#6 组是否更多人提到"比别的便宜"，#5 组是否更多人提到"支持开源"——这些原话比单一转化率更能指导后续文案。

### 9.3 暂不测试：**#8 稀缺**

在真实计数与停止机制上线前不进测试池；一旦上线，只与 #1 对照组比较，避免与 #2/#3 混测导致稀缺效应归因不清。

---

## 10. 框架选择决策树

```
用户刚做了什么 / 是谁？
├─ 刚生成卡、看到水印（所有人的默认瞬间）
│   └─ 首选 #3 损失厌恶（"别让水印稀释它"）
├─ 正在求职 / 做作品集 / 投简历
│   └─ 首选 #2 身份（"你的作品值得干净的展示"）
│      备选 #1 功能（把 2160×2700 与无水印说清，便于报销/展示）
├─ 开源作者 / 维护者 / 常驻 GitHub
│   └─ 首选 #5 价值观（"支持开放独立工具"）
│      备选 #7 互惠（若他已star/反馈过，回赠署名卡最强）
├─ 大 V / 有个人品牌 / 本来就在晒数据
│   └─ 首选 #4 社交货币（"别人愿意看的卡"）
│      备选 #2 身份（强调署名而非工具品牌）
├─ 学生 / 价格敏感 / 犹豫要不要花这 $5
│   └─ 首选 #6 锚定（"同样是 $19 的效果，这里 $5"）
│      备选 #5 价值观（$5 买一个立场，比买功能更容易说服自己）
└─ 已是熟人 / 回过私信 / 给过反馈
    └─ 首选 #7 互惠（真人署名卡 + 支持开发）
       注意：必须真的回赠，否则不要用
```

**叠加规则**：一次只显示**一套**框架。不要在同一屏里同时说"别让水印稀释"（#3）和"投票支持开源"（#5）——多种触发机制并列会互相稀释，且让用户觉得在硬卖。可按来源/行为选择单套，或用第 9 节的随机分流验证。

---

## 11. 诚实边界（诚信制下文案必须与真实履约一致）

| 原则 | 具体约束 | 违反后果 |
|---|---|---|
| **不虚假稀缺** | #8 只有在真实计数 + 第 100 名后真停发时才可用；否则整套删除，不得改成"限时"蒙混 | 被戳穿即声誉崩塌，诚信制项目无信任即无转化 |
| **不编造数据** | 不写用户数、收入额、转化率、"已有 X 人付款"；唯一外部锚点 $19 带来源与日期 | 虚假宣传；与 `AMMO-46` 口径冲突 |
| **不夸大能力** | 导出是 2160×2700（2×），不是竞品的 4×；"Same result" 仅指同样得到无水印卡 | 参数不符引发退款与差评 |
| **不诱导** | 不写"转发才解锁"、不用假倒计时、不恐吓"不买就丢工作"；每套都保留"免费版同样可用"的出口 | 开发者群体对操控极其敏感，反噬强烈 |
| **付款与履约一致** | 诚信制人工解锁：confirmation 不说"已验证付款"，只说结果已就绪；#7 承诺的署名卡必须真的回赠；#1/#5 承诺"免费版永远免费"必须保持 | 承诺不兑现 = 项目信誉归零 |
| **法律署名边界** | 付费版去的是预览水印 "GITWRAPPED · PREVIEW" 与营销章；MIT 版权声明/author attribution 不可删除（见 `WATER-47`） | 违约、DMCA、与 `WATER-47` 三层水印体系冲突 |
| **隐私表述** | 可说 "no login / no server / no data harvesting"；不可说 "zero data stored"（有 localStorage 的 UTM 键） | 与 `AMMO-46` OBJ-4 事实不符 |

---

## 12. 发布前检查清单

- [ ] 四要素文案逐字核对英文拼写与占位符（尤其 #8 的 `#___`、#6 的 `$19` 限定语）。
- [ ] 确认 UI 里 perk-list 与文案承诺一致（去水印 / Holo & Obsidian / 自定义署名 + tagline / 2160×2700，index.html:234-239）。
- [ ] 无痕窗口走通：生成 → 点击付费区 → PayPal → 返回点"我已付款" → 水印消失（`MONEY-31` §6 Step 0）。
- [ ] #7 若启用，确认 founder 能兑现"当日回赠署名卡"；不能则改掉时效措辞。
- [ ] #8 默认保持禁用，除非第 8 节前置检查全部勾选。
- [ ] A/B 分流事件或 UTM 到位；样本不足时不发布转化结论。

---

**一句话结论**：同一 $5，在付款瞬间可以被重构为"止损"（#3）、"归己"（#2）、"投票"（#5）、"划算"（#6）或"被回赠"（#7）；先测 #3 vs #2 回答"怕损失还是想拥有"，所有表达以真实履约为硬边界，虚假稀缺一律禁用。
