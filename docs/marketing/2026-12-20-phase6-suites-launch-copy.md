# DiagramPreview 体系化套件发帖与外链分发素材包（2026-12-20）

本素材包围绕最具传播力的 **3 个体系化套件 + 双向转换闭环** 编写，可直接复制发布至对应开发者社区，用于获取高权重自然外链与精准开发者流量。

---

## 1. Hacker News — Show HN（英文）

**Title:**
`Show HN: Local-first visual diff, batch converter, and multi-diagram studio for Mermaid, PlantUML, Draw.io & SQL`

**Post body:**
> Hi HN,
>
> I built **DiagramPreview** (https://diagrampreview.com) because our team kept bouncing between 5 different tabs whenever we updated architecture docs in PRs—especially migrating old `.puml` and `.drawio` files into GitHub-native Mermaid or reviewing SQL/Mermaid diffs in pull requests.
>
> Three browser-local workflows we just shipped (no login, zero file upload):
>
> 1. **Visual Diagram Diff & PR Review** (https://diagrampreview.com/en/diagram-diff): Paste Before/After Mermaid, PlantUML, or SQL DDL side-by-side to see both rendered diagrams, a structural `+ added / - removed` list of nodes/tables/edges, and a 1-click Markdown summary for GitHub PR comments.
> 2. **Batch Diagram Migration Hub** (https://diagrampreview.com/en/batch-converter): Drop up to 50 local `.puml`, `.drawio`, `.mmd`, or `.sql` files and bulk-convert (`PlantUML -> Mermaid`, `Draw.io -> Mermaid`, `Mermaid -> Draw.io`, `Draw.io XML Decoder`, `SQL -> Mermaid ER`) into a single ZIP with a `MIGRATION-REPORT.md`.
> 3. **Multi-Diagram Studio** (https://diagrampreview.com/en/studio): Keep topology, sequence, SQL ER, and D2 diagrams in one localStorage-backed project and export a complete ZIP pack (`source/`, `svg/`, `README.md`).
>
> Also added 2x/3x Retina + transparent PNG export and 1-click GitHub README edit badges. Would love feedback on edge cases in the PlantUML/Draw.io-to-Mermaid parsers!

---

## 2. Reddit (`r/webdev`, `r/devops`, `r/softwarearchitecture`)

**Title:**
`I built a free browser-local tool to visually diff Mermaid/PlantUML/SQL diagrams in PRs and batch-migrate .puml / .drawio files to Mermaid`

**Body:**
> Reviewing 30 lines of changed Mermaid or SQL DDL in a PR diff is painful because you can't quickly see which services or foreign keys were actually added or removed.
>
> I put together three free, no-login browser tools (everything runs locally in the browser):
> - **Diagram Diff**: https://diagrampreview.com/en/diagram-diff — side-by-side Before/After rendering + structural entity/edge diff + copyable GitHub PR review Markdown.
> - **Batch Converter**: https://diagrampreview.com/en/batch-converter — bulk convert up to 50 `.puml`, `.drawio`, `.mmd`, or `.sql` files into one ZIP (`PlantUML → Mermaid`, `Draw.io → Mermaid`, `Mermaid → Draw.io`, `Draw.io XML Decoder`, `SQL → Mermaid ER`).
> - **Multi-Diagram Studio**: https://diagrampreview.com/en/studio — manage a whole RFC diagram pack (Mermaid + D2 + SQL ER) in tabs and export a ZIP with SVGs + `README.md`.
>
> Happy to take parser bug reports or format requests (thinking about BPMN 2.0 next).

---

## 3. 中文社区（掘金 / V2EX / 知乎 / CSDN）

**标题候选：**
- V2EX / 掘金：`做了个免登录、纯前端本地的开发者画图套件：支持架构图 PR Diff、批量把 PlantUML/Draw.io 转 Mermaid、多图项目打包导出`
- 知乎 / CSDN：`告别截图发虚与文档迁移痛苦：一套纯浏览器本地的 Mermaid / PlantUML / Draw.io / D2 开发者工作台`

**正文：**
> 写技术方案、做 PR 评审和迁移历史文档时，经常碰到几个很烦的痛点：
> 1. PR 里改了几十行 Mermaid 或 SQL 建表语句，Code Review 光看代码 Diff 根本看不出架构到底加了哪个节点、删了哪条调用链；
> 2. 老项目里堆了几十个 `.puml` 和 `.drawio` 文件，想迁到 GitHub/飞书原生支持的 Mermaid，一个个手动改太折磨；
> 3. 写一份架构文档需要拓扑图 + 时序图 + ER 图 + 状态机 4 张图，在不同网页间切来切去，导出 PNG 还经常发虚带白底。
>
> 所以我做了一套 **免登录、100% 浏览器本地处理（不上传源码）** 的开发者图表套件 **DiagramPreview**：
>
> - **可视化图表 Diff & PR 评审**：https://diagrampreview.com/zh-CN/diagram-diff
>   左右贴 `Before / After`（支持 Mermaid、PlantUML、SQL DDL），实时并排渲染 + 自动列出 `+ 新增` / `- 删除` 节点与连线，一键复制 GitHub PR Review Markdown 摘要。
> - **批量迁移工作台（最多 50 文件打包 ZIP）**：https://diagrampreview.com/zh-CN/batch-converter
>   本地批量执行 `PlantUML → Mermaid`、`Draw.io → Mermaid`、`Mermaid → Draw.io`、`Draw.io 压缩 XML 解压`、`SQL → Mermaid ER`，附带 `MIGRATION-REPORT.md` 一键下载。
> - **多图项目工作台（Studio）**：https://diagrampreview.com/zh-CN/studio
>   一个本地项目里多标签管理 Mermaid / D2 / SQL / PlantUML，自动存 `localStorage`，一键打包整套 `source/ + svg/ + README.md`。
> - **常用单工具**：
>   - PlantUML 在线编辑器（免装 Java，支持 2x/3x 透明底 PNG）：https://diagrampreview.com/zh-CN/plantuml-preview
>   - Draw.io 本地在线查看（支持压缩与多页，不上传）：https://diagrampreview.com/zh-CN/drawio-preview
>   - D2 绘图在线预览：https://diagrampreview.com/zh-CN/d2-preview
>   - 40 套可直接预览导出的架构/时序/ER 模板库：https://diagrampreview.com/zh-CN/templates
>
> 欢迎大家试用吐槽，如果解析到某些奇葩 PlantUML / Draw.io 语法有问题欢迎直接反馈！
