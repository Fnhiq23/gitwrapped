GW-2026-035-CFG · 自动发布工程（零边际成本多平台发布流水线）

# GitWrapped 自动发布工程

把同一篇 Markdown 文章幂等地发布到 dev.to / Hashnode / WordPress。
只有 Python 3.11 标准库 + `requests`，无数据库、无付费服务，符合「没钱只有技术」的约束。

## 1. 文件清单

| 文件 | 作用 |
| --- | --- |
| `tools/publish.py` | 通用发布器（devto / hashnode / wordpress） |
| `tools/publish_state.example.json` | state 文件模板（复制成 `publish_state.json` 用） |
| `archive/AUTO-35-publish.md` | 本文档 |

默认 state 路径：`tools/publish_state.json`（脚本同目录）。建议把它加入 `.gitignore`，不要提交到仓库。

## 2. 安装与自检

```bash
pip install requests
cd /path/to/gitwrapped
python3.11 -m py_compile tools/publish.py      # 语法自检，无输出即通过
python3.11 tools/publish.py --platform devto --file article.md --dry-run
```

`--dry-run` 不联网、不读密钥、不写 state，只打印将要 POST 的完整 payload。
即使没装 `requests`、没配任何环境变量，dry-run 也能跑。

## 3. 密钥从哪里来（全部走环境变量，绝不写进代码）

### dev.to
1. 登录 dev.to → Settings → Extensions → API keys。
2. 生成一个 key，复制保存（只显示一次）。
3. `export DEVTO_API_KEY="你的key"`
4. 请求：POST `https://dev.to/api/articles`，header `api-key`，body 为 `{"article": {...}}`。

### Hashnode
1. 登录 Hashnode → Settings → Developer → Personal access token，生成 token。
2. Publication ID：博客 Settings → General 页面 URL 里的标识；或在 GraphQL Playground 里查 `me { publication { id } }`。
   - 发布到个人主页时可留空（脚本会自动不传 `publicationId`）。
3. `export HASHNODE_TOKEN="你的token"`
4. `export HASHNODE_PUBLICATION_ID="你的publication_id"`
5. 请求：POST `https://api.hashnode.com`，Bearer token，GraphQL mutation `publishPost`。

### WordPress
1. 站点后台 → 用户 → 个人资料 → Application Passwords（需 HTTPS，或本地 `localhost`）。
2. 新建一个应用密码（注意是「应用密码」，不是登录密码）。
3. `export WP_URL="https://blog.example.com"`
4. `export WP_USER="你的登录用户名"`
5. `export WP_APP_PASSWORD="xxxx xxxx xxxx xxxx xxxx xxxx"`
6. 请求：POST `{WP_URL}/wp-json/wp/v2/posts`，HTTP Basic（用户名 + 应用密码 base64）。

> 提醒：把 export 写进一个 `chmod 600` 的私有文件（如 `~/.gitwrapped-env`），用 `source` 加载；
> 或放进 CI 的 Secrets。任何情况下都不要把密钥提交到 Git。

## 4. article.md 格式

文件分两部分：`---` 包裹的 YAML front matter + 正文 Markdown。

````markdown
---
title: "用 GitHub 生成你的年度代码卡片"
tags: [github, open-source, 数据可视化]
canonical_url: "https://fnhiq23.github.io/gitwrapped/"
description: "GitWrapped 把你的 GitHub 年度数据变成可分享的卡片。"
published: true
ai_disclosure_level: fully_autonomous
---

# 用 GitHub 生成你的年度代码卡片

这里是正文，支持标准 Markdown。

- 列表
- **加粗**
- [链接](https://fnhiq23.github.io/gitwrapped/)
````

字段说明：

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `title` | 建议 | 缺失时取正文第一个 `# ` 标题，再退化为文件名 |
| `tags` | 否 | `[a, b]` 或 `a, b, c` 或 `- item` 列表；dev.to 只取前 5 个 |
| `canonical_url` | 否 | 原文链接，避免重复内容 SEO 问题 |
| `description` | 否 | 摘要；缺失时自动取第一段正文（截 155 字） |
| `published` | 否 | `true` 直接发布，`false` 存草稿；默认 `true` |
| `ai_disclosure_level` | 否 | `fully_autonomous` / `ai_assisted` / `human`，写入正文末尾披露声明 |

`ai_disclosure_level: fully_autonomous` 会在正文末尾自动追加：
`> 本文由自动化流水线生成并发布（AI disclosure: fully_autonomous）。`

## 5. 运行方式

```bash
# 单篇，先看 payload（不联网）
python3.11 tools/publish.py --platform devto --file article.md --dry-run

# 单篇，真发布（用自定义 state 路径）
python3.11 tools/publish.py --platform devto --file article.md --state ./state.json

# 一个目录里所有 .md，每次只发一篇（配合 cron 限流）
python3.11 tools/publish.py --platform hashnode --file ./posts --once --state ./state.json

# WordPress
python3.11 tools/publish.py --platform wordpress --file article.md --state ./state.json
```

`--file` 可以是单个 `.md` 文件，也可以是含多篇 `.md` 的目录。
`--once` 表示一次只处理第一篇就退出，适合 cron 分批发布、避开限流。

### cron：每天 2 次（09:00 和 18:00）

```cron
0 9,18 * * * . /home/user/.gitwrapped-env && cd /home/user/gitwrapped && /usr/bin/python3.11 tools/publish.py --platform devto --file ./posts --once --state /home/user/gitwrapped/state.json >> /home/user/gitwrapped/publish.log 2>&1
```

`.` 是 source，先加载密钥；日志单独存放，便于排查 429/5xx。

也可改用 GitHub Actions（同样零边际成本）：把 6 个密钥存进仓库 Secrets，
在 `.github/workflows/publish.yml` 里用 `schedule: cron: '0 1,10 * * *'`（UTC）调用脚本。

## 6. 幂等设计（真实踩坑点）

- `state.json` 的 `published.<platform>` 下记录每篇文章的 **标题 SHA-256**（忽略大小写/首尾空白）。
- 发布成功后才写 state：重跑同一篇会打印 `[SKIP] 幂等命中，已发布过`，不会重复发。
- 三个平台各自独立记录，同一篇可以同时发到三个平台。
- 想重新发布：删除 state 里对应 hash 条目，或换一个 state 文件路径。
- state 用临时文件 + `os.replace` 原子写入，避免 cron 中途被杀导致状态损坏。
- `--dry-run` 不会写 state。

## 7. 限流与失败处理

- dev.to 返回 429：等待 300 秒重试（响应头有 `Retry-After` 时按它等待）。
- 其他平台 429 默认等 60 秒；5xx / 网络异常走指数退避 2s → 4s → 8s。
- 最多 3 次尝试；仍失败则打印 `[FAIL]` 并以退出码 1 结束，cron 日志里能看到原因。
- 注意：429 长等待会占用 cron 进程，建议用 `--once` 一次只发一篇。

## 8. 合规提醒

- **只发自己的内容**：不要抓取、转载或冒充他人文章；`canonical_url` 指向原文。
- **遵守各平台 ToS**：dev.to / Hashnode / WordPress 对自动化发布和频率各有规定，别刷屏。
- **AI 披露**：自动化生成/发布的内容建议设置 `ai_disclosure_level: fully_autonomous`，
  脚本会把披露写进正文；各平台对 AI 内容的政策不同，发布前请确认。
- 密钥仅存环境变量 / CI Secrets，不进代码、不进日志、不进仓库。
- 发布失败时先查日志，不要盲目重跑；靠 state 幂等机制保证安全。

## 9. 已知限制

- WordPress REST API 的 `content` 字段期望 HTML。若站点没装 Markdown 插件，
  Markdown 可能不会被渲染：建议装 WP Githuber MD / Jetpack Markdown，或预先把正文转成 HTML。
- WordPress 的 `tags` 字段需要 term ID，脚本不自动建标签，可在后台手动补。
- Hashnode 的标签以 `{slug, name}` 传入；若你的 publication 对标签格式有额外要求，按报错调整 `build_payload`。
