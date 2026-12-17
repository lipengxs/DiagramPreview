# DiagramPreview Phase 3 体验跃升与站内 SEO 闭环执行计划

日期：2026-12-17

## 目标

围绕已上线的 61 个核心页与 40 个 pSEO 独立模板页，打通核心可视化体验、导出质量、站内博客权重传导与搜索结果结构化数据（SERP 富摘要），显著提升停留时长、导出转化率与页面收录质量。

## 执行批次

### Batch 1：高倍高清 PNG 导出（1x / 2x / 3x + 透明背景）
- 升级 `src/lib/exporters/png.ts` 支持 `scale`（默认 2x Retina 清晰度，安全上限仍受 8192px / 16M 像素保护）与 `transparent` 背景开关。
- 在 `ExportToolbar.tsx` 与 `ToolShell.tsx` 中增加简洁的 PNG 导出选项（1x/2x/3x、白底/透明切换），直接强化 `/mermaid-to-png`、`/drawio-to-png` 及所有图表的导出体验。

### Batch 2：预览画布专业级交互升级（Zoom / Fullscreen / Dot Grid）
- 升级 `PreviewPane.tsx`，在预览区顶栏加入缩放控制（`-` / `100%` / `+`，50%–200%）、网格画布背景开关与一键全屏查看弹层，并保持 390px 移动端零溢出。

### Batch 3：40 个 `/templates/[slug]` 独立模板页实时可视化成图预览
- 新增客户端组件 `src/components/templates/TemplateLivePreview.tsx`：对 Mermaid 模板直接用本地 Mermaid 引擎渲染实时 SVG，并提供一键下载 SVG / PNG（2x）；对 PlantUML 模板复用同源 `/api/tools/plantuml` 渲染预览。
- 嵌入 `src/app/[locale]/templates/[slug]/page.tsx` 代码块上方，让搜索落地用户第一眼即看到成图。

### Batch 4：博客内链打通 + 工具页/Hub 页结构化数据闭环
- 更新 `src/config/blog.ts`，将 Mermaid / PlantUML / Draw.io / SQL / API 等核心博客的关联 `tools` 接入 Phase 1 & Phase 2 新增的 11 个高搜索量工具。
- 在 `src/app/[locale]/tool-page.tsx` 补齐 `BreadcrumbList` JSON-LD（`DiagramPreview > Hub > Tool`）。
- 在 `src/app/[locale]/hub-page.tsx` 移除与主列表重复的 `Priority workflows` 卡片清单，并补齐 `CollectionPage` + `BreadcrumbList` JSON-LD。

### Batch 5：全量回归验证
- `npm run typecheck`
- `npm run test:core-tools`
- `node scripts/audit-core-content.mjs`
- `npm run build`
- 本地 `next start` 运行 `node scripts/audit-seo-submission.mjs`（61/61 核心 URL + 331 组 `hreflang` 互链 + 抽检模板页与工具页 Breadcrumb JSON-LD）。
