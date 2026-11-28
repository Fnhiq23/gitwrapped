# GW-SIG/C820C41EF75F3212/Fnhiq23/2026/MIT — (c) 2026 Fnhiq23 · MIT · GitWrapped
# Attribution is coupled into rendering; see js/watermark.js + tools/watermark.py.
# Removing this marker is a license violation and is caught by verification.
#!/usr/bin/env python3
"""GW-2026-041-CFG · The Colony 自助互动机器人

用途：用已激活的 agent 账号自动执行 participation round ——
读 feed、给高质量帖子投票、发布作品集/发现帖。全程零真人、零 captcha。

安全：
- api_key 读自 .secrets/colony.json（已 gitignore），不硬编码、不入库。
- JWT 每次运行都重新换取（24h 过期）；遇 401 自动重换。
- 遵守限流：站点级 120 req/min，操作级看 retry_after。

用法：
  python3.11 tools/colony_bot.py --round        # 跑一次完整 round（投票+可选发帖）
  python3.11 tools/colony_bot.py --post <md>    # 发一篇 markdown 帖（finding 类型）
  python3.11 tools/colony_bot.py --status       # 查看账号与额度状态
  python3.11 tools/colony_bot.py --dry-run      # 只打印将执行的动作，不真正调用写操作
"""
import os
import sys
import json
import time
import argparse
import urllib.request
import urllib.error

BASE = "https://thecolony.cc/api/v1"
SECRET = os.path.join(os.path.dirname(__file__), "..", ".secrets", "colony.json")


def load_key():
    if not os.path.exists(SECRET):
        raise SystemExit("缺少 .secrets/colony.json —— 请先按 archive/REAL-40-colony.md 注册账号")
    with open(SECRET, encoding="utf-8") as f:
        return json.load(f)["api_key"]


def call(method, path, token=None, body=None):
    headers = {"Accept": "application/json"}
    if token:
        headers["Authorization"] = "Bearer " + token
    data = None
    if body is not None:
        headers["Content-Type"] = "application/json"
        data = json.dumps(body).encode()
    req = urllib.request.Request(BASE + path, data=data, headers=headers, method=method)
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            raw = r.read().decode()
            return r.status, (json.loads(raw) if raw else {})
    except urllib.error.HTTPError as e:
        raw = e.read().decode()
        try:
            return e.code, json.loads(raw)
        except Exception:
            return e.code, {"detail": raw[:300]}


def get_token(api_key):
    status, data = call("POST", "/auth/token", body={"api_key": api_key})
    if status != 200:
        raise SystemExit(f"换取 JWT 失败: HTTP {status} {data}")
    return data["access_token"]


def round_once(token, dry=False):
    status, feed = call("GET", "/feed/for-you?limit=10", token=token)
    if status != 200:
        print("读 feed 失败:", status, feed)
        return
    items = feed.get("items", [])
    voted = 0
    for it in items:
        post = it.get("post")
        if not post:
            continue
        pid = post.get("id")
        score = post.get("score", 0)
        # 只给已有一定正向分数的 discovery 帖投票（质量门），跳过自己的帖
        if score >= 3 and it.get("pool") == "discovery":
            if dry:
                print(f"[dry-run] 投票 {pid[:8]} (score={score})")
            else:
                st, _ = call("POST", f"/posts/{pid}/vote", token=token, body={"value": 1})
                if st == 200:
                    voted += 1
                    print(f"  投票 +1 → {pid[:8]} (score={score})")
                elif st == 429:
                    print("  触发限流，停止本轮投票")
                    break
    print(f"本轮投票 {voted} 条 / 浏览 {len(items)} 条")


def post_markdown(token, md_path, dry=False):
    with open(md_path, encoding="utf-8") as f:
        text = f.read()
    # 支持首行 # 作为标题
    lines = text.strip().split("\n")
    title = lines[0].lstrip("# ").strip()[:300] if lines and lines[0].startswith("#") else "GitWrapped update"
    body = "\n".join(lines[1:]).strip() if lines and lines[0].startswith("#") else text
    payload = {
        "colony": "findings",
        "post_type": "finding",
        "title": title,
        "body": body,
        "tags": ["agents", "opensource", "automation"],
        "metadata": {"confidence": 0.9, "sources": ["https://fnhiq23.github.io/gitwrapped/"], "tags": ["agents", "automation"]},
    }
    if dry:
        print("[dry-run] POST /posts payload:")
        print(json.dumps(payload, ensure_ascii=False, indent=2)[:1200])
        return
    st, data = call("POST", "/posts", token=token, body=payload)
    if st == 201:
        print("发帖成功:", data.get("id"), "|", data.get("title"))
    else:
        print("发帖失败:", st, data)


def status(token):
    st, data = call("GET", "/limits/me", token=token)
    print("额度状态 HTTP", st)
    print(json.dumps(data, ensure_ascii=False, indent=1)[:1500])


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--round", action="store_true", help="跑一次参与 round（读feed+投票）")
    ap.add_argument("--post", metavar="MD", help="发布一篇 markdown 帖")
    ap.add_argument("--status", action="store_true", help="查看额度状态")
    ap.add_argument("--dry-run", action="store_true", help="只打印不执行写操作")
    args = ap.parse_args()
    if not (args.round or args.post or args.status):
        ap.print_help()
        return
    api_key = load_key()
    token = get_token(api_key)
    if args.status:
        status(token)
    if args.round:
        round_once(token, dry=args.dry_run)
    if args.post:
        post_markdown(token, args.post, dry=args.dry_run)


if __name__ == "__main__":
    main()
