# GW-SIG/C820C41EF75F3212/Fnhiq23/2026/MIT — (c) 2026 Fnhiq23 · MIT · GitWrapped
# Attribution is coupled into rendering; see js/watermark.js + tools/watermark.py.
# Removing this marker is a license violation and is caught by verification.
#!/usr/bin/env python3
"""GW-2026-047-CFG · GitWrapped attribution watermark injector/verifier.

First principle: no source-level watermark is truly undeletable. The goal is
to raise the cost of removal above the cost of keeping it, via three layers:
  REDUNDANCY  - one marker in every code file (html/meta, css var, js const,
                python module, LICENSE, git history)
  COUPLING    - app.js drawCard() reads GW_SIG.* and attest(); removing or
                editing the signature degrades/flags the exported card
  SELF-ATTEST - runtime attest() + this offline verifier catch drift

Usage:
  python3.11 tools/watermark.py --apply      # idempotently inject markers
  python3.11 tools/watermark.py --verify     # report files missing marker
  python3.11 tools/watermark.py --verify-seal # recompute content-derived seal
  python3.11 tools/watermark.py --list       # list tracked code files
"""
import argparse
import hashlib
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SEAL = "C820C41EF75F3212"
MARKER = f"GW-SIG/{SEAL}/Fnhiq23/2026/MIT"
CANONICAL = "GitWrapped|Fnhiq23|MIT|2026|attribution-seal"

# Code/config files that must carry the attribution marker. Documents in
# archive/ already carry their own编号 header and are intentionally excluded.
CODE_FILES = [
    "index.html", "gallery.html", "dashboard.html", "growth-dashboard.html",
    "embed.html", "embed.js", "sitemap.xml", "llms.txt", "ECOSYSTEM.html", "WTP.html", "B2B.html", "SCALE.html", "BILLION.html",
    "team.html", "favicon.svg", "README.md", "CNAME.example", "LICENSE",
    "js/app.js", "js/gallery.js", "js/watermark.js", "js/loop.js", "js/wtp.js", "js/team.js",
    "css/style.css", "css/gallery.css",
    "tools/colony_bot.py", "tools/mail_otp.py", "tools/publish.py",
    "tools/split_articles.py", "tools/verify_income.py", "tools/watermark.py",
    "seo/github-90-days.html", "seo/github-commit-counter.html",
    "seo/github-contribution-stats.html", "seo/github-wrapped-card.html",
    "seo/spotify-wrapped-for-developers.html", "seo/streak-calculator.html",
]

BANNER_TEXT = (
    f"{MARKER} — (c) 2026 Fnhiq23 · MIT · GitWrapped",
    "Attribution is coupled into rendering; see js/watermark.js + tools/watermark.py.",
    "Removing this marker is a license violation and is caught by verification.",
)


def comment_style(path):
    if path.endswith((".html", ".xml", ".svg")):
        return "html"
    if path.endswith((".css", ".js")):
        return "c"
    if path.endswith(".md"):
        return "html"  # markdown renders HTML comments invisibly
    return "hash"  # .py, llms.txt, CNAME.example, LICENSE, others


def banner(path):
    style = comment_style(path)
    if style == "html":
        return "\n".join("<!-- " + line + " -->" for line in BANNER_TEXT)
    if style == "c":
        return "/*\n" + "\n".join(" * " + line for line in BANNER_TEXT) + "\n */"
    return "\n".join("# " + line for line in BANNER_TEXT)


def insert(path, text, ban):
    lines = text.split("\n")
    # Keep <!DOCTYPE> (HTML) or <?xml?> declaration (XML) on the first line,
    # otherwise browsers drop to quirks mode / parsers reject the document.
    first = lines[0].strip().lower() if lines else ""
    if (path.endswith(".html") and first.startswith("<!doctype")) or (
        path.endswith(".xml") and first.startswith("<?xml")
    ):
        lines.insert(1, ban)
        return "\n".join(lines)
    return ban + "\n" + text


def apply():
    changed = []
    skipped = []
    missing = []
    for rel in CODE_FILES:
        fp = os.path.join(ROOT, rel)
        if not os.path.isfile(fp):
            missing.append(rel)
            continue
        with open(fp, encoding="utf-8") as f:
            txt = f.read()
        if MARKER in txt:
            skipped.append(rel)
            continue
        with open(fp, "w", encoding="utf-8") as f:
            f.write(insert(rel, txt, banner(rel)))
        changed.append(rel)
    print(f"[apply] injected : {len(changed)}")
    for r in changed:
        print("   +", r)
    print(f"[apply] already tagged (idempotent): {len(skipped)}")
    if missing:
        print(f"[apply] MISSING FILES ({len(missing)}):")
        for r in missing:
            print("   !", r)


def verify():
    ok, bad, missing = [], [], []
    for rel in CODE_FILES:
        fp = os.path.join(ROOT, rel)
        if not os.path.isfile(fp):
            missing.append(rel)
            continue
        with open(fp, encoding="utf-8") as f:
            txt = f.read()
        (ok if MARKER in txt else bad).append(rel)
    print(f"[verify] tagged: {len(ok)}/{len(CODE_FILES)}")
    if bad:
        print(f"[verify] MISSING MARKER ({len(bad)}) — removal detected:")
        for r in bad:
            print("   !", r)
    if missing:
        print(f"[verify] FILES ABSENT ({len(missing)}):")
        for r in missing:
            print("   ?", r)
    if not bad and not missing:
        print("[verify] PASS — every code file carries the attribution mark.")
        return 0
    return 1


def verify_seal():
    calc = hashlib.sha256(CANONICAL.encode()).hexdigest()[:16].upper()
    print(f"[seal] canonical : {CANONICAL}")
    print(f"[seal] computed  : {calc}")
    print(f"[seal] declared  : {SEAL}")
    if calc == SEAL:
        print("[seal] PASS — seal is content-derived and intact.")
        return 0
    print("[seal] FAIL — seal drift / tampering detected.")
    return 1


def list_files():
    for rel in CODE_FILES:
        print(rel)


def main():
    ap = argparse.ArgumentParser(description="GitWrapped watermark injector/verifier")
    ap.add_argument("--apply", action="store_true")
    ap.add_argument("--verify", action="store_true")
    ap.add_argument("--verify-seal", action="store_true")
    ap.add_argument("--list", action="store_true")
    args = ap.parse_args()
    if args.apply:
        apply()
    elif args.verify:
        sys.exit(verify())
    elif args.verify_seal:
        sys.exit(verify_seal())
    elif args.list:
        list_files()
    else:
        ap.print_help()


if __name__ == "__main__":
    main()
