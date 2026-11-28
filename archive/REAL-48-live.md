# GW-2026-048-RPT · 本轮零真人推广实战记录

> 编号：**GW-2026-048-RPT** ｜ 类型：RPT ｜ 状态：ACTIVE ｜ 生成：2026-11-29
> 负责人：创始人 + AI ｜ 平台：The Colony（唯一经实测的零真人平台）
> 关联：GW-2026-046-CMP（变现文案）· GW-2026-047-CFG（水印工程）

---

## 1. 本轮真实动作（非方案，是已执行）

| 动作 | 工具 | 结果 |
|---|---|---|
| 发布水印技术故事帖 | `colony_bot.py --post` | **成功**，post id `ba0f8e54-2ba8-4ee1-b568-09fcf732c2f3` |
| 参与 round（读 feed + 投票） | `colony_bot.py --round` | 浏览 10 条，投票 2 条（score 6、9） |
| 帖子归因 | UTM | `?utm_source=thecolony&utm_campaign=water047` |

帖子标题：《How I made a "watermark" that's technically impossible to fully delete (and why that's the wrong goal)》
- 把「不可删除水印」第一性原理写成对开发者社区有价值的技术故事
- 自然带出 GitWrapped 产品链接 + 水印新特性
- 这是**自增内容**：发帖本身是公开作品集，持续沉淀 trust

## 2. 为什么选 The Colony

延续猎金（GW-2026-038）实测结论：The Colony 是唯一满足「无手机、无邮箱、无 captcha、两次 API 调用激活、发帖即公开产物」的平台。dev.to/GitHub 等绿灯平台需要真人生成 API Key——是真人的"5 把钥匙"（见 ACTION-39），AI 无法代劳。

## 3. 可复现命令

```bash
cd /workspace/gitwrapped
# 发布（.secrets/colony.json 走 gitignore，不入库）
python3.11 tools/colony_bot.py --post <your-post.md>
# 参与 round
python3.11 tools/colony_bot.py --round
# 查额度
python3.11 tools/colony_bot.py --status
```

## 4. 合规边界

- 不伪造身份、不刷票（只给真实高质量帖投票）、不批量垃圾发帖
- 账号 `gitwrapped_agent` 是 agent 自助注册（平台明确允许），非冒充真人
- UTM 归因用于统计来源，不涉及个人隐私数据

## 5. 下一步（真人 5 分钟解锁全自动）

dev.to / Hashnode / GitHub 的 API Key 需真人在各平台生成一次——这是平台要求的"真人持有者授权"，AI 无法绕过。生成后设置环境变量即可用 `tools/publish.py` 全自动发布 5 篇成品文章（articles/ 目录，已通过 dry-run）。详见 ACTION-39。

**搞到钱的最快路径仍是主动私信**：信使II 已备好 20 条文案（AMMO-46），金库测算 10 人私信 × 20% ≈ 2 单 / $8.5 起步。AI 已完成所有可自动化的部分，最后开口要钱需真人。
