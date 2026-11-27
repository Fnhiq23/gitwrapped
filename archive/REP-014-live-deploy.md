# GW-2026-014-RPT · 线上部署验证报告

- **产物编号**：GW-2026-014-RPT
- **生成时间**：2026-11-28 01:10 CST
- **负责人**：AI（创始人角色）
- **状态**：ACTIVE

## 结论

GitWrapped 已通过内置发布通道上线，公网可访问，全球 CDN，零服务器成本。

- **线上地址**：https://aa199405c86db004c.app.workbuddy.host/?sharecode=CPC7U5NIYZ
- **sharecode 说明**：URL 中的 `?sharecode=CPC7U5NIYZ` 是访问凭据，分享时必须整条复制，删除后他人无法访问。

## 真实浏览器端到端验证（2026-11-28）

| 检查项 | 结果 | 说明 |
|---|---|---|
| 页面加载 | ✅ 200 | 标题正确 |
| 卡片生成 | ✅ | 真实数据 gaearon：35 commits / 7 repos |
| 自动域名回链 | ✅ | `CONFIG.siteUrl` 自动派生为线上 host，卡片水印指向正确地址 |
| 画廊页 | ✅ | 8 张示例卡渲染正常 |
| JS 报错 | ✅ 无 | 控制台零错误 |

## 部署通道决策记录

- 授权账号：GitHub `Fnhiq23`（Gitbud MCP 已连接）+ 邮箱 `80306495@qq.com`。
- GitHub MCP 身份可读（`get_me` 成功），但**建仓权限被拒**：`create_repository` 返回 `403 Resource not accessible by integration`；向不存在仓库写文件返回 `404`。
- 结论：集成应用无建仓/写仓库权限，故改用内置发布通道完成上线。若要 GitHub Pages 永久仓库链接，需创始人本人在 `gh auth login` 后执行 `GW-2026-009-CFG` 脚本。
- 邮箱：`80306495@qq.com` 无 SMTP 授权码、无邮件 MCP，**当前无法代发邮件**。

## 备注

子资源（js/css）直接用 curl 请求会返回 403（访问控制要求带 sharecode 会话），浏览器带完整链接访问一切正常，属预期行为。
