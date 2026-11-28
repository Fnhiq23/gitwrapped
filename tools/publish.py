# GW-SIG/C820C41EF75F3212/Fnhiq23/2026/MIT — (c) 2026 Fnhiq23 · MIT · GitWrapped
# Attribution is coupled into rendering; see js/watermark.js + tools/watermark.py.
# Removing this marker is a license violation and is caught by verification.
#!/usr/bin/env python3
"""GW-2026-035-CFG · 通用多平台自动发布器

从 Markdown（顶部 YAML front matter + 正文）读取文章，幂等地发布到
dev.to / Hashnode / WordPress。凭据全部来自环境变量，绝不硬编码。

用法：
    python3 tools/publish.py --platform devto --file article.md --dry-run
    python3 tools/publish.py --platform hashnode --file article.md --state state.json
    python3 tools/publish.py --platform wordpress --file ./posts --once

仅依赖 Python 3.11 标准库 + requests（requests 仅在真正联网时需要，
dry-run 不装 requests 也能跑）。
"""
from __future__ import annotations

import argparse
import base64
import glob
import hashlib
import json
import os
import re
import sys
import time
from datetime import datetime, timezone

try:
    import requests
except ImportError:  # dry-run 无依赖
    requests = None

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
DEFAULT_STATE = os.path.join(SCRIPT_DIR, "publish_state.json")

DEVTO_API = "https://dev.to/api/articles"
HASHNODE_API = "https://api.hashnode.com"

# 各平台所需的环境变量名（只用于校验和提示，不打印值）
REQUIRED_ENV = {
    "devto": ["DEVTO_API_KEY"],
    "hashnode": ["HASHNODE_TOKEN", "HASHNODE_PUBLICATION_ID"],
    "wordpress": ["WP_URL", "WP_USER", "WP_APP_PASSWORD"],
}

# AI 披露文案：front matter 里写 ai_disclosure_level 时自动追加到正文末尾
DISCLOSURE_NOTE = {
    "fully_autonomous": "本文由自动化流水线生成并发布（AI disclosure: fully_autonomous）。",
    "ai_assisted": "本文由 AI 辅助创作，经人工审阅后发布（AI disclosure: ai_assisted）。",
    "human": "本文由人工撰写（AI disclosure: human）。",
}


# ---------------------------------------------------------------- front matter

def _clean_scalar(value: str) -> str:
    v = value.strip()
    if len(v) >= 2 and v[0] == v[-1] and v[0] in ("'", '"'):
        v = v[1:-1]
    return v.strip()


def _parse_value(raw: str):
    """解析简单的 YAML 标量：[a, b] / true / false / 字符串。"""
    v = raw.strip()
    if v.startswith("[") and v.endswith("]"):
        inner = v[1:-1].strip()
        return [_clean_scalar(x) for x in inner.split(",") if x.strip()] if inner else []
    if v.lower() in ("true", "false"):
        return v.lower() == "true"
    return _clean_scalar(v)


def parse_simple_yaml(lines):
    """极简 YAML 解析：只支持 key: value、[a,b] 和 '- item' 列表。"""
    meta = {}
    list_key = None
    for raw in lines:
        line = raw.strip()
        if not line or line.startswith("#"):
            continue
        if line.startswith("- ") and list_key:
            item = _clean_scalar(line[2:])
            if item:
                meta[list_key].append(item)
            continue
        if ":" not in line:
            continue
        key, _, value = line.partition(":")
        key = key.strip()
        value = value.strip()
        if not value:
            meta[key] = []
            list_key = key
        else:
            list_key = None
            meta[key] = _parse_value(value)
    return meta


def parse_front_matter(path):
    """返回 (meta, body)。无 front matter 时 meta 为空、body 为全文。"""
    with open(path, encoding="utf-8") as fh:
        text = fh.read().lstrip("\ufeff")

    lines = text.splitlines()
    if not lines or lines[0].strip() != "---":
        return {}, text.strip()

    end = None
    for i in range(1, len(lines)):
        if lines[i].strip() == "---":
            end = i
            break
    if end is None:
        return {}, text.strip()

    meta = parse_simple_yaml(lines[1:end])
    body = "\n".join(lines[end + 1:]).lstrip("\n").rstrip() + "\n"
    return meta, body


# ---------------------------------------------------------------- text helpers

def slugify(text: str) -> str:
    # 保留中文等 Unicode 字符，避免多个中文标签都塌成同一个 slug
    s = re.sub(r"[^\w]+", "-", str(text).lower(), flags=re.UNICODE).strip("-")
    return s or "topic"


def normalize_tags(raw) -> list[str]:
    if isinstance(raw, str):
        tags = [t.strip() for t in raw.split(",")]
    elif isinstance(raw, list):
        tags = [str(t).strip() for t in raw]
    else:
        tags = []
    return [t for t in tags if t]


def resolve_title(meta, body, path) -> str:
    title = str(meta.get("title", "") or "").strip()
    if title:
        return title
    m = re.search(r"^#\s+(.+?)\s*$", body, re.M)
    if m:
        return m.group(1).strip()
    return os.path.splitext(os.path.basename(path))[0]


def auto_description(body: str, limit: int = 155) -> str:
    """没有写 description 时，取第一段正文做摘要。"""
    for line in body.splitlines():
        s = line.strip()
        if not s or s.startswith(("#", "!", ">", "-", "*", "---")):
            continue
        s = re.sub(r"[*_`\[\]]", "", s)
        return s[:limit] + "…" if len(s) > limit else s
    return ""


def apply_disclosure(body: str, meta) -> str:
    level = str(meta.get("ai_disclosure_level", "") or "").strip().lower()
    if not level:
        return body
    note = DISCLOSURE_NOTE.get(level, f"AI disclosure: {level}")
    return f"{body.rstrip()}\n\n---\n\n> {note}\n"


def article_key(title: str) -> str:
    """幂等键：标题（忽略大小写/首尾空白）的 SHA-256。"""
    normalized = title.strip().lower().encode("utf-8")
    return hashlib.sha256(normalized).hexdigest()


def utc_now() -> str:
    return datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


# ---------------------------------------------------------------- payload

def build_payload(platform, title, body, tags, meta):
    published = meta.get("published", True)
    if isinstance(published, str):
        published = published.strip().lower() in ("true", "yes", "1")
    canonical = str(meta.get("canonical_url", "") or "").strip()
    description = str(meta.get("description", "") or "").strip() or auto_description(body)

    if platform == "devto":
        return {"article": {
            "title": title,
            "body_markdown": body,
            "published": bool(published),
            "tags": tags[:5],  # dev.to 最多 5 个标签
            "canonical_url": canonical,
            "description": description,
        }}

    if platform == "hashnode":
        variables = {
            "title": title,
            "contentMarkdown": body,
            "tags": [{"slug": slugify(t), "name": t} for t in tags],
        }
        # publicationId 可选：未配置个人博客时可不传
        pub_id = os.environ.get("HASHNODE_PUBLICATION_ID", "").strip()
        if pub_id:
            variables["publicationId"] = pub_id
        return {
            "query": (
                "mutation PublishPost($input: PublishPostInput!) {"
                " publishPost(input: $input) { post { id slug title url } } }"
            ),
            "variables": {"input": variables},
        }

    # wordpress：REST API 的 content 字段期望 HTML；若站点装了 Markdown 插件
    # （如 WP Githuber MD / Jetpack Markdown）可直接传 Markdown。
    return {
        "title": title,
        "content": body,
        "status": "publish" if published else "draft",
        "excerpt": description,
    }


def build_headers(platform):
    """仅在真正联网时调用；这里才会读取密钥。"""
    if platform == "devto":
        return {
            "api-key": os.environ["DEVTO_API_KEY"],
            "Content-Type": "application/json",
            "Accept": "application/vnd.forem.api-v1+json",
        }
    if platform == "hashnode":
        return {
            "Authorization": "Bearer " + os.environ["HASHNODE_TOKEN"],
            "Content-Type": "application/json",
        }
    user = os.environ["WP_USER"]
    password = os.environ["WP_APP_PASSWORD"]
    token = base64.b64encode(f"{user}:{password}".encode("utf-8")).decode("ascii")
    return {"Authorization": "Basic " + token, "Content-Type": "application/json"}


# ---------------------------------------------------------------- network

def request_with_retry(method, url, *, headers, payload, max_attempts=3, rate_limit_wait=300):
    """429 等待后重试；5xx / 网络错误走指数退避；最多 max_attempts 次。"""
    for attempt in range(1, max_attempts + 1):
        try:
            resp = requests.request(method, url, json=payload, headers=headers, timeout=30)
        except requests.RequestException as exc:
            if attempt == max_attempts:
                raise RuntimeError(f"网络请求失败（已重试 {max_attempts} 次）: {exc}") from exc
            delay = 2 ** attempt
            print(f"[RETRY] 网络异常，{delay}s 后重试 ({attempt}/{max_attempts}): {exc}")
            time.sleep(delay)
            continue

        if resp.status_code == 429:
            if attempt == max_attempts:
                return resp
            wait = rate_limit_wait
            raw_wait = resp.headers.get("Retry-After")
            if raw_wait and raw_wait.isdigit():
                wait = int(raw_wait)
            print(f"[RATE-LIMIT] HTTP 429，等待 {wait}s 后重试 ({attempt}/{max_attempts})")
            time.sleep(wait)
            continue

        if 500 <= resp.status_code < 600:
            if attempt == max_attempts:
                return resp
            delay = 2 ** attempt
            print(f"[RETRY] HTTP {resp.status_code}，{delay}s 后重试 ({attempt}/{max_attempts})")
            time.sleep(delay)
            continue

        return resp
    raise RuntimeError("请求重试逻辑异常")


def endpoint_for(platform):
    if platform == "devto":
        return DEVTO_API
    if platform == "hashnode":
        return HASHNODE_API
    return os.environ["WP_URL"].strip().rstrip("/") + "/wp-json/wp/v2/posts"


def publish_once(platform, payload):
    if requests is None:
        raise RuntimeError("未安装 requests，请先执行：pip install requests")
    url = endpoint_for(platform)
    wait = 300 if platform == "devto" else 60
    resp = request_with_retry(
        "POST", url, headers=build_headers(platform), payload=payload,
        max_attempts=3, rate_limit_wait=wait,
    )
    if resp.status_code >= 400:
        raise RuntimeError(f"HTTP {resp.status_code}: {resp.text[:400]}")
    try:
        data = resp.json()
    except ValueError:
        data = {}

    if platform == "hashnode" and isinstance(data, dict) and data.get("errors"):
        raise RuntimeError("GraphQL 错误: " + json.dumps(data["errors"], ensure_ascii=False)[:400])

    if not isinstance(data, dict):
        return ""
    if platform == "hashnode":
        return data.get("data", {}).get("publishPost", {}).get("post", {}).get("url", "") or ""
    return data.get("url", "") or ""


# ---------------------------------------------------------------- state

def load_state(path):
    if not os.path.exists(path):
        return {"version": 1, "published": {}}
    try:
        with open(path, encoding="utf-8") as fh:
            data = json.load(fh)
    except (OSError, json.JSONDecodeError) as exc:
        raise RuntimeError(f"state 文件损坏: {path} ({exc})") from exc
    if not isinstance(data, dict):
        raise RuntimeError(f"state 文件格式错误（应为 JSON 对象）: {path}")
    data.setdefault("version", 1)
    if not isinstance(data.get("published"), dict):
        data["published"] = {}
    return data


def save_state(path, data):
    parent = os.path.dirname(os.path.abspath(path))
    os.makedirs(parent, exist_ok=True)
    tmp = path + ".tmp"
    with open(tmp, "w", encoding="utf-8") as fh:
        json.dump(data, fh, ensure_ascii=False, indent=2)
        fh.write("\n")
    os.replace(tmp, path)


# ---------------------------------------------------------------- cli

def collect_files(target):
    if os.path.isdir(target):
        return sorted(glob.glob(os.path.join(target, "*.md")))
    return [target]


def parse_args(argv=None):
    parser = argparse.ArgumentParser(
        description="GW-2026-035-CFG 多平台幂等发布器（devto / hashnode / wordpress）"
    )
    parser.add_argument("--platform", required=True, choices=["devto", "hashnode", "wordpress"])
    parser.add_argument("--file", required=True, help="单篇 .md 文件，或含多篇 .md 的目录")
    parser.add_argument("--dry-run", action="store_true", help="只打印将要 POST 的 payload，不联网、不写 state")
    parser.add_argument("--state", default=DEFAULT_STATE, help=f"幂等状态文件（默认 {DEFAULT_STATE}）")
    parser.add_argument("--once", action="store_true", help="每次只处理一篇文章后退出（适合 cron 限流）")
    return parser.parse_args(argv)


def main(argv=None):
    args = parse_args(argv)
    if not os.path.exists(args.file):
        print(f"[ERROR] 找不到文件或目录: {args.file}", file=sys.stderr)
        return 1

    files = collect_files(args.file)
    if args.once:
        files = files[:1]
    if not files:
        print("[WARN] 没有待发布的 .md 文件")
        return 0

    try:
        state = load_state(args.state)
    except RuntimeError as exc:
        print(f"[ERROR] {exc}", file=sys.stderr)
        return 1
    bucket = state["published"].setdefault(args.platform, {})

    if not args.dry_run:
        missing = [name for name in REQUIRED_ENV[args.platform] if not os.environ.get(name)]
        if missing:
            print("[ERROR] 缺少环境变量: " + ", ".join(missing), file=sys.stderr)
            return 1

    published_count = 0
    processed_count = 0
    for path in files:
        meta, body = parse_front_matter(path)
        title = resolve_title(meta, body, path)
        tags = normalize_tags(meta.get("tags"))
        body = apply_disclosure(body, meta)
        key = article_key(title)

        already = key in bucket
        if already:
            print(f"[SKIP] 幂等命中，已发布过: {title}")
            if not args.dry_run:
                continue

        payload = build_payload(args.platform, title, body, tags, meta)

        if args.dry_run:
            processed_count += 1
            print(f"[DRY-RUN] platform={args.platform} file={path}")
            print("[DRY-RUN] 真机运行需环境变量: " + ", ".join(REQUIRED_ENV[args.platform]))
            print(json.dumps(payload, ensure_ascii=False, indent=2))
            continue

        try:
            url = publish_once(args.platform, payload)
        except Exception as exc:
            print(f"[FAIL] {title}: {exc}", file=sys.stderr)
            return 1

        bucket[key] = {
            "title": title,
            "published_at": utc_now(),
            "url": url,
        }
        save_state(args.state, state)
        published_count += 1
        print(f"[OK] {title} -> {url or '(平台未返回 URL)'}")

    if args.dry_run:
        print(f"[DONE] 本次 dry-run 预览 {processed_count} 篇（未联网、未写 state）")
    else:
        print(f"[DONE] 本次发布 {published_count} 篇")
    return 0


if __name__ == "__main__":
    sys.exit(main())
