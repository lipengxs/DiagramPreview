import type {BlogSlug} from "./blog";
import type {Locale} from "./locales";
import type {ToolSlug} from "./tools";
import type {WorkflowSlug} from "./workflows";

export const seoFocusLocales: Locale[] = ["en", "zh-CN", "es", "de", "fr"];

export const growthContentIndexableLocales: Locale[] = ["en"];

export const templateIndexableLocales: Locale[] = ["en", "zh-CN"];

export const blogIndexableLocales: Locale[] = ["en", "zh-CN"];

export const seoCoreToolSlugs: ToolSlug[] = [
  "mermaid-preview",
  "mermaid-to-png",
  "mermaid-to-svg",
  "mermaid-to-pdf",
  "drawio-to-png",
  "drawio-to-mermaid",
  "drawio-xml-decoder",
  "mermaid-flowchart-editor",
  "mermaid-sequence-diagram",
  "mermaid-class-diagram",
  "mermaid-state-diagram",
  "mermaid-mindmap-editor",
  "mermaid-gitgraph-editor",
  "mermaid-er-diagram",
  "mermaid-gantt-chart",
  "plantuml-preview",
  "plantuml-to-svg",
  "plantuml-to-png",
  "plantuml-to-mermaid",
  "sql-to-mermaid-er",
  "text-to-mermaid",
  "mermaid-ai-fixer",
  "ai-diagram-generator",
  "ai-drawio-generator",
  "drawio-preview",
  "mermaid-to-drawio",
  "drawio-to-svg",
  "plantuml-to-drawio",
  "d2-preview",
  "openapi-to-sequence",
  "api-error-flow-diagram",
  "har-file-sequence-diagram",
  "postman-collection-sequence-diagram",
  "sql-to-er-diagram",
  "dbml-to-er-diagram",
  "json-schema-visualizer",
  "protobuf-schema-visualizer",
  "graphql-schema-visualizer",
  "docker-compose-diagram",
  "kubernetes-manifest-visualizer"
];

export type SeoSubmissionTargets = Partial<Record<Locale, ToolSlug[]>>;

export const seoSubmissionLocales: Locale[] = ["en", "zh-CN", "es", "fr", "de", "ru"];

export const seoSubmissionHomeLocales: Locale[] = ["en", "zh-CN"];

export const seoSubmissionHubLocales: Locale[] = ["en"];

export const seoSubmissionBlogLocales: Locale[] = ["en"];

export const seoSubmissionHubSlugs = ["tools", "converters", "preview-tools", "developer-diagrams", "data-visualizers"] as const;

export const seoSubmissionToolSlugsByLocale: SeoSubmissionTargets = {
  en: [
    "text-to-mermaid",
    "mermaid-preview",
    "mermaid-to-drawio",
    "mermaid-to-png",
    "mermaid-to-svg",
    "mermaid-to-pdf",
    "drawio-to-png",
    "drawio-to-mermaid",
    "drawio-xml-decoder",
    "mermaid-flowchart-editor",
    "mermaid-sequence-diagram",
    "mermaid-class-diagram",
    "mermaid-state-diagram",
    "mermaid-mindmap-editor",
    "mermaid-gitgraph-editor",
    "mermaid-er-diagram",
    "mermaid-gantt-chart",
    "plantuml-preview",
    "plantuml-to-drawio",
    "plantuml-to-svg",
    "plantuml-to-png",
    "plantuml-to-mermaid",
    "sql-to-mermaid-er",
    "drawio-preview",
    "openapi-to-sequence",
    "api-error-flow-diagram",
    "json-schema-visualizer",
    "json-schema-form-preview"
  ],
  "zh-CN": [
    "text-to-mermaid",
    "mermaid-preview",
    "mermaid-to-drawio",
    "mermaid-to-png",
    "mermaid-to-svg",
    "mermaid-to-pdf",
    "drawio-to-png",
    "drawio-to-mermaid",
    "drawio-xml-decoder",
    "mermaid-flowchart-editor",
    "mermaid-sequence-diagram",
    "mermaid-class-diagram",
    "mermaid-state-diagram",
    "mermaid-mindmap-editor",
    "mermaid-gitgraph-editor",
    "mermaid-er-diagram",
    "mermaid-gantt-chart",
    "drawio-preview",
    "plantuml-preview",
    "plantuml-to-svg",
    "plantuml-to-png",
    "plantuml-to-mermaid",
    "sql-to-mermaid-er",
    "d2-preview",
    "openapi-to-sequence",
    "json-schema-visualizer"
  ],
  es: ["protobuf-schema-visualizer", "drawio-preview"],
  fr: ["openapi-to-sequence"],
  de: ["drawio-preview"],
  ru: ["mermaid-preview", "plantuml-preview", "drawio-preview", "mermaid-to-drawio", "mermaid-to-png"]
};

export const seoSubmissionWorkflowSlugs: WorkflowSlug[] = [
  "ai-generated-mermaid-workflow",
  "mermaid-to-drawio-documentation-workflow",
  "api-debugging-sequence-diagram",
  "schema-visualization-workflow",
  "open-drawio-file-online"
];

export const seoPriorityHomeToolSlugs: ToolSlug[] = [
  "text-to-mermaid",
  "mermaid-preview",
  "mermaid-to-drawio",
  "plantuml-preview",
  "drawio-preview",
  "openapi-to-sequence",
  "api-error-flow-diagram",
  "json-schema-visualizer"
];

export const seoCoreBlogSlugs: BlogSlug[] = [
  "chatgpt-mermaid-preview-workflow",
  "api-debugging-preview-har-postman-openapi",
  "schema-preview-workflow-json-schema-zod-typescript"
];

export const seoSubmissionBlogSlugs: BlogSlug[] = [...seoCoreBlogSlugs, "plantuml-to-drawio-editable-diagram"];

export const defaultToolUpdatedAt = "2026-07-04";
