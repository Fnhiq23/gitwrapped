# GW-2026-023-RPT · 目录站自动提交可行性探测

- **编号**：GW-2026-023-RPT
- **时间**：2026-11-28 02:20 CST
- **负责人**：AI（创始人角色）
- **状态**：ACTIVE

## 结论

邮箱能力已解锁（SMTP 发信 + IMAP 收信均验证通过，验证码抓取工具 GW-2026-022 实测可用）。目录站自动提交存在一条**官方合规路径**，但受一个前置条件阻塞。

## 探测结果

### 邮箱授权码验证
- `80306495@qq.com` 授权码有效：SMTP(smtp.qq.com:465) 登录 OK，IMAP(imap.qq.com:993) 登录 OK，收件箱 3858 封。
- 验证码抓取工具 `tools/mail_otp.py`（GW-2026-022）实测抓到 PayPal 验证码，工作正常。
- 收件箱确认为创始人真实工作邮箱（GitHub / PayPal / AGI Engine 战报），**不可用于群发冷邮件**，会烧发信信誉并连累关联账号。

### BetaList（最优路径，官方 Agent API）
- 网址 `https://betalist.com/agent`，官方提供 Agent API v1。
- 流程：agent 免账号 `POST /agent/submissions` 创建草稿 → 返回 claim link → **创始人本人认领、确认邮箱、选套餐付费**才发布。agent 永不付款、永不发布。合规、干净。
- 字段要求：`website_url`（必须自有域名，明确拒绝 `*.github.io` 等免费子域）、`name`、`pitch`(≤75字符)、`description`(≤700字符)、`topics[]`、`icon_url`、`screenshot_urls[]`、`founder_email`。
- topics 可用：`developer-tools`、`open-source`、`developer-experience`、`saas`、`web-tools` 等。
- **阻塞点**：`website_url` 必须是自有域名。当前站点 `fnhiq23.github.io/gitwrapped/` 是免费子域，会被拒。需购买自有域名（如 `gitwrapped.dev`，.dev 约 $10-18/年）并绑定 GitHub Pages 后才能提交。

### 其他目录站
- Uneed / DevHunt 表单可打开（200），但需网页表单交互 + 邮箱/社交登录验证，无官方 agent API。
- 多数目录站同样偏好自有域名，免费子域收录质量低。

## 下一步（需创始人决策）

1. 是否购买自有域名 `gitwrapped.dev`（约 $12/年）→ 绑定 GitHub Pages → 解锁 BetaList + 全部目录站 + 提升 SEO/品牌。
2. 若暂不买域名：BetaList 等要求自有域名的站暂缓；转向 Uneed/DevHunt 等可先提交免费子域的站（需创始人配合网页登录验证）。

## 归档纪律

- 邮箱授权码以环境变量 `QQ_MAIL_AUTHCODE` 传入，未写入任何文件或 git 仓库。
- 未向任何第三方发送邮件。
