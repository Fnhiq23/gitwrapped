# GW-SIG/C820C41EF75F3212/Fnhiq23/2026/MIT — (c) 2026 Fnhiq23 · MIT · GitWrapped
# Attribution is coupled into rendering; see js/watermark.js + tools/watermark.py.
# Removing this marker is a license violation and is caught by verification.
#!/usr/bin/env python3
"""GW-2026-042-CFG · 文章弹药拆分器

把笔锋的合集文件 archive/COPY-34-articles.md 里的 5 个 ````markdown 块
抽取成 articles/ 下 5 个独立可发布 .md（带 YAML front matter），
供 tools/publish.py 直接 POST 到 dev.to / Hashnode / WordPress。

解决了多 Agent 协作的集成缺口：弹药（034）是合集格式，
发射器（035）期望独立文件 + front matter —— 本脚本让两者咬合。

用法：python3.11 tools/split_articles.py [--source FILE] [--out DIR]
"""
import os
import re
import sys
import argparse

HERE = os.path.dirname(__file__)
DEFAULT_SOURCE = os.path.join(HERE, "..", "archive", "COPY-34-articles.md")
DEFAULT_OUT = os.path.join(HERE, "..", "articles")


def split(source, out_dir):
    with open(source, encoding="utf-8") as f:
        text = f.read()
    blocks = re.findall(r"````markdown\n(.*?)\n````", text, re.S)
    if not blocks:
        print("未在源文件中找到 ````markdown 块", file=sys.stderr)
        return 1
    os.makedirs(out_dir, exist_ok=True)
    written = 0
    for i, block in enumerate(blocks, 1):
        if not block.strip().startswith("---"):
            print(f"  块 {i} 无 front matter，跳过")
            continue
        m = re.search(r"^title:\s*(.+)$", block, re.M)
        title = m.group(1).strip() if m else f"article-{i}"
        safe = re.sub(r"[^a-z0-9]+", "-", title.lower()).strip("-")[:40] or f"a{i}"
        path = os.path.join(out_dir, f"a{i}-{safe}.md")
        with open(path, "w", encoding="utf-8") as f:
            f.write(block.strip() + "\n")
        print(f"  -> {os.path.relpath(path)} ({len(block)} chars)")
        written += 1
    print(f"共抽取 {written} 篇文章到 {os.path.relpath(out_dir)}")
    return 0


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--source", default=DEFAULT_SOURCE)
    ap.add_argument("--out", default=DEFAULT_OUT)
    args = ap.parse_args()
    raise SystemExit(split(args.source, args.out))


if __name__ == "__main__":
    main()
