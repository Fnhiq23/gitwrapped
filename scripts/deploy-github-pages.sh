#!/usr/bin/env bash
#
# deploy-github-pages.sh
# ---------------------------------------------------------------------------
# 把当前目录（/workspace/gitwrapped）作为纯静态站部署到 GitHub Pages。
#
# 它会依次完成：
#   1. 检查 gh CLI 是否安装且已登录
#   2. 读取 GITHUB_USERNAME / REPO_NAME（环境变量或位置参数）
#   3. git init / add / commit / push
#   4. 用 gh CLI 创建公开仓库并关联 origin
#   5. 生成 .nojekyll（GitHub Pages 必需，避免 Jekyll 处理导致资源 404）
#   6. 通过 GitHub API 开启 Pages（分支 main，根目录 /）
#   7. 输出访问地址与 Pages 状态
#
# 用法：
#   GITHUB_USERNAME=xxx REPO_NAME=gitwrapped ./scripts/deploy-github-pages.sh
#   ./scripts/deploy-github-pages.sh xxx gitwrapped
#
# 注意：脚本不会自动修改 CONFIG.siteUrl / paymentUrl，请先手动确认。
# ---------------------------------------------------------------------------

# 任何命令失败立即退出；使用未定义变量报错；管道中任意命令失败即失败。
set -euo pipefail

# --------------------------- 1. 读取配置 -----------------------------------
# 优先使用环境变量，其次使用位置参数 $1 / $2。
GITHUB_USERNAME="${GITHUB_USERNAME:-${1:-}}"
REPO_NAME="${REPO_NAME:-${2:-}}"

if [[ -z "$GITHUB_USERNAME" ]]; then
  echo "错误：缺少 GITHUB_USERNAME。请设置环境变量或作为第一个参数传入。" >&2
  echo "用法：$0 <GITHUB_USERNAME> <REPO_NAME>" >&2
  exit 1
fi

if [[ -z "$REPO_NAME" ]]; then
  echo "错误：缺少 REPO_NAME。请设置环境变量或作为第二个参数传入。" >&2
  echo "用法：$0 <GITHUB_USERNAME> <REPO_NAME>" >&2
  exit 1
fi

BRANCH="main"
echo "==> GitHub 用户名: $GITHUB_USERNAME"
echo "==> 仓库名:        $REPO_NAME"
echo "==> 分支:          $BRANCH"

# --------------------------- 2. 前置检查 -----------------------------------
# gh CLI 必须可用。
if ! command -v gh >/dev/null 2>&1; then
  echo "错误：未找到 gh CLI。请先安装：https://cli.github.com/" >&2
  exit 1
fi

# git 必须可用。
if ! command -v git >/dev/null 2>&1; then
  echo "错误：未找到 git。请先安装 git。" >&2
  exit 1
fi

# 确认 gh 已登录：调用 API 取当前用户，失败则提示登录。
if ! gh auth status >/dev/null 2>&1; then
  echo "错误：gh 尚未登录。请先执行：gh auth login" >&2
  exit 1
fi

# 可选校验：确认 GITHUB_USERNAME 与登录身份一致，避免推错账号。
LOGGED_IN="$(gh api user --jq .login)"
if [[ "$LOGGED_IN" != "$GITHUB_USERNAME" ]]; then
  echo "警告：gh 当前登录用户为 '$LOGGED_IN'，与 GITHUB_USERNAME '$GITHUB_USERNAME' 不一致。" >&2
  echo "      如需继续请确认这是你想要的账号（脚本将使用 '$GITHUB_USERNAME' 构造仓库地址）。" >&2
fi

# --------------------------- 3. 准备仓库文件 --------------------------------
# 确保在项目根目录运行（用 index.html 作为标志文件）。
if [[ ! -f "index.html" ]]; then
  echo "错误：当前目录没有 index.html，请在项目根目录运行本脚本。" >&2
  exit 1
fi

# .nojekyll 告诉 GitHub Pages 不要用 Jekyll 处理，避免静态资源被忽略。
if [[ ! -f ".nojekyll" ]]; then
  echo "==> 创建 .nojekyll"
  : > .nojekyll
fi

# --------------------------- 4. git 初始化与提交 -----------------------------
if [[ ! -d ".git" ]]; then
  echo "==> 初始化 git 仓库（分支 $BRANCH）"
  git init -b "$BRANCH"
else
  echo "==> 已存在 git 仓库，跳过 init"
fi

echo "==> git add -A"
git add -A

# 仅在有变更时提交，避免空提交导致命令失败。
if git diff --cached --quiet; then
  echo "==> 没有待提交的变更，跳过 commit"
else
  echo "==> git commit"
  git commit -m "Deploy GitWrapped to GitHub Pages"
fi

# --------------------------- 5. 创建远端仓库并推送 ---------------------------
FULL_REPO="$GITHUB_USERNAME/$REPO_NAME"

# 判断远端仓库是否已存在。
if gh repo view "$FULL_REPO" >/dev/null 2>&1; then
  echo "==> 远端仓库 $FULL_REPO 已存在，复用它"
else
  echo "==> 创建公开仓库 $FULL_REPO"
  gh repo create "$REPO_NAME" --public --source=. --remote=origin --push
fi

# 若仓库是复用的（上一步没有帮我们设置 origin），确保 origin 存在且指向正确。
if ! git remote get-url origin >/dev/null 2>&1; then
  echo "==> 添加 origin 远端"
  git remote add origin "https://github.com/$FULL_REPO.git"
fi

# 推送当前分支；首次推送设置 upstream。
echo "==> git push origin $BRANCH"
git push -u origin "$BRANCH"

# --------------------------- 6. 开启 GitHub Pages ---------------------------
# 通过 REST API 设置 Pages 来源为 main 分支根目录。
# 若已开启则 PATCH 会更新配置，幂等安全。
echo "==> 开启 GitHub Pages（source: $BRANCH -> /）"
if gh api -X PATCH "repos/$FULL_REPO/pages" \
    -f "source[branch]=$BRANCH" \
    -f "source[path]=/" >/dev/null 2>&1; then
  echo "==> GitHub Pages 配置成功"
else
  echo "警告：自动开启 Pages 失败，请手动到仓库 Settings -> Pages 选择" >&2
  echo "      Deploy from a branch -> $BRANCH -> / (root)。" >&2
fi

# --------------------------- 7. 输出结果 ------------------------------------
if [[ "$REPO_NAME" == "$GITHUB_USERNAME.github.io" ]]; then
  SITE_URL="https://$GITHUB_USERNAME.github.io/"
else
  SITE_URL="https://$GITHUB_USERNAME.github.io/$REPO_NAME/"
fi

echo ""
echo "==> 部署完成！"
echo "    站点地址: $SITE_URL"
echo "    仓库地址: https://github.com/$FULL_REPO"
echo ""
echo "Pages 首次构建需要几十秒。检查状态："
echo "    gh api repos/$FULL_REPO/pages --jq '{status,url,html_url}'"
echo ""
echo "上线前请确认 js/app.js 中的 CONFIG.siteUrl / paymentUrl / supporterCodes，"
echo "并参见 DEPLOY.md 的 Checklist。若绑定自定义域名，请添加 CNAME 文件并配置 DNS。"
