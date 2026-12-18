import type {ToolSlug} from "./tools";
import type {WorkflowSlug} from "./workflows";

type LocalizedIntent = {
  intent: string;
  bestFor: string[];
  notFor: string[];
  failureModes: string[];
  workflow: string;
  workflowBody: string;
};

type SeoToolIntent = {
  workflowSlug: WorkflowSlug;
  en: LocalizedIntent;
  zh: LocalizedIntent;
  es?: LocalizedIntent;
  de?: LocalizedIntent;
  fr?: LocalizedIntent;
};

const toolIntent: Partial<Record<ToolSlug, SeoToolIntent>> = {
  "text-to-mermaid": {
    workflowSlug: "ai-generated-mermaid-workflow",
    en: {
      intent: "Turn rough notes, prompts, and incident text into Mermaid source that can be reviewed before publishing.",
      bestFor: ["AI-generated Mermaid drafts", "Incident timelines", "Architecture notes that need a first diagram"],
      notFor: ["Final architecture approval without human review", "Very large system maps in one prompt", "Private source or secrets in prompts"],
      failureModes: ["Vague prompts invent missing services", "Long labels make the diagram unreadable", "The wrong diagram type hides request order or data relationships"],
      workflow: "AI Mermaid review workflow",
      workflowBody: "Generate a small Mermaid draft, preview syntax, remove invented nodes, then export only after the source is readable."
    },
    zh: {
      intent: "把需求笔记、prompt 和故障描述转成可 review 的 Mermaid 源码，再进入发布流程。",
      bestFor: ["AI 生成 Mermaid 初稿", "故障时间线", "需要先画出结构的架构笔记"],
      notFor: ["未经人工确认的最终架构结论", "一次生成超大系统全景图", "包含私密源码或密钥的 prompt"],
      failureModes: ["prompt 太泛会让模型虚构服务", "label 过长导致图不可读", "图表类型选错会隐藏调用顺序或数据关系"],
      workflow: "AI Mermaid review 工作流",
      workflowBody: "先生成小 Mermaid 草稿，预览语法，删除虚构节点，再在源码可维护时导出。"
    }
  },
  "mermaid-preview": {
    workflowSlug: "ai-generated-mermaid-workflow",
    en: {
      intent: "Preview and validate Mermaid before it becomes README content, PR notes, or exported assets.",
      bestFor: ["README Mermaid blocks", "AI Mermaid output review", "Flowchart and sequence syntax checks"],
      notFor: ["Editing draw.io layout visually", "Replacing source-code review", "Publishing generated diagrams without checking labels"],
      failureModes: ["Missing diagram headers", "Markdown fences pasted with extra prose", "Oversized nodes and branches that should be split"],
      workflow: "Preview before fix and export",
      workflowBody: "Use Mermaid Preview as the review surface before fixing syntax, converting to draw.io, or exporting SVG/PNG."
    },
    zh: {
      intent: "在 Mermaid 进入 README、PR 说明或导出资产前，先预览并验证。",
      bestFor: ["README Mermaid 代码块", "AI Mermaid 输出 review", "流程图和时序图语法检查"],
      notFor: ["可视化编辑 draw.io 布局", "替代源码评审", "不检查 label 就发布生成图"],
      failureModes: ["缺少 diagram header", "复制了 Markdown 围栏和额外说明", "节点和分支过大，应拆成小图"],
      workflow: "Preview 后再修复和导出",
      workflowBody: "先把 Mermaid Preview 作为 review 界面，再修语法、转 draw.io 或导出 SVG/PNG。"
    }
  },
  "mermaid-to-drawio": {
    workflowSlug: "mermaid-to-drawio-documentation-workflow",
    en: {
      intent: "Move Mermaid diagrams from docs-as-code into editable draw.io / diagrams.net handoff files.",
      bestFor: ["README Mermaid migration", "AI Mermaid to editable diagrams", "Stakeholder handoff when visual editing matters"],
      notFor: ["Round-tripping draw.io back to Mermaid", "Advanced Mermaid syntax that needs exact visual parity", "Replacing the original Mermaid source"],
      failureModes: ["Unsupported structures stop conversion", "More than 36 nodes or 40 relationships stops conversion", "Sequence diagrams become relationship graphs and lose message order"],
      workflow: "Mermaid to draw.io documentation workflow",
      workflowBody: "Preview Mermaid first, convert only stable diagrams, then inspect the draw.io XML before sharing."
    },
    zh: {
      intent: "把 docs-as-code 里的 Mermaid 转成可编辑的 draw.io / diagrams.net 交付文件。",
      bestFor: ["README Mermaid 迁移", "AI Mermaid 转可编辑图", "需要非开发同事可视化编辑的交接"],
      notFor: ["draw.io 可靠反转回 Mermaid", "要求高级 Mermaid 语法完全等价", "替代原始 Mermaid 源码"],
      failureModes: ["不支持的结构会停止转换", "超过 36 节点或 40 条关系会停止转换", "时序图转为关系图，不保留消息顺序"],
      workflow: "Mermaid to draw.io 文档工作流",
      workflowBody: "先预览 Mermaid，只转换稳定图，再检查 draw.io XML 后分享。"
    }
  },
  "plantuml-to-drawio": {
    workflowSlug: "mermaid-to-drawio-documentation-workflow",
    en: {
      intent: "Convert PlantUML source into editable diagrams.net files for documentation handoff.",
      bestFor: ["Sequence diagrams that need visual editing", "PlantUML docs moving to draw.io", "Team handoff from text source to editable XML"],
      notFor: ["Remote include-heavy PlantUML files", "Large multi-page architecture packs in one source", "Exact round-trip conversion back to PlantUML"],
      failureModes: ["Includes and macros may not resolve locally", "Complex layout directives can differ after conversion", "Participant names should be checked after export"],
      workflow: "Editable diagram documentation workflow",
      workflowBody: "Keep PlantUML as source of record, convert focused diagrams, and review the generated draw.io file before publishing."
    },
    zh: {
      intent: "把 PlantUML 源码转成可编辑的 diagrams.net 文件，用于文档交接。",
      bestFor: ["需要可视化编辑的时序图", "PlantUML 文档迁移到 draw.io", "从文本源码交接到可编辑 XML"],
      notFor: ["大量远程 include 的 PlantUML 文件", "一个源码里塞进多页架构包", "可靠反向转换回 PlantUML"],
      failureModes: ["include 和宏可能无法本地解析", "复杂 layout 指令转换后可能有差异", "导出后要检查参与者名称"],
      workflow: "可编辑图表文档工作流",
      workflowBody: "保留 PlantUML 作为源码，只转换聚焦图，并在发布前 review 生成的 draw.io 文件。"
    }
  },
  "drawio-preview": {
    workflowSlug: "open-drawio-file-online",
    en: {
      intent: "Open a draw.io file locally, preview supported flat shapes and export the selected page.",
      bestFor: ["Opening diagrams.net XML safely", "Checking pages and object counts", "Reviewing handoff files before sharing"],
      notFor: ["Full diagrams.net editing", "Groups, swimlanes, images or custom shapes", "Preserving an entire multi-page file in the current-page export"],
      failureModes: ["Incomplete XML cannot be parsed", "Unsupported objects block image export on that page", "Files above 2 MiB or 20 pages, or pages above 500 cells, exceed viewer limits"],
      workflow: "Draw.io inspect and export workflow",
      workflowBody: "Select the page, compare labels and connectors, then export SVG/PNG or its XML. Keep the original file for all other pages and metadata."
    },
    zh: {
      intent: "在浏览器本地打开 draw.io 文件，预览支持的平面图形并导出当前页。",
      bestFor: ["安全打开 diagrams.net XML", "检查页面数和对象数", "分享前 review 交付文件"],
      notFor: ["完整替代 diagrams.net 编辑器", "分组、泳道、图片和自定义形状", "用当前页导出保留整个多页文件"],
      failureModes: ["不完整 XML 无法解析", "不支持的对象会阻止该页图片导出", "超过 2 MiB、20 页或每页 500 cell 会超出查看器限制"],
      workflow: "Draw.io 检查与导出工作流",
      workflowBody: "先选页面并核对标签与连线，再导出 SVG/PNG 或当前页 XML；原文件用于保留其他页面和元信息。"
    },
    es: {
      intent: "Abre un archivo draw.io localmente, revisa las formas planas compatibles y exporta la página seleccionada.",
      bestFor: ["Abrir XML de diagrams.net", "Seleccionar y revisar páginas", "Exportar una página como SVG, PNG o XML"],
      notFor: ["Edición completa como diagrams.net", "Grupos, carriles, imágenes y formas personalizadas", "Conservar todas las páginas en una exportación de una página"],
      failureModes: ["El XML incompleto no se puede analizar", "Los objetos no compatibles bloquean la exportación de imágenes de esa página", "Límites de 2 MiB, 20 páginas y 500 celdas por página"],
      workflow: "Revisar y exportar Draw.io",
      workflowBody: "Selecciona una página, comprueba etiquetas y conectores y exporta SVG/PNG o XML. Conserva el archivo original para mantener el resto de páginas y metadatos."
    },
    de: {
      intent: "Draw.io-XML online öffnen und vor der Übergabe Seiten, Objekte, ausgeblendete Inhalte und externe Ressourcen prüfen.",
      bestFor: ["Diagrams.net-Dateien ohne Installation prüfen", "Seiten- und Objektstruktur kontrollieren", "Übergabedateien vor dem Teilen untersuchen"],
      notFor: ["Vollständige Bearbeitung wie in diagrams.net", "Ungeprüfte versteckte Seiten übernehmen", "XML mit unbekannten externen Ressourcen veröffentlichen"],
      failureModes: ["Unvollständiges mxfile-XML kann nicht gerendert werden", "Externe Bilder sind beim Weitergeben eventuell nicht verfügbar", "Ausgeblendete Entwurfsseiten können unfertige Inhalte enthalten"],
      workflow: "Draw.io prüfen und exportieren",
      workflowBody: "Zuerst Seiten, Objekte und Ressourcen kontrollieren. Erst danach die Datei als SVG exportieren oder in einen Konvertierungsablauf übernehmen."
    }
  },
  "openapi-to-sequence": {
    workflowSlug: "api-debugging-sequence-diagram",
    en: {
      intent: "Turn focused OpenAPI paths into sequence diagrams for API review and debugging.",
      bestFor: ["One API journey per diagram", "4xx and 5xx response review", "Backend handoff from contract to sequence"],
      notFor: ["Rendering an entire large OpenAPI spec at once", "Replacing contract validation", "Ignoring auth, retry, timeout, and error responses"],
      failureModes: ["Huge specs create unreadable diagrams", "Missing operationId or tags reduce actor clarity", "No 4xx/5xx responses weakens debugging value"],
      workflow: "OpenAPI debugging sequence workflow",
      workflowBody: "Start from a narrow path group, include success and failure responses, then connect the output to API error flow review."
    },
    zh: {
      intent: "把聚焦的 OpenAPI path 转成时序图，用于 API 评审和排障。",
      bestFor: ["一个 API journey 一张图", "4xx/5xx 响应 review", "从接口契约交接到调用时序"],
      notFor: ["一次渲染超大 OpenAPI 全量文档", "替代契约校验", "忽略认证、重试、超时和错误响应"],
      failureModes: ["超大 spec 会生成不可读图", "缺少 operationId 或 tags 会降低参与者清晰度", "没有 4xx/5xx 会削弱排障价值"],
      workflow: "OpenAPI 排障时序图工作流",
      workflowBody: "从窄 path group 开始，包含成功和失败响应，再连接到 API error flow review。"
    },
    fr: {
      intent: "Transformer un parcours OpenAPI ciblé en diagramme de séquence pour examiner les appels, l'authentification et les erreurs d'une API.",
      bestFor: ["Un parcours API par diagramme", "Analyse des réponses 4xx et 5xx", "Revue des délais, nouvelles tentatives et dépendances"],
      notFor: ["Afficher une spécification OpenAPI entière sur un seul diagramme", "Remplacer la validation du contrat", "Masquer les erreurs et les règles d'authentification"],
      failureModes: ["Une spécification trop large produit un diagramme illisible", "Des operationId ou tags absents rendent les acteurs ambigus", "Sans réponses 4xx et 5xx, le diagramme aide peu au diagnostic"],
      workflow: "Diagnostic OpenAPI par diagramme de séquence",
      workflowBody: "Commencez par un petit groupe de chemins, conservez les réponses de succès et d'échec, puis reliez le résultat au flux d'erreur API."
    }
  },
  "api-error-flow-diagram": {
    workflowSlug: "api-debugging-sequence-diagram",
    en: {
      intent: "Document API failure paths so retries, validation errors, auth failures, and timeouts are visible.",
      bestFor: ["Incident notes", "Error response documentation", "Backend review of retry and timeout behavior"],
      notFor: ["Happy-path-only API docs", "Replacing logs or traces", "Hiding error ownership in generic boxes"],
      failureModes: ["No status codes makes the flow vague", "Missing owner systems hides escalation paths", "Retry loops need explicit stop conditions"],
      workflow: "API debugging and error flow workflow",
      workflowBody: "Pair sequence diagrams with error flow diagrams so reviewers see both request order and failure handling."
    },
    zh: {
      intent: "把 API 失败路径画出来，让重试、校验错误、认证失败和超时可见。",
      bestFor: ["故障复盘记录", "错误响应文档", "后端 review 重试和超时行为"],
      notFor: ["只有 happy path 的接口说明", "替代日志或 trace", "用泛化盒子隐藏错误归属"],
      failureModes: ["没有状态码会让流程含糊", "缺少 owner 系统会隐藏升级路径", "重试循环需要明确停止条件"],
      workflow: "API 排障与错误流程工作流",
      workflowBody: "把时序图和错误流程图配套使用，让评审者同时看到调用顺序和失败处理。"
    }
  },
  "json-schema-visualizer": {
    workflowSlug: "schema-visualization-workflow",
    en: {
      intent: "Visualize JSON Schema contracts before they become API docs, forms, or SDK handoff notes.",
      bestFor: ["Required field review", "Nested object and array inspection", "Enum/default/reference documentation"],
      notFor: ["Validating business rules not present in the schema", "Large unrelated schemas in one page", "Replacing contract tests"],
      failureModes: ["Missing required fields weakens docs", "Deep nesting may need focused sub-schemas", "References and additionalProperties should be reviewed explicitly"],
      workflow: "JSON Schema to form and docs workflow",
      workflowBody: "Preview the schema shape, open the form preview, then link the contract into API or SDK documentation."
    },
    zh: {
      intent: "在 JSON Schema 进入 API 文档、表单或 SDK 交接前，先可视化契约结构。",
      bestFor: ["required 字段 review", "嵌套 object 和 array 检查", "enum/default/reference 文档化"],
      notFor: ["校验 schema 外的业务规则", "一个页面塞入大量无关 schema", "替代契约测试"],
      failureModes: ["缺少 required 会削弱文档约束", "深层嵌套应拆子 schema 检查", "references 和 additionalProperties 需要明确 review"],
      workflow: "JSON Schema 到表单和文档工作流",
      workflowBody: "先预览 schema 结构，再打开表单预览，并把契约链接到 API 或 SDK 文档。"
    }
  },
  "json-schema-form-preview": {
    workflowSlug: "schema-visualization-workflow",
    en: {
      intent: "Preview the form experience generated from JSON Schema before handing it to docs or product teams.",
      bestFor: ["Required field UX checks", "Enum and default value review", "Nested object and array form previews"],
      notFor: ["Production form hosting", "Replacing design review", "Schemas with unresolved remote refs"],
      failureModes: ["Invalid JSON stops preview", "Missing titles/descriptions creates unclear fields", "Deep arrays may need smaller examples"],
      workflow: "Schema to form preview workflow",
      workflowBody: "Use the visualizer first for contract shape, then use form preview to inspect how fields behave for readers and product teams."
    },
    zh: {
      intent: "在 JSON Schema 交给文档或产品团队前，预览自动生成表单的体验。",
      bestFor: ["required 字段 UX 检查", "enum 和 default 值 review", "嵌套 object 和 array 表单预览"],
      notFor: ["生产表单托管", "替代设计评审", "包含未解析远程 refs 的 schema"],
      failureModes: ["非法 JSON 会停止预览", "缺少 title/description 会导致字段不清楚", "深层 array 应使用更小示例"],
      workflow: "Schema 到表单预览工作流",
      workflowBody: "先用 visualizer 看契约结构，再用 form preview 检查字段对读者和产品团队是否清晰。"
    }
  },
  "protobuf-schema-visualizer": {
    workflowSlug: "schema-visualization-workflow",
    en: {
      intent: "Inspect Protobuf messages, services, and field relationships before publishing API or SDK docs.",
      bestFor: ["Message and service review", "Field number and enum inspection", "API contract handoff for SDK teams"],
      notFor: ["Compiling .proto files", "Replacing compatibility checks", "Large repo-wide protobuf scans in one paste"],
      failureModes: ["Missing imports may hide context", "Field renames need compatibility review", "Services and messages should be documented together"],
      workflow: "Protobuf schema documentation workflow",
      workflowBody: "Visualize messages and services, compare breaking-change risk, then link the output into schema documentation."
    },
    zh: {
      intent: "在 API 或 SDK 文档发布前，检查 Protobuf messages、services 和字段关系。",
      bestFor: ["message 和 service review", "字段编号和 enum 检查", "面向 SDK 团队的 API 契约交接"],
      notFor: [".proto 编译", "替代兼容性检查", "一次粘贴全仓库 protobuf 扫描"],
      failureModes: ["缺少 imports 可能隐藏上下文", "字段重命名需要兼容性 review", "service 和 message 应配套文档化"],
      workflow: "Protobuf schema 文档工作流",
      workflowBody: "先可视化 message 和 service，比较破坏性变更风险，再链接到 schema 文档。"
    },
    es: {
      intent: "Revisar visualmente mensajes, servicios, enums y números de campo Protobuf antes de publicar documentación gRPC o entregar un contrato a un SDK.",
      bestFor: ["Revisión conjunta de messages y services", "Cambios de campos, enums y repeated", "Documentación de contratos gRPC para equipos SDK"],
      notFor: ["Compilar archivos .proto", "Sustituir pruebas de compatibilidad", "Pegar todo un repositorio Protobuf en una sola vista"],
      failureModes: ["Imports ausentes pueden ocultar tipos relacionados", "Renombrar o reutilizar números de campo puede romper compatibilidad", "Separar services de sus messages reduce el contexto de la revisión"],
      workflow: "Documentación visual de contratos Protobuf",
      workflowBody: "Visualiza messages y services juntos, revisa el riesgo de cambios incompatibles y enlaza el resultado desde la documentación de la API o del SDK."
    }
  },
  "mermaid-to-png": {
    workflowSlug: "technical-publishing-preview-workflow",
    en: {
      intent: "Turn Mermaid diagrams into crisp 2x/3x PNG images with white or transparent backgrounds for slides, PRs, and wikis.",
      bestFor: ["PowerPoint & Google Slides", "Jira, Slack, and Confluence attachments", "ChatGPT/Claude Mermaid snapshots"],
      notFor: ["Vector editing in Figma (use Mermaid to SVG)", "Interactive drag-and-drop editing (use Mermaid to draw.io)"],
      failureModes: ["Unquoted special characters in node labels", "Markdown ```mermaid fences pasted verbatim", "Extremely wide graphs exceeding 8192px"],
      workflow: "Publishing Mermaid images cleanly",
      workflowBody: "Validate Mermaid syntax live, choose 2x/3x scale and optional transparent background, then export crisp PNG."
    },
    zh: {
      intent: "将 Mermaid 代码在浏览器本地导出为 2x/3x 高清 PNG（支持透明底），直接用于 PPT、PR 和团队文档。",
      bestFor: ["PPT 与汇报胶片", "飞书/钉钉/Jira/Confluence 配图", "AI 生成 Mermaid 的快速出图"],
      notFor: ["需要导入 Figma 改矢量路径（改用 Mermaid 转 SVG）", "需要同事拖拽改排版（改用 Mermaid 转 draw.io）"],
      failureModes: ["节点文案含特殊符号未加引号", "复制时带入了 ```mermaid 代码围栏", "超大图单边超过 8192px 需拆分"],
      workflow: "技术文档配图发布流程",
      workflowBody: "先实时核对 Mermaid 排版，选择 2x/3x 倍率与透明底开关，再一键导出高清 PNG。"
    }
  },
  "mermaid-to-svg": {
    workflowSlug: "technical-publishing-preview-workflow",
    en: {
      intent: "Export Mermaid diagrams as resolution-independent SVG vectors for documentation sites, Git repos, and Figma.",
      bestFor: ["VitePress / Docusaurus / Mintlify docs", "Importing diagrams into Figma or Illustrator", "Retina & print-sharp vector diagrams"],
      notFor: ["Chat apps that block SVG uploads (use Mermaid to PNG)", "Editable diagrams.net files (use Mermaid to draw.io)"],
      failureModes: ["Long unwrapped labels overflowing boxes", "Missing diagram type header on line 1"],
      workflow: "Vector documentation publishing",
      workflowBody: "Keep .mmd source in Git, preview layout here, and commit clean SVG assets alongside documentation."
    },
    zh: {
      intent: "将 Mermaid 图表导出为无损缩放的 SVG 矢量文件，适合文档站、Git 仓库和 Figma 二次精修。",
      bestFor: ["VitePress / Docusaurus / 语雀文档站", "拖入 Figma 或 Illustrator 做品牌配色", "高分屏与打印场景"],
      notFor: ["不支持上传 SVG 的聊天软件（改用 Mermaid 转 PNG）", "需要非研发拖拽修改（改用 Mermaid 转 draw.io）"],
      failureModes: ["长文本未换行导致文字溢出节点框", "首行遗漏图表类型声明"],
      workflow: "矢量技术文档发布流程",
      workflowBody: "在 Git 中保留 .mmd 源码，预览确认排版后导出干净的 SVG 矢量文件。"
    }
  },
  "mermaid-to-pdf": {
    workflowSlug: "technical-publishing-preview-workflow",
    en: {
      intent: "Convert Mermaid flowcharts, sequence diagrams, and Gantt charts into clean printable PDF handouts.",
      bestFor: ["Formal RFCs and vendor proposals", "Printable sprint Gantt schedules", "Compliance & audit archives"],
      notFor: ["Web embeds (use SVG or PNG)", "Collaborative diagram editing (use draw.io)"],
      failureModes: ["Using Portrait mode for wide LR flowcharts", "Leaving browser print headers/footers enabled"],
      workflow: "Print-ready technical publishing",
      workflowBody: "Verify diagram readability, match Landscape/Portrait orientation, and save clean vector PDF."
    },
    zh: {
      intent: "将 Mermaid 流程图、时序图与甘特图导出为高清可打印 PDF，适合正式评审与归档。",
      bestFor: ["正式技术方案与招投标附件", "线下评审会打印甘特图", "合规与审计文档归档"],
      notFor: ["网页嵌入（改用 SVG/PNG）", "多人在线拖拽编辑（改用 draw.io）"],
      failureModes: ["宽幅横向流程图误选纵向纸张", "未在浏览器打印面板关闭页眉页脚"],
      workflow: "正式文档打印与发布流程",
      workflowBody: "先核对图表布局，按宽高比匹配横向/纵向纸张，再导出清晰矢量 PDF。"
    }
  },
  "drawio-to-png": {
    workflowSlug: "open-drawio-file-online",
    en: {
      intent: "Open compressed or multi-page .drawio files locally in the browser and export the selected page to 2x/3x PNG.",
      bestFor: ["Exporting .drawio attachments without desktop apps", "Extracting one tab from multi-page files", "Private local rendering with zero upload"],
      notFor: ["Complex custom icon libraries or swimlanes", "Full visual editing (use diagrams.net)"],
      failureModes: ["Unsupported custom stencil libraries block image export", "Files above 2 MiB or 20 pages exceed browser limits"],
      workflow: "Local draw.io inspection and export",
      workflowBody: "Open .drawio locally, pick the target page, choose 2x/3x PNG scale, and download without uploading."
    },
    zh: {
      intent: "在浏览器本地打开压缩或多页 .drawio 文件，直接将当前页导出为 2x/3x 高清 PNG，全程零上传。",
      bestFor: ["免装客户端导出 .drawio 配图", "从多页架构文件中单页导出 PNG", "保护内网架构隐私的本地转换"],
      notFor: ["包含复杂自定义图标库或泳道图的文件", "完整可视化拖拽编辑（使用 diagrams.net）"],
      failureModes: ["暂不支持的自定义图形会提示并阻止导出残缺图", "超过 2 MiB 或 20 页的文件超限"],
      workflow: "本地 draw.io 检查与导出流程",
      workflowBody: "本地选择 .drawio 文件，切换目标页面，选择 2x/3x 与透明底开关一键下载。"
    }
  },
  "drawio-to-mermaid": {
    workflowSlug: "mermaid-to-drawio-documentation-workflow",
    en: {
      intent: "Convert standard .drawio XML flowcharts back into clean, Git-diffable Mermaid flowchart syntax locally.",
      bestFor: ["Migrating legacy .drawio diagrams into GitHub Markdown", "Turning visual boxes into AI-editable Mermaid code", "Completing Mermaid <-> draw.io workflows"],
      notFor: ["Freeform illustrations, custom icons, or swimlanes", "Exact pixel-position preservation"],
      failureModes: ["Unconnected floating text labels are skipped", "Multi-page files convert the first supported page only"],
      workflow: "Bidirectional Mermaid and draw.io workflow",
      workflowBody: "Decompress and convert .drawio shapes to Mermaid, review the rendered preview, and commit .mmd to Git."
    },
    zh: {
      intent: "在浏览器本地将标准 .drawio XML 流程图转换为干净、可 Git Diff 评审的 Mermaid 源码。",
      bestFor: ["历史 .drawio 迁移至 GitHub Markdown", "将可视化方框转为可供 AI 修改的 Mermaid 代码", "打通 Mermaid ↔ draw.io 双向工作流"],
      notFor: ["自由插画、自定义图标库或复杂泳道图", "要求逐像素还原原始坐标排版"],
      failureModes: ["未连接端点的游离连线会被提示跳过", "多页文件默认转换首个包含有效图形的页面"],
      workflow: "Mermaid 与 draw.io 双向文档工作流",
      workflowBody: "本地解析 .drawio 生成 Mermaid，预览验证后下载 .mmd 纳入代码仓库维护。"
    }
  },
  "drawio-xml-decoder": {
    workflowSlug: "open-drawio-file-online",
    en: {
      intent: "Decompress base64 raw-deflate .drawio pages into pretty-printed plain XML locally for Git diffs and auditing.",
      bestFor: ["Making compressed .drawio files readable in Git PRs", "Auditing mxCell IDs and external links", "Preparing plain XML for scripts"],
      notFor: ["Visual diagram editing", "Files containing unsafe DOCTYPE/ENTITY declarations"],
      failureModes: ["Truncated base64 payloads fail raw-deflate inflation", "Invalid XML tags outside <mxfile>"],
      workflow: "Draw.io XML inspection workflow",
      workflowBody: "Decode compressed XML locally, inspect structure, and download clean indented XML."
    },
    zh: {
      intent: "在浏览器本地将压缩的 .drawio 页面解压并缩进格式化为可读明文 XML，方便 Git Diff 与安全审计。",
      bestFor: ["把压缩 .drawio 转为可代码评审的明文 XML", "排查 mxCell 节点与外部图片链接", "为自动化脚本准备明文 XML"],
      notFor: ["可视化拖拽画图", "包含 DOCTYPE/ENTITY 的非安全 XML"],
      failureModes: ["截断的 base64 压缩串会导致解压报错", "缺少合法 <mxfile> 或 <mxGraphModel> 根节点"],
      workflow: "Draw.io XML 本地检查工作流",
      workflowBody: "本地解压压缩页面，查看明文结构并一键下载格式化后的 XML。"
    }
  },
  "plantuml-to-svg": {
    workflowSlug: "technical-publishing-preview-workflow",
    en: {
      intent: "Render PlantUML (.puml) diagrams into sanitized, scalable SVG vectors without local Java or Graphviz.",
      bestFor: ["UML sequence, class, and component docs", "Web wikis and Figma imports", "Validating .puml syntax online"],
      notFor: ["Secrets or private credentials (uses public PlantUML service)", "Offline air-gapped environments"],
      failureModes: ["Missing @startuml / @enduml delimiters", "Remote !include URLs not reachable by the public server"],
      workflow: "PlantUML documentation export workflow",
      workflowBody: "Preview .puml online, export sanitized SVG or 2x PNG, and keep raw .puml in version control."
    },
    zh: {
      intent: "免装 Java 与 Graphviz，在线将 PlantUML (.puml) 渲染并导出为经过安全清理的矢量 SVG。",
      bestFor: ["UML 时序图、类图与组件图文档", "文档站嵌入与 Figma 导入", "在线校验 .puml 语法"],
      notFor: ["包含真实密钥或机密信息的图（依赖公共 PlantUML 服务）", "纯内网断网环境"],
      failureModes: ["缺少 @startuml / @enduml 起止标记", "依赖不可达远程 !include 文件"],
      workflow: "PlantUML 文档导出工作流",
      workflowBody: "在线预览并核对 .puml，导出安全清理后的 SVG 或 2x PNG，并保留源码在 Git 中。"
    }
  },
  "plantuml-to-png": {
    workflowSlug: "technical-publishing-preview-workflow",
    en: {
      intent: "Convert PlantUML (.puml) diagrams directly into 2x/3x high-resolution PNG images with optional transparent background.",
      bestFor: ["Slide decks and stakeholder reviews", "Slack, Jira, and Confluence attachments", "Dark-mode slides using transparent PNG"],
      notFor: ["Private secrets (uses public PlantUML render service)", "Vector editing (use PlantUML to SVG)"],
      failureModes: ["Missing @startuml / @enduml boundaries", "Syntax errors block PNG download until fixed"],
      workflow: "High-res UML image publishing",
      workflowBody: "Paste .puml, select 2x/3x scale and transparent option, and download crisp PNG instantly."
    },
    zh: {
      intent: "在线将 PlantUML (.puml) 一键导出为 2x/3x 高清 PNG 图片，支持透明背景，免装 Java。",
      bestFor: ["汇报 PPT 与架构评审", "飞书、钉钉、Jira、Confluence 配图", "深色胶片透明底配图"],
      notFor: ["包含敏感密钥的内容（使用公共 PlantUML 服务）", "矢量二次编辑（改用 PlantUML 转 SVG）"],
      failureModes: ["漏写 @startuml / @enduml 边界", "存在语法错误时会禁用图片导出直至修复"],
      workflow: "高清 UML 配图发布工作流",
      workflowBody: "粘贴 .puml，选择 2x/3x 倍率与透明底开关，一键导出高清无水印 PNG。"
    }
  },
  "plantuml-to-mermaid": {
    workflowSlug: "ai-generated-mermaid-workflow",
    en: {
      intent: "Migrate legacy PlantUML sequence, class, and component diagrams into GitHub-native Mermaid syntax locally.",
      bestFor: ["Moving .puml docs to GitHub, GitLab, or Notion", "Dropping Java/Graphviz CI build steps", "Making UML editable in Mermaid"],
      notFor: ["Heavily styled skinparam diagrams needing identical visual themes", "Unsupported PlantUML mindmap/salt wireframes"],
      failureModes: ["Styling directives (skinparam, !theme) are skipped with notices", "Complex macros/includes should be expanded first"],
      workflow: "PlantUML to Mermaid migration workflow",
      workflowBody: "Convert .puml locally, verify the live Mermaid preview, download .mmd, and embed natively in Markdown."
    },
    zh: {
      intent: "在浏览器本地将历史 PlantUML 时序图、类图与组件图迁移为 GitHub 原生支持的 Mermaid 源码。",
      bestFor: ["将 .puml 文档迁移到 GitHub/GitLab/Notion", "去掉 CI 中的 Java/Graphviz 依赖", "让历史 UML 支持 AI 改图"],
      notFor: ["要求严格保留 skinparam 自定义配色的图", "非标准 PlantUML 线框图（salt）"],
      failureModes: ["skinparam / !theme 等样式指令会被自动跳过并在提示栏列出", "复杂宏或 !include 需先展开"],
      workflow: "PlantUML 迁移 Mermaid 工作流",
      workflowBody: "本地转换 .puml 并实时验证 Mermaid 渲染效果，下载 .mmd 直接嵌入 Markdown。"
    }
  },
  "sql-to-mermaid-er": {
    workflowSlug: "schema-visualization-workflow",
    en: {
      intent: "Generate paste-ready Mermaid erDiagram code directly from SQL CREATE TABLE statements and foreign keys.",
      bestFor: ["Documenting PostgreSQL/MySQL/SQLite migrations in READMEs", "Checking PK/FK links visually before deploy", "Exporting .mmd + 2x PNG ERDs"],
      notFor: ["ALTER TABLE-only scripts without CREATE TABLE", "Stored procedures or triggers"],
      failureModes: ["Missing semicolons after CREATE TABLE blocks", "Foreign keys defined only in separate ALTER statements"],
      workflow: "Database schema documentation workflow",
      workflowBody: "Paste SQL DDL, verify table relations visually, and download .mmd Mermaid erDiagram code for docs."
    },
    zh: {
      intent: "从 SQL CREATE TABLE 建表语句与外键自动生成可直接粘贴的 Mermaid erDiagram 代码并实时预览。",
      bestFor: ["把 PostgreSQL/MySQL/SQLite 迁移脚本生成 README ER 图", "上线前直观核对主外键", "同步导出 .mmd 与 2x PNG"],
      notFor: ["仅含 ALTER TABLE 缺少 CREATE TABLE 的脚本", "存储过程或触发器解析"],
      failureModes: ["建表语句末尾缺少分号", "外键写在独立 ALTER TABLE 中未被内联识别"],
      workflow: "数据库 Schema 文档化工作流",
      workflowBody: "粘贴 SQL DDL，可视化核对表关系后下载 .mmd 代码直接放入 Git 文档。"
    }
  },
  "d2-preview": {
    workflowSlug: "devops-config-visualization-workflow",
    en: {
      intent: "Preview flat D2 architecture diagrams with readable node labels and directed -> arrows directly in the browser.",
      bestFor: ["Fast D2 topology checks without CLI install", "Clean service maps in docs and RFCs", "Exporting SVG or 2x PNG"],
      notFor: ["Nested D2 containers, custom themes, or sequence_diagram shapes (use official D2 CLI)", "Graphs over 100 nodes or 200 edges"],
      failureModes: ["Container braces { } or .style.* directives trigger explicit subset errors", "Bidirectional <-> arrows are outside the flat subset"],
      workflow: "Declarative architecture diagram workflow",
      workflowBody: "Draft flat service topologies in D2, preview live, and export SVG or 2x PNG for architecture reviews."
    },
    zh: {
      intent: "免装 D2 CLI，在浏览器在线预览基础平面 D2 架构图的节点、标签与 -> 有向调用关系。",
      bestFor: ["快速核对 D2 服务拓扑", "技术方案与 RFC 架构配图", "一键导出 SVG 与 2x PNG"],
      notFor: ["嵌套容器、自定义样式或 D2 时序图（需官方 D2 CLI）", "超过 100 节点或 200 连线的超大图"],
      failureModes: ["包含花括号容器或 .style.* 属性会明确提示不支持", "双向 <-> 箭头超出当前基础子集"],
      workflow: "声明式架构图评审工作流",
      workflowBody: "用简洁 D2 文本编写服务拓扑，实时预览确认后导出 SVG 或 2x PNG。"
    }
  },
  "mermaid-flowchart-editor": {
    workflowSlug: "ai-generated-mermaid-workflow",
    en: {
      intent: "Author and validate Mermaid flowchart TD/LR decision trees, approval workflows, and CI/CD pipelines live.",
      bestFor: ["Backend decision & retry logic", "Approval and escalation flows", "Exporting to PNG, SVG, or draw.io"],
      notFor: ["Pixel-perfect custom graphic design"],
      failureModes: ["Unescaped parentheses or quotes inside [labels]", "Mixing TD and LR syntax inconsistently"],
      workflow: "Flowchart authoring to export",
      workflowBody: "Draft flowchart syntax live, fix any syntax errors with AI Fixer, and export PNG/SVG or draw.io."
    },
    zh: {
      intent: "在线编写与验证 Mermaid flowchart TD/LR 决策树、审批流与 CI/CD 流水线并一键导出。",
      bestFor: ["后端鉴权与异常处理分支", "审批与故障升级流程", "导出 PNG、SVG 或 draw.io"],
      notFor: ["像素级自定义平面插画设计"],
      failureModes: ["节点标签内含未转义括号或引号", "忘记在首行声明 flowchart LR / TD"],
      workflow: "流程图编写与导出工作流",
      workflowBody: "实时编写流程图，遇报错可一键跳转 AI 修复，完成后导出 PNG/SVG 或转 draw.io。"
    }
  },
  "mermaid-sequence-diagram": {
    workflowSlug: "api-debugging-sequence-diagram",
    en: {
      intent: "Model API request lifelines, OAuth handshakes, async webhooks, and alt/else error branches in Mermaid.",
      bestFor: ["REST/RPC/Webhook call ordering", "Auth & payment sequence RFCs", "Incident timeline postmortems"],
      notFor: ["Static entity-relationship modeling (use Mermaid ER Diagram)"],
      failureModes: ["Unclosed alt/else/loop blocks missing end", "Wrong arrow syntax instead of ->> or -->>"],
      workflow: "API sequence documentation workflow",
      workflowBody: "Declare participants cleanly, map happy and failure branches, and export crisp SVG or 2x PNG."
    },
    zh: {
      intent: "使用 Mermaid sequenceDiagram 清晰呈现 API 调用链、OAuth 握手、异步 Webhook 与异常分支。",
      bestFor: ["微服务接口调用时序对齐", "支付与鉴权方案 RFC", "线上故障时间线复盘"],
      notFor: ["静态数据库表建模（改用 Mermaid ER 图）"],
      failureModes: ["alt/else/loop 代码块漏写 end", "箭头误写而非标准的 ->> / -->>"],
      workflow: "API 时序文档工作流",
      workflowBody: "顶部显式声明参与者顺序，补齐正常与异常分支，一键导出高清 SVG 或 2x PNG。"
    }
  },
  "mermaid-er-diagram": {
    workflowSlug: "schema-visualization-workflow",
    en: {
      intent: "Design relational database entities, PK/FK columns, and crow-foot cardinality using Mermaid erDiagram.",
      bestFor: ["Relational schema design reviews", "SaaS multi-tenant & RBAC data models", "Markdown-native ERDs"],
      notFor: ["Generating live SQL migrations directly"],
      failureModes: ["Invalid cardinality connectors", "Spaces inside entity or column names"],
      workflow: "Database ERD review workflow",
      workflowBody: "Model tables and foreign keys in erDiagram, verify cardinality visually, and export SVG or 2x PNG."
    },
    zh: {
      intent: "使用 Mermaid erDiagram 语法设计关系型数据库表结构、主外键约束与乌鸦脚基数关系。",
      bestFor: ["数据库表结构评审", "SaaS 多租户与 RBAC 权限建模", "Git 原生 Markdown ER 图"],
      notFor: ["直接替代数据库迁移脚本执行"],
      failureModes: ["基数符号拼写错误", "实体名或字段名中包含非法空格"],
      workflow: "数据库 ER 图评审工作流",
      workflowBody: "用 erDiagram 梳理表与外键，实时预览确认关系后导出 SVG 或 2x PNG。"
    }
  },
  "mermaid-gantt-chart": {
    workflowSlug: "technical-publishing-preview-workflow",
    en: {
      intent: "Plan software releases, sprints, and migration cutovers in plain-text Mermaid gantt syntax.",
      bestFor: ["Engineering RFC timelines", "Critical-path & milestone tracking", "Exporting PDF/PNG schedules"],
      notFor: ["Interactive resource-leveling spreadsheets"],
      failureModes: ["Mismatched dateFormat vs task date strings", "Referencing an undefined task ID in after <id>"],
      workflow: "Release schedule publishing",
      workflowBody: "Define sections, dependencies, and milestones, preview live, and export PDF or 2x PNG."
    },
    zh: {
      intent: "使用纯文本 Mermaid gantt 语法规划软件版本发布、双周迭代与数据库迁移排期。",
      bestFor: ["技术 RFC 排期时间线", "关键路径与里程碑跟踪", "导出 PDF/PNG 汇报排期"],
      notFor: ["复杂工时与资源负载电子表格"],
      failureModes: ["任务日期格式与 dateFormat 不一致", "after <id> 引用了未定义的任务 ID"],
      workflow: "发布排期文档化工作流",
      workflowBody: "按阶段划分 section、串联任务依赖与里程碑，实时预览后导出 PDF 或 2x PNG。"
    }
  },
  "mermaid-class-diagram": {
    workflowSlug: "schema-visualization-workflow",
    en: {
      intent: "Author UML class models, interfaces, inheritance, and composition relationships in Mermaid classDiagram.",
      bestFor: ["DDD aggregates & domain models", "Interface & design pattern RFCs", "Codebase onboarding docs"],
      notFor: ["Relational SQL tables (use Mermaid ER Diagram)"],
      failureModes: ["Confusing inheritance (<|--) with realization (<|..)", "Unclosed class braces"],
      workflow: "Domain model documentation",
      workflowBody: "Draft classes and UML relations, preview live, and export SVG or 2x PNG."
    },
    zh: {
      intent: "使用 Mermaid classDiagram 编写 UML 类图，清晰表达接口、继承、组合与领域聚合关系。",
      bestFor: ["DDD 聚合根与领域模型设计", "接口抽象与设计模式 RFC", "新人代码库架构导览"],
      notFor: ["关系型数据库表建模（改用 Mermaid ER 图）"],
      failureModes: ["混淆继承（<|--）与接口实现（<|..）箭头", "类定义花括号未闭合"],
      workflow: "领域模型文档化工作流",
      workflowBody: "编写类与 UML 关系，实时预览核对后导出矢量 SVG 或 2x PNG。"
    }
  },
  "mermaid-state-diagram": {
    workflowSlug: "ai-generated-mermaid-workflow",
    en: {
      intent: "Model finite state machines, order lifecycles, and connection states using Mermaid stateDiagram-v2.",
      bestFor: ["Order & payment status audits", "UI async state machines", "Protocol & worker lifecycle specs"],
      notFor: ["Multi-actor message sequences (use Mermaid Sequence Diagram)"],
      failureModes: ["Missing [*] start or terminal markers", "Illegal state names with spaces instead of aliases"],
      workflow: "State machine review workflow",
      workflowBody: "Map every valid transition and trigger event, check dead-end states visually, and export SVG/PNG."
    },
    zh: {
      intent: "使用 Mermaid stateDiagram-v2 梳理有限状态机、订单生命周期与连接协议状态流转。",
      bestFor: ["支付与订单状态机评审", "前端复杂交互状态设计", "协议与异步任务状态规范"],
      notFor: ["多角色消息调用时序（改用 Mermaid 时序图）"],
      failureModes: ["漏标 [*] 起止状态", "状态名含空格未定义别名"],
      workflow: "状态机评审工作流",
      workflowBody: "完整列出状态流转边与触发事件，提前排查死状态并导出 SVG/PNG。"
    }
  },
  "mermaid-mindmap-editor": {
    workflowSlug: "technical-publishing-preview-workflow",
    en: {
      intent: "Turn indented outlines into clean Mermaid mindmaps for roadmaps, architecture trees, and study notes.",
      bestFor: ["Product roadmaps in Markdown", "System decomposition brainstorming", "RFC review checklists"],
      notFor: ["Directed process flows with arrows (use Mermaid Flowchart)"],
      failureModes: ["Inconsistent indentation or mixing tabs and spaces", "Defining more than one root node"],
      workflow: "Mindmap authoring and export",
      workflowBody: "Keep uniform 2-space indentation under one root, preview live, and export transparent 2x PNG or SVG."
    },
    zh: {
      intent: "将缩进大纲秒变清晰 Mermaid 思维导图，适合产品路线图、系统模块拆解与知识整理。",
      bestFor: ["Markdown 维护产品规划脑图", "系统架构头脑风暴", "RFC 评审检查树"],
      notFor: ["带条件分支的有向流程（改用 Mermaid 流程图）"],
      failureModes: ["缩进不一致或混用 Tab 与空格", "定义了多个根节点"],
      workflow: "思维导图编写与导出流程",
      workflowBody: "在唯一根节点下保持 2 空格一致缩进，实时预览并导出透明底 2x PNG 或 SVG。"
    }
  },
  "mermaid-gitgraph-editor": {
    workflowSlug: "devops-config-visualization-workflow",
    en: {
      intent: "Visualize Git branches, commits, merges, hotfixes, and release tags using Mermaid gitGraph syntax.",
      bestFor: ["CONTRIBUTING.md branching guides", "GitFlow vs Trunk-Based comparisons", "Release & hotfix onboarding"],
      notFor: ["CI/CD pipeline stages (use Mermaid Flowchart or GitHub Actions diagram)"],
      failureModes: ["Merging a branch that was never created", "Checking out before creating the branch"],
      workflow: "Git workflow documentation",
      workflowBody: "Model your exact branch/merge/tag sequence, preview live, and embed in repository docs."
    },
    zh: {
      intent: "使用 Mermaid gitGraph 可视化团队 Git 分支策略、提交、合并、热修复与发布版本号 Tag。",
      bestFor: ["CONTRIBUTING.md 分支协作规范", "GitFlow 与主干开发模式对比", "发版与 Hotfix 培训文档"],
      notFor: ["CI/CD 构建部署流水线（改用流程图或 GitHub Actions 图）"],
      failureModes: ["merge 了尚未创建的分支", "在 branch 创建前执行了 checkout"],
      workflow: "Git 协作规范文档化流程",
      workflowBody: "还原团队真实切分支、合并与打 Tag 顺序，实时预览并嵌入仓库文档。"
    }
  }
};

export function getSeoToolIntent(slug: string, locale: string) {
  const intent = toolIntent[slug as ToolSlug];
  if (!intent) return undefined;
  const localizedKey = locale.startsWith("zh") ? "zh" : locale;
  const copy = localizedKey === "es" || localizedKey === "de" || localizedKey === "fr" ? intent[localizedKey] ?? intent.en : localizedKey === "zh" ? intent.zh : intent.en;
  return {...copy, workflowSlug: intent.workflowSlug};
}
