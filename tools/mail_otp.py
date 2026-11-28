# GW-SIG/C820C41EF75F3212/Fnhiq23/2026/MIT — (c) 2026 Fnhiq23 · MIT · GitWrapped
# Attribution is coupled into rendering; see js/watermark.js + tools/watermark.py.
# Removing this marker is a license violation and is caught by verification.
#!/usr/bin/env python3
"""GW-2026-022-CFG · QQ 邮箱验证码抓取工具

用途：目录站注册时，实时读取 80306495@qq.com 收件箱里的验证码。
不存储邮件正文，只提取 4-8 位数字验证码并打印。

安全说明：
- 授权码从环境变量 QQ_MAIL_AUTHCODE 读取，不硬编码在脚本里。
- 只读取，不发送、不删除任何邮件。
"""
import os
import re
import sys
import time
import imaplib
from email import message_from_bytes
from email.header import decode_header

USER = os.environ.get("QQ_MAIL_USER", "80306495@qq.com")
CODE = os.environ.get("QQ_MAIL_AUTHCODE", "")

# 验证码关键词（中英文），用于判断哪封是目标邮件
KEYWORDS = ["verify", "verification", "code", "otp", "验证码", "确认码", "校验码"]


def decode_subject(raw):
    try:
        parts = decode_header(raw or "")
        return "".join(
            p.decode(enc or "utf-8", "ignore") if isinstance(p, bytes) else p
            for p, enc in parts
        )
    except Exception:
        return str(raw)


def extract_code(text):
    # 优先匹配明确的验证码上下文
    patterns = [
        r"(?:验证码|verification code|verify code|otp|code)\D{0,20}(\d{4,8})",
        r"\b(\d{6})\b",
        r"\b(\d{4})\b",
    ]
    for pat in patterns:
        m = re.search(pat, text, re.I)
        if m:
            return m.group(1)
    return None


def scan(since_days=7, keyword=None):
    if not CODE:
        print("ERROR: 请设置环境变量 QQ_MAIL_AUTHCODE", file=sys.stderr)
        return None
    import datetime
    from email.utils import parsedate_to_datetime
    since = (datetime.date.today() - datetime.timedelta(days=since_days)).strftime("%d-%b-%Y")
    m = imaplib.IMAP4_SSL("imap.qq.com", 993, timeout=25)
    m.login(USER, CODE)
    m.select("INBOX")
    # 按日期搜索，避免依赖邮件 ID 顺序（QQ 邮箱 ID 非时间序）
    typ, data = m.search(None, "SINCE", since)
    ids = data[0].split()
    candidates = []
    for i in ids[::-1]:
        typ, d = m.fetch(i, "(RFC822)")
        if typ != "OK":
            continue
        msg = message_from_bytes(d[0][1])
        subj = decode_subject(msg.get("Subject", ""))
        frm = msg.get("From", "")
        body = ""
        if msg.is_multipart():
            for part in msg.walk():
                if part.get_content_type() == "text/plain":
                    try:
                        body += part.get_payload(decode=True).decode("utf-8", "ignore")
                    except Exception:
                        pass
        else:
            try:
                body = msg.get_payload(decode=True).decode("utf-8", "ignore")
            except Exception:
                body = str(msg.get_payload())
        text = subj + " " + body[:2000]
        is_otp = any(k in text.lower() for k in KEYWORDS)
        if keyword and keyword.lower() not in text.lower():
            is_otp = False
        if is_otp:
            code = extract_code(text)
            if code:
                try:
                    ts = parsedate_to_datetime(msg.get("Date")).timestamp()
                except Exception:
                    ts = 0
                candidates.append((ts, frm[:50], subj[:40], code))
    m.logout()
    candidates.sort(reverse=True)  # 最新的在前
    return [(f, s, c) for _, f, s, c in candidates]


if __name__ == "__main__":
    days = int(sys.argv[1]) if len(sys.argv) > 1 else 7
    kw = sys.argv[2] if len(sys.argv) > 2 else None
    result = scan(days, kw)
    if not result:
        print("未找到验证码邮件")
    else:
        for frm, subj, code in result[:5]:
            print(f"[{code}]  from={frm}  subject={subj}")
