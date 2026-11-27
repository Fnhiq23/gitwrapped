# GitWrapped 部署指南

本文档覆盖 GitWrapped（纯静态站，无构建步骤）的完整上线流程。目标是：**一个文件夹丢到任意静态托管上就能跑**，全球 CDN、零服务器、零边际成本。

> 约定：下文所有命令中的引号均为 ASCII 直引号，可直接复制执行。占位符请用你自己的值替换。

---

## 0. 部署前必须知道的三件事

1. **没有构建步骤**：不需要 `npm install` / `build`。Source 选根目录即可。
2. **页面直接调用 GitHub 公开 API**：`https://api.github.com/search/commits` 与 `https://api.github.com/users/{username}/events/public`。这两个接口都支持浏览器跨域（CORS），但**未认证请求有严格限流**（详见故障排查）。
3. **所有可改配置集中在 `js/app.js` 顶部的 `CONFIG` 对象**：`paymentUrl`、`supporterCodes`、`siteUrl`。其中 `siteUrl` 已改为**自动读取当前部署域名**（`location.host`），无需手填——无论部署到 GitHub Pages / Cloudflare / Vercel，卡片水印都会自动指向正确地址；本地开发时才回退到占位域名。发布前只需确认 `paymentUrl` 正确。

---

## 1. GitHub Pages 部署（推荐）

### 1.1 准备

- 安装并登录 gh CLI：

```bash
gh --version
gh auth login
```

- 确认登录身份：

```bash
gh api user --jq .login
```

- 设置变量（下面命令会用到）：

```bash
export GITHUB_USERNAME="your-github-username"
export REPO_NAME="gitwrapped"
```

> 如果你想用 `https://用户名.github.io` 作为站点根地址，仓库名必须是 `用户名.github.io`。如果用普通仓库名（如 `gitwrapped`），访问地址是 `https://用户名.github.io/gitwrapped/`。两者都支持绑定自定义域名。

### 1.2 方式 A：用 gh CLI 一键完成（推荐）

仓库里已提供脚本 `scripts/deploy-github-pages.sh`，它会完成：创建公开仓库 -> `git init` / `add` / `commit` / `push` -> 开启 Pages。

```bash
cd /workspace/gitwrapped
chmod +x scripts/deploy-github-pages.sh

# 变量来自环境变量
GITHUB_USERNAME="your-github-username" REPO_NAME="gitwrapped" ./scripts/deploy-github-pages.sh

# 或作为位置参数传入
./scripts/deploy-github-pages.sh your-github-username gitwrapped
```

脚本执行后会在仓库根目录生成 `.nojekyll`（避免 Jekyll 处理导致静态资源 404），该文件必须随代码一起提交。

### 1.3 方式 B：手动用 gh CLI

```bash
cd /workspace/gitwrapped

# 1) 初始化本地仓库并提交
git init -b main
git add -A
git commit -m "Initial GitWrapped deployment"

# 2) 创建公开仓库并推送（--source=. 表示用当前目录作为仓库）
gh repo create "$REPO_NAME" --public --source=. --remote=origin --push

# 3) 开启 GitHub Pages：分支 main，根目录 /
gh api -X PATCH "repos/$GITHUB_USERNAME/$REPO_NAME/pages" \
  -f 'source[branch]=main' \
  -f 'source[path]=/'

# 4) 查看 Pages 状态（status 为 built 表示构建完成）
gh api "repos/$GITHUB_USERNAME/$REPO_NAME/pages"
```

如果你的仓库名不是 `用户名.github.io`，访问地址为：

```
https://GITHUB_USERNAME.github.io/REPO_NAME/
```

> 注意：Source 必须选 **Deploy from a branch**，不要选 GitHub Actions（本项目没有构建流水线）。目录选 **/ (root)**。

### 1.4 验证

```bash
# 查看 Pages 构建状态
gh api "repos/$GITHUB_USERNAME/$REPO_NAME/pages" --jq '{status, url, html_url}'

# 检查首页是否返回 200
curl -I "https://$GITHUB_USERNAME.github.io/$REPO_NAME/"
```

首次部署通常几十秒生效；若返回 404，等 1-2 分钟再试。

---

## 2. Cloudflare Pages 部署

1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/) -> **Workers & Pages** -> **Create** -> **Pages** -> **Connect to Git**，授权并选中你的 GitHub 仓库。
2. Build settings：
   - Framework preset：**None / 无框架**
   - Build command：**留空**（没有构建步骤）
   - Build output directory：`/`（若面板不允许填 `/`，填 `.`）
   - Root directory：`/`（如果仓库根目录就是项目根目录）
3. 点 **Save and Deploy**。首次部署约 1-2 分钟。
4. 默认域名 `https://<project>.pages.dev` 立即可用。绑定自定义域名见第 4 节。

> 提示：Cloudflare Pages 会自动识别根目录的 `index.html`；无需 `.nojekyll`（该文件只对 GitHub Pages 有意义，留着也无害）。

---

## 3. Vercel 部署

1. 登录 [Vercel Dashboard](https://vercel.com/new)，**Add New -> Project**，导入 GitHub 仓库。
2. Framework Preset 选 **Other**。
3. Build and Output Settings：
   - Build Command：**留空**
   - Output Directory：`.`
   - Install Command：留空
4. 点 **Deploy**。`*.vercel.app` 立即可访问，免费额度完全够这种纯静态站。绑定自定义域名见第 4 节。

---

## 4. 自定义域名 + DNS 配置

### 4.1 GitHub Pages

仓库根目录新增 `CNAME` 文件（单行，只写域名，不带 `https://`、不带尾斜杠）：

```
gitwrapped.dev
```

本项目已提供 `CNAME.example` 作为模板：把内容改成你的域名，再把文件名改为 `CNAME`。

DNS 配置（在域名注册商 / DNS 服务商处）：

| 记录类型 | 名称 / Host | 值 / 内容 |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| AAAA（可选） | `@` | `2606:50c0:8000::153` 等四个 GitHub Pages IPv6 地址 |
| CNAME | `www` | `用户名.github.io`（子域名 `www` 指向 Pages 默认域名） |

> 在 GitHub 仓库 **Settings -> Pages -> Custom domain** 处也填入同一域名并保存。勾选 **Enforce HTTPS**。DNS 生效可能需要几分钟到几小时。

### 4.2 Cloudflare Pages

**Workers & Pages -> 你的项目 -> Custom domains -> Add domain**，输入域名。

- 若域名 DNS 托管在 Cloudflare：面板会自动创建所需的 CNAME 记录，无需手动操作。
- 若 DNS 在其他服务商：按面板提示添加一条 CNAME 记录指向 `<project>.pages.dev`。

### 4.3 Vercel

**Project Settings -> Domains**，输入域名并 Add。按提示添加记录：

| 记录类型 | 名称 | 值 |
| --- | --- | --- |
| A（根域） | `@` | `76.76.21.21` |
| CNAME（www） | `www` | `cname.vercel-dns.com` |

Vercel 会自动签发证书并强制 HTTPS。

---

## 5. HTTPS 说明

三家平台都提供**免费且自动续期**的 TLS 证书（Let's Encrypt / 平台自有 CA）：

- **GitHub Pages**：绑定域名后在 Settings -> Pages 勾选 **Enforce HTTPS**；`*.github.io` 默认即 HTTPS。
- **Cloudflare Pages**：`*.pages.dev` 默认 HTTPS；自定义域名证书自动签发，可开启 **Always Use HTTPS**。
- **Vercel**：所有域名自动 HTTPS，默认强制跳转。

请不要在代码里硬编码 `http://` 的资源地址。本项目所有 API 调用均为 `https://`，Canvas 本地绘制，无混合内容风险。

---

## 6. 上线前 Checklist

逐项确认后再对外发布：

- [ ] **PayPal.Me 链接验证**：`js/app.js` 的 `CONFIG.paymentUrl`（当前为 `https://www.paypal.me/fnhiq23/5USD`）用**无痕窗口**打开，确认能打开付款页、金额预填正确、账户名正确。收款账户为 `paypal.cn` 注册的个人卖家账户（2026 规则）。
- [ ] **siteUrl**：无需手填——`CONFIG.siteUrl` 会自动读取部署域名并印在卡片水印上。本地预览时回退到 `gitwrapped.dev` 占位，属正常现象。若想强制用某个域名（如缩短的短链），可把它改成固定字符串。
- [ ] **口令 / supporterCodes**：`CONFIG.supporterCodes` 改成你自己的去水印口令，并准备好付款后手动发给买家。口令区分大小写不敏感（代码里做了 `toUpperCase()` 比对）。
- [ ] **favicon**：当前 `index.html` **未声明 favicon**，浏览器会显示默认图标。上线前在 `<head>` 加入 `<link rel="icon" href="favicon.png" />` 并放置图标文件（建议 32×32 / 192×192 PNG）。
- [ ] **og:image**：`index.html` 已声明 Open Graph / Twitter Card 标签，`og:image` 指向 `preview.png`。若要更精致，可用 `preview.png` 另裁一张 1200×630 的专用分享图并更新该 meta。注意 `og:image` 最好用**绝对 URL**（`https://你的域名/preview.png`），相对路径在部分平台不生效。
- [ ] **品牌与文案**：`index.html` 标题、按钮文案、`js/app.js` 水印文字（`Made with GitWrapped`）确认无误。
- [ ] **移动端验证**：用手机浏览器打开，确认表单、主题选择、Canvas 卡片下载正常。
- [ ] **生成一张真实卡片**：输入一个真实活跃用户，确认数据加载、卡片绘制、PNG 下载、分享文案复制、去水印口令流程全部可用。
- [ ] **确认无需构建**：部署平台 build command 留空、output directory 为根目录。
- [ ] **确认 `.nojekyll` 已提交**（仅 GitHub Pages 必需）。
- [ ] **自定义域名 DNS 已生效**，HTTPS 强制开启。

---

## 7. 故障排查

### 7.1 GitHub API CORS 错误

**现象**：控制台报 `Access-Control-Allow-Origin` / CORS 错误，或请求被浏览器拦截。

**原因与处理**：

- `api.github.com` 官方支持 CORS，正常情况下浏览器直连没问题。若你在代码里换成了其他代理或自建 API，需确保响应头包含 `Access-Control-Allow-Origin: *`。
- 本地用 `file://` 直接打开 `index.html` 会触发跨域限制。请用本地服务器：

```bash
cd /workspace/gitwrapped && python3 -m http.server 8080
```

然后访问 `http://localhost:8080`。
- 若使用了广告拦截 / 隐私插件，可能拦截对 `api.github.com` 的请求，换无痕窗口复核。
- 不要在前端硬编码 GitHub Token（会泄露）。

### 7.2 限流（Rate limit）

**现象**：状态区长时间卡住，或接口返回 `403 Forbidden` / `API rate limit exceeded`。

**说明**：

- `/search/commits`（Search API）未认证限流为 **10 次/分钟**，代码里已做 350ms 分页间隔与降级处理。
- `/users/{username}/events/public` 未认证限流为 **60 次/小时**（按 IP 计）。

**处理**：

- 降低调用频率，不要短时间连续生成大量卡片。
- 用 `curl -I https://api.github.com/rate_limit` 查看剩余额度与重置时间。
- 若部署在共享出口 IP（如某些 CI/代理），限流会更早触发，建议换网络或稍后再试。
- 生产环境若要提高额度，可在**服务端**用 token 代理（但会破坏"无后端"模型，需权衡）；本项目默认不做。

### 7.3 卡片不显示 / 生成失败

**排查顺序**：

1. 打开浏览器 DevTools -> Console，看是否有 JS 报错（常见：配置对象改错、语法错误）。
2. Network 面板查看 `api.github.com` 请求是否返回 200 与预期数据。
3. 状态区提示 `No public activity found` 表示该用户在最近 90 天没有公开 commit —— 换一个真实活跃用户（如页面上的 `gaearon`）测试。
4. 检查 `js/app.js` 的 `CONFIG.windowDays`（默认 90）、`maxPages`、`searchPages` 是否被误改。
5. 清缓存 / 强刷（Cmd+Shift+R 或 Ctrl+Shift+R），确认部署的是最新版本。
6. 若 Canvas 空白：确认浏览器支持 Canvas，且没有 CSP 策略拦截内联脚本。

### 7.4 PayPal 风控 / 收款异常

**现象**：付款页打不开、账户受限、资金冻结、提现失败。

**处理**：

- 确认使用 `paypal.cn` 注册的**个人卖家账户**收货款（2026-06-30 后在 paypal.com 注册的个人账户不能收货款）。
- 新号控制节奏：**别秒提现**、账户留约 20% 余额、单笔先小额起步，避免触发风控冻结。
- 付款后**及时发放口令**并保留发货记录：争议费约 $8/笔，$5 客单价扛不住争议。
- 若 PayPal.Me 链接被风控限制，改用 PayPal 后台创建的"付款链接 / 发票" URL，直接替换 `CONFIG.paymentUrl`。
- 大额或规模化后，考虑接入 Creem / Dodo 等 MoR 平台自动发放 license key。

### 7.5 GitHub Pages 404 / 资源加载失败

- 确认仓库是 **public**（私有仓库的 Pages 需付费套餐）。
- 确认根目录有 `.nojekyll` 且已推送；否则 Jekyll 会忽略以下划线开头的目录。
- 确认 Source 为 **Deploy from a branch -> main -> / (root)**。
- 自定义域名访问 404：检查 `CNAME` 文件内容是否为纯域名（无协议、无尾斜杠），且 DNS 已生效。
- 用 `gh api repos/OWNER/REPO/pages` 查看构建状态与错误信息。

---

## 8. 更新与回滚

```bash
# 本地改完后推送，Pages / Cloudflare / Vercel 会自动重新部署
git add -A && git commit -m "Update config" && git push

# 回滚：用 git revert 生成反向提交（不要强推）
git revert <commit-sha> && git push
```

静态站的"回滚"就是再推一次代码，没有数据库迁移，风险极低。
