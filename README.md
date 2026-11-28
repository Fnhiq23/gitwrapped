<!-- GW-SIG/C820C41EF75F3212/Fnhiq23/2026/MIT — (c) 2026 Fnhiq23 · MIT · GitWrapped -->

# GitWrapped

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT) · [![Live Demo](https://img.shields.io/badge/Demo-Live-brightgreen.svg)](https://fnhiq23.github.io/gitwrapped/) · ![Zero Backend](https://img.shields.io/badge/backend-none-blue.svg)

**把你的 GitHub 最近 90 天，变成一张可晒的 Wrapped 卡片。** 像 Spotify Wrapped，但是给开发者。

输入用户名 → 前端直连 GitHub 公开 API → 浏览器本地生成一张 1080×1350 竖版卡片 → 下载 PNG。没有登录，没有后端，没有数据库。

> 🌐 **在线一键生成**：[fnhiq23.github.io/gitwrapped](https://fnhiq23.github.io/gitwrapped/)
>
> 📜 **开源协议**：[MIT](LICENSE) — 自由使用、修改、商用，只需保留版权声明。想自部署或二次开发，往下看。

---

## 为什么做这个

拆到第一性原理，这件事成立只需要三个事实：

1. **GitHub 数据是免费的、公开的、结构化的。** 两个公开接口就够了：`/search/commits`（按作者 + 时间统计真实 commit 数、仓库、日期）和 `/users/{username}/events/public`（确认用户存在 + 补充活跃痕迹）。不需要授权，不需要爬取，不需要谈合作。数据是现成的，缺的只是一个把它"翻译"成人话的壳。
2. **全球开发者都在 GitHub。** 这是一个天然集中的、买不到的用户池。你不用去任何地方找用户，他们已经在那儿了，而且每个人都想知道自己这一年到底写了多少代码。
3. **卡片本身就是分发。** Spotify 用 Wrapped 每年免费刷屏一次，靠的不是广告预算，是用户自己晒。一张带水印的卡片被发出去，就是一次全球免费曝光。产出物即渠道——这是零预算能撬动的最强杠杆。

所以这个产品的约束很清晰：**没本钱、只有技术、要快速见钱、边际成本必须为零。** 纯静态页面 + 浏览器本地计算 + 免费 CDN，正好全部满足。多一个服务器、多一个 token、多一次登录，都是在往这个模型里塞成本。不塞。

---

## 功能列表

- 输入 GitHub 用户名，实时统计其最近 90 天的公开 commit（commit 总数精确，仓库/活跃天数/连续天数基于采样）
- 统计并展示：**commit 数**、**活跃仓库数**、**最活跃仓库**、**活跃天数**、**最长连续天数**
- 用 Canvas 在浏览器本地绘制 1080×1350 竖版 PNG 卡片，供用户下载
- 免费生成的卡片底部带 `Made with GitWrapped` 水印 + 产品网址（`gitwrapped.dev`，发布时替换）
- 付费 $5 去水印（当前收款走 PayPal.Me：`paypal.me/fnhiq23/5USD`，可替换成你自己的）
- 全程不登录、不存数据、无后端

> 明确不做：私有仓库数据（API 公开接口拿不到）、登录、Token、任何服务端存储、跨用户排行。

---

## 技术栈

- **纯 HTML / CSS / JavaScript**，零依赖、零构建步骤
- **GitHub REST API**：`GET /search/commits`（按 `author:` + `committer-date:` 过滤，取 `total_count` 与前几页样本）+ `GET /users/{username}/events/public`（用户存在性校验）

> **技术备注**：GitHub 已从 `/events/public` 的 PushEvent 中移除 `commits` 字段，因此不能用它数 commit。核心 commit 数改由 Search API 的 `total_count` 提供（精确）；仓库分布、活跃天数、最长连续天数来自前 300 条样本（>300 commit 的用户这几项为采样估算）。未认证 Search API 限流为 10 次/分钟，代码里已做分页间隔与降级处理。
- **Canvas API**：浏览器本地绘制并导出 PNG
- **部署**：静态托管（GitHub Pages / Cloudflare Pages / Vercel）

没有 npm、没有打包器、没有框架、没有服务端运行时。一个文件夹丢到任何静态托管上就能跑。

---

## 本地运行

因为要避免 `file://` 下的跨域限制，用一个本地静态服务器即可：

```bash
cd /workspace/gitwrapped
python3 -m http.server 8080
```

然后打开 `http://localhost:8080`。改完代码刷新浏览器就能看效果，不需要构建。

---

## 免费部署

### GitHub Pages（三步）

1. 把项目推到一个公开仓库（仓库名随意；若用 `用户名.github.io` 则根目录即站点根）。
2. 进入仓库 **Settings → Pages**，Source 选 **Deploy from a branch**，分支选 `main`、目录选 `/ (root)`，保存。
3. 等几十秒，访问 `https://用户名.github.io/仓库名/`。

### Cloudflare Pages

1. 登录 Cloudflare Dashboard → **Workers & Pages → Create → Pages → Connect to Git**，选中仓库。
2. Build settings：构建命令留空（没有构建），输出目录填 `/`。
3. 点 **Save and Deploy**。默认给的 `*.pages.dev` 域名可直接用，之后可绑自定义域名。

### Vercel

1. 导入仓库，框架预设选 **Other / 无框架**。
2. Build Command 留空，Output Directory 填 `.`。
3. Deploy。`*.vercel.app` 立即可访问，免费额度足够这种纯静态站。

三者的共同点：**零服务器、零数据库、零边际成本**，全球 CDN 自带。

---

## 接入支付去水印

去水印的商业模式：免费版卡片带水印，付费 $5 得到无水印版本。收款链接是**一个可替换的字符串**，你换成自己的即可，钱直接进你口袋。

### 第 1 步：当前配置 = PayPal.Me

当前 `paymentUrl` 为：`https://www.paypal.me/fnhiq23/5USD`

- `fnhiq23` 是 PayPal.Me 用户名（slug）
- 结尾 `/5USD` 让付款页**预填 $5**，用户不用自己输金额
- 也可写成 `https://www.paypal.me/fnhiq23/5`

> ✅ **已验证**（2026-11-28）：该链接在浏览器中正常打开付款页，显示账户名"韦光 @fnhiq23"及币种选项，`5USD` 金额参数生效。上线前建议再用无痕窗口复核一次。

如果想换成 PayPal 收款按钮 / 收款链接而非 PayPal.Me：在 PayPal 后台创建"付款链接/发票"也能得到一条 URL，直接替换 `paymentUrl` 即可。

### 第 2 步：改代码里的配置

所有可改项已集中在 `js/app.js` 顶部的 `CONFIG` 对象里。把链接换成你自己的：

```js
// js/app.js（顶部）
const CONFIG = {
  paymentUrl: 'https://www.paypal.me/fnhiq23/5USD', // ← 你的 PayPal.Me / 收款链接
  supporterCodes: ['GITWRAP-2025', 'EARLY-SUPPORTER'], // ← 付款后你发给用户的去水印口令
  siteUrl: 'gitwrapped.dev',                          // ← 换成你的域名
  apiBase: 'https://api.github.com',
  windowDays: 90,
  maxPages: 3,
  perPage: 100,
  searchPages: 3,
};
```

前端逻辑（**零人工介入**）：免费生成时绘制水印文字（`Made with GitWrapped`）和 `siteUrl`；用户点击"Remove watermark"→ 打开 PayPal.Me 付款页 → 付款后回来点"我已付款,立即解锁"→ 卡片即时去掉水印,解锁状态存本地 localStorage,刷新/换主题都保持。旧口令输入框保留作兜底（`supporterCodes`）。**注意**：纯前端无法真正校验 PayPal 付款,这是"诚信制"——你全程不用碰履约,只管提现。量大了再上 Creem / Dodo 这类能自动发 license key 的 MoR 平台。

### 第 3 步：收钱与风控

钱进 PayPal 账户，可提现到国内银行卡。PayPal 大陆个人卖家注意（2026 规则）：

- 用 **paypal.cn** 注册的**个人卖家账户**收货款；2026-06-30 后在 paypal.com 注册的个人账户不能收货款
- 新号控制节奏：别秒提现、账户留 20% 余额、单笔先小额起步，避免触发风控冻结
- 争议费约 $8/笔——$5 客单价扛不住争议，务必及时发货（发口令）并保留记录

---

## 换域名 / 自定义 branding

- **域名**：改 `js/app.js` 的 `CONFIG.siteUrl`；静态托管商那里绑自定义域名（GitHub Pages 需在仓库根加 `CNAME` 文件写域名；Cloudflare / Vercel 在控制台 Domains 里添加）。
- **品牌名 / 文案**：改 `index.html` 里的标题、按钮文案，以及 `js/app.js` 里绘制的水印文字（`Made with GitWrapped`）。
- **配色 / 卡片样式**：`js/app.js` 顶部的 `THEMES` 对象定义了四套配色的所有颜色，Canvas 绘制逻辑在同文件 `drawCard()` 函数中。
- **统计口径**：`computeStats()` 函数控制五项指标的计算，`CONFIG.maxPages` 控制拉取的事件页数（3 页 = 最近 300 条）。

---

## 增长玩法建议

1. **水印即渠道，把分享路径压到最短。** 卡片下载后立刻弹一句"晒到 X / 朋友圈，帮我们扩散"。水印上的网址是唯一跳转入口，确保每张流出去的卡片都能把人带回站点。
2. **蹭年底/年初的"年度总结"心智。** Spotify Wrapped 每年刷屏时，同步发"开发者的 Wrapped"，借现成的话题热度。平时就稳定的每月一次"晒卡片"节奏。
3. **找 10 个中小 V / 技术博主定向送"无水印定制版"。** 成本为零，换一条真实转发。给对方一张专属卡片，附上"想给你的粉丝也做一张吗"的落地页链接。
4. **Product Hunt + Indie Hackers + X 三连发（文案见 LAUNCH.md）。** PH 冲首日榜，IH 讲零成本创业故事建立信任，X thread 做传播。三处都指向同一个落地页。
5. **做一个"公开画廊"页。** 把用户主动分享的卡片（带水印版）集中展示，新用户一眼看到"别人都晒了什么"，降低第一个人的心理门槛，也制造社交证明。纯静态，零成本。

---

## 开源与贡献

本项目以 **MIT 协议**开源（见 [LICENSE](LICENSE)）。你可以自由地 fork、修改、自部署，甚至用于商业用途——唯一要求是保留版权声明。

- **想自部署？** 见 [DEPLOY.md](DEPLOY.md)，任意静态托管（GitHub Pages / Cloudflare / Vercel）都能免费跑起来。
- **想加功能？** 欢迎提 Issue 或 PR。适合贡献的方向：更多主题配色、更多统计维度、多语言文案、无障碍优化。
- **想支持项目？** 给个 ⭐ Star 就是最好的支持；也可以在 [在线版](https://fnhiq23.github.io/gitwrapped/) 生成卡片时选择去水印支持。

> 代码是开放的，但流量入口只有一个：**在线版**。卡片水印和分享链接都指向它——这也是这个零预算项目能分发全球的原因。

---

## 免责声明

- 本工具**仅读取 GitHub 公开 API 的公开数据**，不访问、不请求任何私有信息。
- **不需要登录、不需要 Token**，也**不存储任何用户数据**——所有计算都在你的浏览器本地完成，数据不会上传或落库。
- 使用 GitHub API 请遵守其**速率限制**（未认证请求为每小时 60 次）。本工具只做单次、只读的公开事件请求，不会高频调用；请用户不要恶意滥用。
- 卡片数据基于公开 commit 统计，仅供参考，不代表用户的完整工作产出（私有仓库、非 commit 贡献如 review/issue 均不在统计范围）。commit 总数为精确值，仓库/活跃天数/最长连续天数在超过 300 commit 时为采样估算。
- "GitWrapped" 与 Spotify 无关联，仅为独立开发者的实验性项目。
