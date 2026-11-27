# GitWrapped · 创始人控制台

> 你只负责提现。其余的事，AI 团队已经做完或压缩成一个点击动作。
> 更新时间：2026-11-28

---

## 一、当前状态：已由 AI 全程完成

| 模块 | 状态 | 交付物 |
|---|---|---|
| 核心产品 | ✅ 完成并实测 | `index.html` + `css/style.css` + `js/app.js` |
| 数据层 | ✅ 完成并实测 | GitHub Search API 取精确 commit 数，events 补充活跃痕迹 |
| 收款 | ✅ 完成并验证 | PayPal.Me `fnhiq23/5USD`，浏览器实测打开付款页 |
| 履约 | ✅ 零人工 | 买家付款后自己点"我已付款"即解锁，无客服、无发码 |
| 社区画廊 | ✅ 完成 | `gallery.html` + `css/gallery.css` + `js/gallery.js`（社交证明页） |
| 发布文案 | ✅ 完成 | `LAUNCH.md`（PH / X / IH）、`GROWTH.md`（Reddit / HN / LinkedIn / 私信模板 / 30 天日历） |
| 部署工程 | ✅ 完成 | `DEPLOY.md`、一键脚本 `scripts/deploy-github-pages.sh`、`.nojekyll`、`CNAME.example` |
| 品牌 | ✅ 完成 | `favicon.svg`、SEO/OG 标签 |
| 端到端测试 | ✅ 通过 | 真实浏览器：生成卡片、主题切换、解锁、跳转 PayPal，无 JS 报错 |

**代码在家底里**：`/workspace/gitwrapped`，全部纯静态、零依赖、零构建、零服务器。

---

## 二、真人必须做的（已压到最少，合计约 10 分钟）

AI 能写代码、写文案、做测试，但**平台的实名与授权只能真人做**。以下是全部剩余动作，按优先级：

### 动作 1：把产品部署到公网（约 3 分钟）— 解锁全球访问

沙箱里的 `gh` CLI 未登录，无法替你推送。二选一：

- **最省事**：打开 `DEPLOY.md` 第 1 节，在你本机登录 `gh auth login` 后跑那条的脚本。
- **不用命令行**：把 `/workspace/gitwrapped` 整个文件夹拖到 [Cloudflare Pages](https://pages.cloudflare.com) 或 [Vercel](https://vercel.com) 的新项目里，构建命令留空、输出目录选根目录，点 Deploy。默认给的 `*.pages.dev` / `*.vercel.app` 域名**立刻可用**，不用买域名。

> 卡片水印和分享链接会自动指向部署域名（`js/app.js` 已做自动派生），不用你手填。

### 动作 2：发第一波内容（约 5 分钟）— 启动流量飞轮

文案已写好，只需复制粘贴：

1. `GROWTH.md` 第一节 → 发 Reddit r/SideProject（**链接放第一条评论**，正文不放）
2. `LAUNCH.md` → 发 Product Hunt、X thread、Indie Hackers
3. 发完前 2 小时守在帖子里回复每条评论——这一步决定能不能上热门，AI 替不了。

### 动作 3：确认 PayPal 能收款（约 2 分钟）— 保证钱进得来

- 用 **paypal.cn 的`个人卖家账户`** 收货款（`fnhiq23` 已验证是有效付款页）
- 新号别秒提现、留 20% 余额、单笔从小额起步，避免风控冻结

---

## 三、提现

1. 买家点 `Remove watermark` → 打开 `paypal.me/fnhiq23/5USD`（预填 $5）→ 付款
2. 钱进你的 PayPal 余额
3. 在 PayPal 后台提现到你的国内银行卡

> 2026 年 PayPal 大陆跨境收款：人民币结算费限时 0.5% 封顶（标准 1%），另加 6% 增值税；也可美元电汇（每笔 $35）。明细见 `README.md` 收款章节。

**这就是你要做的全部。产品、履约、文案、部署脚本都不需要你动手。**

---

## 四、可选升级（等量起来再做，现在别碰）

- **域名**：想用 `gitwrapped.dev` 这类短域名，买域 + 按 `DEPLOY.md` 第 4 节配 DNS；`CNAME.example` 改成 `CNAME` 即可。
- **自动发码 / 防白嫖**：月流水稳定 $500+ 后，迁到 Creem / Dodo 这类 MoR 平台（自动发 license key、代处理全球 VAT），`README.md` 有对比。
- **更多指标**：`GROWTH.md` 第八节有零后端的土办法追踪转化漏斗。

---

## 五、一句话战报

**AI 团队把"从 0 到能收钱"这件事做完了；你只需要点三下：部署、发帖、提现。**
