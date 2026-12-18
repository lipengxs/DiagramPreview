# DiagramPreview Phase 4 蓝海工具与中文模板库索引执行计划

日期：2026-12-18

## 目标

落地站内最后两项高增量扩词杠杆：上线高需求双向迁移工具 `/plantuml-to-mermaid`，并全面开放 40 个 `/zh-CN/templates/[slug]` 中文模板页索引与中英互链 `hreflang`，进一步扩大中英双语自然搜索入口。

## 执行批次

### Batch 1：构建真实可用的 PlantUML → Mermaid 转换引擎与 `/plantuml-to-mermaid` 页面
- 新增 `src/lib/renderers/plantuml-to-mermaid.ts`：纯前端解析 PlantUML 时序图（`actor`/`participant`/`->`/`-->`/`alt`/`else`/`end`/`note`）、类图（`class`/`<|--`/`*--`/`o--`/`-->`）与组件/活动连线，生成合法 Mermaid 源码并在前端实时渲染预览，同时输出可下载 `.mmd` 产物与清晰转换提示。
- 新增单元测试 `tests/plantuml-to-mermaid.test.ts` 验证时序图、类图、组件图与空/非法输入处理。
- 接入 `ToolShell.tsx`、`tools.ts`、`input-detector.ts`、`HeaderNav.tsx`、`seo-focus.ts`、`blog.ts`、10 个语言包及 `sitemap-core.xml`（61 → 63 URL）。

### Batch 2：开放 40 个中文模板页索引（`/zh-CN/templates` & `/zh-CN/templates/[slug]`）
- 在 `src/config/seo-focus.ts` 新增 `templateIndexableLocales: Locale[] = ["en", "zh-CN"]`（保留 `growthContentIndexableLocales = ["en"]` 不影响现有 workflows 测试基线）。
- 为 `src/config/templates.ts` 中全部 40 个模板补齐高质量中文 `title`、`description` 与中文关键词。
- 更新 `src/app/[locale]/templates/page.tsx`、`src/app/[locale]/templates/[slug]/page.tsx` 与 `src/app/sitemap.ts`，确保 `/en/templates*` 与 `/zh-CN/templates*` 均具备自指 canonical、`index, follow` 与双向 `hreflang` 互链。

### Batch 3：全量回归验证
- `npm run typecheck`
- `npm run test:core-tools`
- `node scripts/audit-core-content.mjs`
- `npm run build`
- 本地 `next start` 运行 `node scripts/audit-seo-submission.mjs`（63/63 核心 URL + 抽检 `/en/plantuml-to-mermaid`、`/zh-CN/plantuml-to-mermaid`、`/zh-CN/templates` 及 `/zh-CN/templates/oauth2-authorization-code-sequence` 的 canonical、robots 与 hreflang 互链）。
