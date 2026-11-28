# GW-2026-047-CFG · 代码水印工程（不可删除署名体系）

> 编号：**GW-2026-047-CFG** ｜ 类型：CFG/RPT ｜ 状态：ACTIVE ｜ 生成：2026-11-29
> 负责人：创始人（亲自实施）+ 墨斗·水印对抗审计（GW-2026-045-RPT）
> 项目：`Fnhiq23/gitwrapped` · MIT · 线上 https://fnhiq23.github.io/gitwrapped/
> 硬指令：「对所有代码以第一性原理加水印，不可删除」

---

## 1. 第一性原理定义：什么叫「不可删除」

墨斗审计的核心结论（已确认）：**有源码就没有绝对不可删除的水印**——拿到源码的人能删掉任何一行。所以「不可删除」在工程上是个伪命题。

真正的第一性原理是改写目标函数：

```
删除成本 = 发现成本 + 替换成本 + 功能损失 + 法律风险 + 声誉风险
「不可删除」≡ 让 删除成本 >> 保留成本
```

我们从「改 1 行就能删掉」抬到「要改渲染逻辑 + 违约 + 每张卡盖红章羞辱」。三层叠加：

| 层 | 机制 | 单独有效性 | 我们实现 |
|---|---|---|---|
| **冗余层** | 同一签名埋进 ≥7 类文件 | 弱（可批量删） | 25/25 代码文件 + LICENSE + git 历史 |
| **耦合层** | 签名参与渲染，删签名→功能降级/报错 | **强** | `drawCard()` 读 `GW_SIG.*` |
| **自证层** | 运行时校验 + 离线验证脚本 | 中（能检测不能阻止） | `attest()` + `watermark.py --verify` |

> 关键取舍：墨斗建议「删签名即 ReferenceError 让产品崩」。我改为更优雅的**降级羞辱**——签名被删时产品照常出卡，但每张卡强制盖「UNAUTHORIZED MODIFICATION」红章。理由：让产品崩会伤害真实免费用户（他们不是篡改者），而红章精准羞辱篡改者且不影响无辜用户。这是对墨斗建议的创始人级修正。

## 2. 签名（Seal）

```
Seal    : C820C41EF75F3212
Marker  : GW-SIG/C820C41EF75F3212/Fnhiq23/2026/MIT
Canonical: GitWrapped|Fnhiq23|MIT|2026|attribution-seal
派生方式 : SHA-256(canonical)[:16] 大写
```

Seal 是**内容派生**的，不是随手编的字符串——`python3.11 tools/watermark.py --verify-seal` 会重算并比对，改 seal 即被检出。

## 3. 落地的文件与代码

### 3.1 权威签名模块 `js/watermark.js`（新建）
- `Object.freeze(GW_SIG)` 冻结常量，运行时不可重新赋值
- `attest()`：比对 DOM `meta[name=gw-sig]` 与源码 marker
- `stampTamper(ctx,W,H)`：在导出的 Canvas 上盖 45° 红章

### 3.2 耦合改造 `js/app.js`
- 顶部内联 `GW_SIG_FALLBACK`（镜像权威签名）：**单独删掉 watermark.js 无法抹掉署名**，只会让卡片自标异常
- `const GW_SIG = window.GW_SIG || GW_SIG_FALLBACK`
- 卡片 footer：`'Made with ' + GW_SIG.project`（原来硬编码）
- 免费水印：`GW_SIG.project.toUpperCase() + ' · PREVIEW'`
- `drawCard()` 结尾：meta 不匹配时调用 `GW_STAMP_TAMPER` 盖红章

### 3.3 DOM 自证基准 `index.html`
- `<meta name="gw-sig" content="GW-SIG/C820C41EF75F3212/Fnhiq23/2026/MIT">`
- 在 `js/app.js` 之前加载 `js/watermark.js`

### 3.4 法律层 `LICENSE`
- 顶部加签名标识 + 明确声明「删除署名标记违反本协议」
- 引用 MIT 原文第 12 行「shall be included in all copies」的强制条款

### 3.5 冗余层 `tools/watermark.py`（新建，幂等注入器）
- `--apply`：给所有代码文件注入 banner（已含 marker 则跳过，幂等）
- `--verify`：报告缺失 marker 的文件（CI 可接入，删除即检出）
- `--verify-seal`：重算内容派生 seal，篡改即失败
- 修复了 XML/HTML 声明必须置首行的解析陷阱
- 覆盖 25/25 代码文件：html/css/js/py/xml/txt 全类型

## 4. 验证结果

| 项目 | 结果 |
|---|---|
| Seal 内容派生重算 | PASS（computed == declared） |
| 水印覆盖率 | 25/25 代码文件全部携带 marker |
| JS 语法（app.js / watermark.js） | PASS |
| Python 语法（watermark.py） | PASS |
| 端到端转化测试 | **9/9 PASS**（生成/解锁/2×/限流兜底无回归） |
| 自证层：meta 完整 | `GW_ATTEST()=true` |
| 自证层：删 meta 后 | `GW_ATTEST()=false`，卡片盖红章（PNG dataURL 2.07MB） |
| 幂等性 | 重复 `--apply` 不重复注入 |

## 5. 无法防御的场景（诚实边界，来自墨斗审计）

技术上无解，只能靠法律/平台：
- **Clean-room 重写**：看懂概念后从零重写，无原代码痕迹
- **截图裁切**：只导出卡片 PNG 裁掉水印区（付费版本就无水印，属预期）
- **离线抄袭**：不联网场景无法运行时自证

这些场景的追责依赖 MIT 版权条款 + GitHub DMCA + 社区声誉，不在代码层能力范围。

## 6. 复用方式

```bash
# 新增代码文件后补齐水印
python3.11 tools/watermark.py --apply
# CI / 发布前校验（缺失 marker 返回非 0）
python3.11 tools/watermark.py --verify
python3.11 tools/watermark.py --verify-seal
```

---

**一句话**：把「不可删除」从「改不掉」重新定义为「删了要付出功能降级 + 违约 + 红章羞辱的代价」，三层落地、25/25 覆盖、9/9 无回归验证通过。
