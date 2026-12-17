# DiagramPreview Phase 2 扩词与流量增长执行计划

日期：2026-12-16

## 目标

在 Phase 1（导航收束、去重、首批 5 个转换/细分页、25 个独立模板页）已上线并通过生产 SEO 审计的基础上，执行 Phase 2 规模化扩词，全面覆盖 Mermaid 全系图表类型、Draw.io/Mermaid 导出刚需词与 40 个高频工程模板 pSEO 矩阵。

## 执行批次

### Batch A：新增 6 个高搜索量细分图表与转换器落地页
全部复用本地/同源成熟渲染引擎，补齐 10 语言包，英中进入 `sitemap-core.xml`（49 → 61 URL）：
1. `/mermaid-flowchart-editor` — Mermaid 流程图在线编辑器
2. `/mermaid-sequence-diagram` — Mermaid 时序图在线编辑器
3. `/mermaid-class-diagram` — Mermaid 类图（UML Class）在线编辑器
4. `/mermaid-state-diagram` — Mermaid 状态图（stateDiagram-v2）在线编辑器
5. `/mermaid-to-pdf` — Mermaid 转 PDF 导出工具
6. `/drawio-to-png` — Draw.io 转 PNG 本地转换器（复用 PR3 本地 Draw.io 解析与导出引擎）

### Batch B：pSEO 模板库扩充至 40 页 + 源码一键复制体验
- 在 `src/config/templates.ts` 新增 15 个高搜索量开发/架构/数据/DevOps 模板（总计 40 个独立模板 URL）。
- 新增 `CopySourceButton.tsx` 客户端按钮，在 `/templates/[slug]` 页面提供“一键复制源码”与“一键在编辑器中打开并导出”双动线。

### Batch C：首页高价值内链矩阵 & 同步全站审计
- 保持首页冻结 `title`、`H1` 与 390px 零溢出，新增轻量“按图表类型与转换器直达”快捷入口区，将首页权重精准导向全部核心转换器与 Mermaid 图表细分页。
- 同步更新 `src/config/tools.ts`、`src/lib/input-detector.ts`、`src/config/seo-focus.ts`、`scripts/audit-core-content.mjs`、`scripts/audit-seo-submission.mjs`。

### Batch D：全量回归验证
- `npm run typecheck`
- `npm run test:core-tools`
- `node scripts/audit-core-content.mjs`
- `npm run build`
- 本地 `next start` 运行 `node scripts/audit-seo-submission.mjs` 校验全部 61 个核心 URL 与 `hreflang` 互链。
