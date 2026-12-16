# DiagramPreview 流量扩展与 SEO 深度优化执行计划

日期：2026-12-16

## 目标

在不破坏既有冻结 SEO 元信息（首页、`mermaid-to-drawio`、`plantuml-preview` 等既有 title/H1/canonical）与现有测试基线的前提下，通过信息架构收束、消除模板重复文案、新增高搜索量单意图落地页与独立模板页（pSEO）、补齐核心词变体与提升桌面工作区体验，系统性扩大 `diagrampreview.com` 的主题关键词覆盖与自然搜索流量承接能力。

## 执行批次

### Batch 1：菜单与页脚内链重构
- **HeaderNav**：顶部一级导航新增 `Converters` 入口；Mega Menu 从 77 个堆叠链接精简为 Top 24 核心图表工具（6 组 × 每组 4 个），并将每组 `View all` 对齐到正确 Hub；所有 78+ 工具在 `/tools` 目录与对应 Hub 完整可访问（修复原漏配的 `webpage-to-markdown`）。
- **SiteFooter**：补齐 5 大 Hub 分类枢纽链接，全部接入多语言文案，消除非英文页面的硬编码英文栏目。

### Batch 2：消除 78 页模板重复文案（去重增质）
- **ToolSeoSections**：移除原先在全部 78 个工具页中逐字重复的 3 个通用模板区块（通用 Review Checklist、通用 Limits、通用 Tool Maturity 说明，约 180 词全站重复内容），显著降低页面模板重复率，让搜索引擎抓取焦点集中在每个工具独有的使用步骤、场景、FAQ、SEO 正文与 Deep Dive。

### Batch 3：新增 5 个高搜索量转换/细分图表落地页
复用现有成熟前端/同源渲染引擎，新增以下高需求单意图页面（完整覆盖全部 10 个 locale 字典，英中进入核心提交清单）：
1. `/mermaid-to-png` — Mermaid to PNG Converter
2. `/mermaid-to-svg` — Mermaid to SVG Converter
3. `/plantuml-to-svg` — PlantUML to SVG Converter
4. `/mermaid-er-diagram` — Mermaid ER Diagram Editor
5. `/mermaid-gantt-chart` — Mermaid Gantt Chart Editor

### Batch 4：模板库升级为 pSEO 独立模板页 `/templates/[slug]`
- 扩充 `src/config/templates.ts` 至 24 个高频开发者图表模板（覆盖 OAuth2、JWT、Stripe Webhook、微服务、RAG AI 管道、AWS 三层架构、SaaS 多租户 ER、RBAC ER、Git 分支流、项目甘特图、CI/CD 流水线、Kubernetes Ingress 等高频搜索场景）。
- 新增 `src/app/[locale]/templates/[slug]/page.tsx`，提供独立 SEO 元信息、Breadcrumb/TechArticle 结构化数据、可复制源码、一键“Open in Editor”按钮与相关模板互链。
- 接入 `sitemap.ts`，并在 `/templates` 列表页建立到每个独立模板页的清晰内链。

### Batch 5：核心词变体补齐与核心体验升级
- 保持既有核心页冻结 `title` 与 `H1` 不变，在 `en.json` 核心工具的 `seoBody` 与 `faq` 中自然补齐缺失的高频变体词（`mermaid to drawio`、`mermaid live preview`、`mermaid editor online`、`plantuml online editor`、`plantuml viewer`、`open drawio file online`、`diagrams.net viewer`、`create table to er diagram`、`database schema visualizer`）。
- 升级 `ToolShell.tsx`，将桌面端左右并排工作区（Split View）从 5 个扩展至全部 25+ 核心图表/架构/Schema/转换器工具。
- 优化首页 `page.tsx`：将 `WaitlistCta` 移至核心浏览区底部，避免打断用户进入工具的主动线。

### Batch 6：全量回归验证
- `npm run typecheck`
- `npm run test:core-tools`
- `npm run build`
- 启动本地生产服务运行 `npm run seo:audit`（校验 core content + robots + core sitemap + canonical + page-level hreflang 互链）
