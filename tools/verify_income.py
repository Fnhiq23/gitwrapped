# GW-SIG/C820C41EF75F3212/Fnhiq23/2026/MIT — (c) 2026 Fnhiq23 · MIT · GitWrapped
# Attribution is coupled into rendering; see js/watermark.js + tools/watermark.py.
# Removing this marker is a license violation and is caught by verification.
#!/usr/bin/env python3
"""GW-2026-032-CFG · 第一笔钱验收脚本

用途：从 QQ 邮箱读取 PayPal 到账通知，核对金额，生成收入记录。
授权码从环境变量 QQ_MAIL_AUTHCODE 读取，不硬编码。
不发送邮件，不修改邮箱，只读。
"""
import os
import re
import sys
import json
import datetime
import imaplib
from email import message_from_bytes
from email.header import decode_header, make_header

USER = os.environ.get("QQ_MAIL_USER", "80306495@qq.com")
CODE = os.environ.get("QQ_MAIL_AUTHCODE", "")
LEDGER = os.path.join(os.path.dirname(__file__), "..", "archive", "income-ledger.json")


def dec(raw):
    try:
        return str(make_header(decode_header(raw or "")))
    except Exception:
        return str(raw)


def parse_amount(text):
    # 匹配 $5.00 / USD 5.00 / 5,00 USD 等
    pats = [
        r"(?:USD|\$)\s*([0-9]+[.,][0-9]{2})",
        r"([0-9]+[.,][0-9]{2})\s*(?:USD|\$)",
        r"\$\s*([0-9]+)",
    ]
    for p in pats:
        m = re.search(p, text, re.I)
        if m:
            return float(m.group(1).replace(",", "."))
    return None


def scan(since_days=180):
    if not CODE:
        print("ERROR: 请设置 QQ_MAIL_AUTHCODE", file=sys.stderr)
        return []
    import datetime
    from email.utils import parsedate_to_datetime
    since = (datetime.date.today() - datetime.timedelta(days=since_days)).strftime("%d-%b-%Y")
    m = imaplib.IMAP4_SSL("imap.qq.com", 993, timeout=25)
    m.login(USER, CODE)
    m.select("INBOX")
    # 按日期搜索，避免依赖邮件 ID 顺序（QQ 邮箱 ID 非时间序，见 mail_otp.py 已验证方案）
    typ, data = m.search(None, "SINCE", since)
    ids = data[0].split()
    results = []
    for i in ids[::-1]:
        typ, d = m.fetch(i, "(RFC822)")
        if typ != "OK" or not d or not d[0]:
            continue
        msg = message_from_bytes(d[0][1])
        frm = dec(msg.get("From", ""))
        subj = dec(msg.get("Subject", ""))
        combined = subj + " "
        if msg.is_multipart():
            for part in msg.walk():
                if part.get_content_type() in ("text/plain", "text/html"):
                    try:
                        combined += part.get_payload(decode=True).decode("utf-8", "ignore")[:1500]
                    except Exception:
                        pass
        else:
            try:
                combined += msg.get_payload(decode=True).decode("utf-8", "ignore")[:1500]
            except Exception:
                pass
        low = combined.lower()
        # 放宽匹配：发件人或正文出现 paypal 即纳入候选
        if "paypal" not in frm.lower() and "paypal" not in low:
            continue
        amount = parse_amount(combined)
        is_income = any(k in low for k in [
            "payment received", "you've received", "received a payment",
            "money added", "已收到", "收款", "到账", "付款成功",
        ])
        try:
            ts = parsedate_to_datetime(msg.get("Date", "")).timestamp()
        except Exception:
            ts = 0
        results.append((ts, {
            "from": frm[:60],
            "subject": subj[:80],
            "amount_usd": amount,
            "looks_like_income": is_income,
            "date": msg.get("Date", ""),
        }))
    m.logout()
    results.sort(reverse=True, key=lambda x: x[0])  # 最新的在前
    return [r for _, r in results]


def load_ledger():
    if os.path.exists(LEDGER):
        try:
            with open(LEDGER, encoding="utf-8") as f:
                return json.load(f)
        except Exception:
            pass
    return {"records": [], "total_usd": 0.0}


def main():
    hits = scan()
    income = [h for h in hits if h["looks_like_income"] and h["amount_usd"]]
    if not income:
        print("尚未在邮箱中发现 PayPal 到账通知。")
        print(f"（近 180 天共扫描到 {len(hits)} 封 PayPal 相关邮件）")
        for h in hits[:10]:
            amt = f"${h['amount_usd']:.2f}" if h["amount_usd"] else "金额未识别"
            flag = "到账" if h["looks_like_income"] else "非到账"
            print(f"  - [{flag}/{amt}] {h['subject'][:60]}")
        return
    ledger = load_ledger()
    known = {(r["subject"], r["amount_usd"]) for r in ledger["records"]}
    new = [h for h in income if (h["subject"], h["amount_usd"]) not in known]
    for h in new:
        ledger["records"].append({
            "at": datetime.datetime.now().isoformat(timespec="seconds"),
            "subject": h["subject"],
            "amount_usd": h["amount_usd"],
        })
        ledger["total_usd"] = round(ledger["total_usd"] + h["amount_usd"], 2)
    if new:
        with open(LEDGER, "w", encoding="utf-8") as f:
            json.dump(ledger, f, ensure_ascii=False, indent=2)
        for h in new:
            print(f"+ ${h['amount_usd']:.2f}  {h['subject'][:60]}")
        print(f"新增 {len(new)} 笔，累计收入 ${ledger['total_usd']:.2f}")
        print(f"账本：{os.path.abspath(LEDGER)}")
    else:
        print(f"无新到账。累计收入 ${ledger['total_usd']:.2f}（{len(ledger['records'])} 笔）")


if __name__ == "__main__":
    main()
