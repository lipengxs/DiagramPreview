import {locales, type Locale} from "./locales";
import {blogIndexableLocales} from "./seo-focus";

export type BlogSlug =
  | "d2-diagram-online-guide"
  | "figma-specs-guide"
  | "figma-code-layers-guide"
  | "design-spec-markdown-template"
  | "mermaid-preview-guide"
  | "plantuml-online-preview-workflow"
  | "markdown-mermaid-documentation"
  | "graphviz-dot-dependency-graphs"
  | "json-yaml-diagram-visualization"
  | "drawio-file-preview-guide"
  | "chatgpt-mermaid-preview-workflow"
  | "mermaid-vs-plantuml-technical-docs"
  | "plantuml-to-drawio-editable-diagram"
  | "ai-drawio-diagram-generator-guide"
  | "kubernetes-manifest-visualization-guide"
  | "docker-compose-architecture-diagram-guide"
  | "ai-grafana-dashboard-json-guide"
  | "prometheus-alert-rules-api-latency-error-rate"
  | "openapi-to-sequence-diagram-guide"
  | "sql-to-er-diagram-online-guide"
  | "json-schema-visualizer-api-payloads"
  | "cron-expression-visualizer-guide"
  | "postman-collection-to-sequence-diagram"
  | "har-file-to-sequence-diagram-api-debugging"
  | "typescript-interface-to-diagram-api-docs"
  | "zod-schema-visualizer-validation-docs"
  | "json-schema-vs-zod-vs-typescript"
  | "cloudformation-template-visualizer-guide"
  | "terraform-vs-cloudformation-architecture-diagrams"
  | "c4-model-diagrams-software-architecture"
  | "api-error-flow-documentation-guide"
  | "browser-network-requests-sequence-diagram"
  | "frontend-api-debugging-har-sequence"
  | "architecture-documentation-checklist-ai-diagrams"
  | "har-file-viewer-api-waterfall-debugging"
  | "svg-code-preview-editor-clean-export"
  | "open-graph-preview-debugger-social-cards"
  | "json-schema-form-preview-guide"
  | "jsonpath-tester-api-response-debugging"
  | "nginx-location-tester-routing-debug"
  | "ai-generated-code-preview-debugging-workflow"
  | "api-debugging-preview-har-postman-openapi"
  | "schema-preview-workflow-json-schema-zod-typescript"
  | "social-card-svg-preview-publishing-workflow"
  | "jq-vs-jsonpath-api-debugging-workflow"
  | "xpath-xml-api-debugging-guide"
  | "config-preview-env-yaml-toml-before-deploy"
  | "technical-seo-preview-robots-sitemap-open-graph"
  | "script-preview-debugging-html-css-json-base64";

export type BlogPostTier = "core" | "supporting" | "merge";

export type BlogTopic =
  | "diagram-authoring"
  | "ai-diagramming"
  | "api-debugging"
  | "schema-contracts"
  | "infrastructure-config"
  | "technical-seo"
  | "publishing-preview";

export type BlogPostConfig = {
  slug: BlogSlug;
  pageLocales?: readonly Locale[];
  image: string;
  date: string;
  updatedAt?: string;
  tools: string[];
  tier?: BlogPostTier;
  canonicalSlug?: BlogSlug;
  relatedPosts?: BlogSlug[];
};

export type BlogSection = {
  heading: string;
  paragraphs: string[];
  code?: {language: string; content: string; caption?: string};
  image?: {src: string; alt: string; caption?: string};
  links?: Array<{label: string; href: string; kind: "internal" | "external"}>;
  templateSlug?: string;
};

export const blogPosts: BlogPostConfig[] = [
  {
    slug: "d2-diagram-online-guide",
    image: "/blog/mermaid-vs-plantuml-technical-docs.png",
    date: "2026-12-18",
    updatedAt: "2026-12-18",
    tools: ["d2-preview", "mermaid-preview", "mermaid-to-drawio", "plantuml-preview"],
    tier: "supporting",
    relatedPosts: ["mermaid-vs-plantuml-technical-docs", "mermaid-preview-guide", "plantuml-online-preview-workflow"]
  },
  {
    slug: "figma-specs-guide",
    pageLocales: locales,
    image: "/blog/figma-specs-guide.png",
    date: "2026-10-24",
    updatedAt: "2026-11-01",
    tools: ["design-spec-generator", "markdown-preview"],
    tier: "supporting",
    relatedPosts: ["design-spec-markdown-template", "figma-code-layers-guide"]
  },
  {
    slug: "figma-code-layers-guide",
    pageLocales: locales,
    image: "/blog/figma-code-layers-guide.png",
    date: "2026-10-24",
    updatedAt: "2026-11-01",
    tools: ["design-spec-generator", "markdown-preview"],
    tier: "supporting",
    relatedPosts: ["figma-specs-guide", "design-spec-markdown-template"]
  },
  {
    slug: "design-spec-markdown-template",
    pageLocales: locales,
    image: "/blog/design-spec-markdown-template.png",
    date: "2026-10-24",
    updatedAt: "2026-11-01",
    tools: ["design-spec-generator", "markdown-preview", "mermaid-preview"],
    tier: "supporting",
    relatedPosts: ["figma-specs-guide", "figma-code-layers-guide", "markdown-mermaid-documentation"]
  },
  {
    slug: "mermaid-preview-guide",
    image: "/blog/mermaid-preview-guide.png",
    date: "2026-06-06",
    tools: ["mermaid-preview", "mermaid-to-png", "mermaid-to-svg", "mermaid-flowchart-editor", "mermaid-sequence-diagram"]
  },
  {
    slug: "plantuml-online-preview-workflow",
    image: "/blog/plantuml-online-preview-workflow.png",
    date: "2026-06-06",
    tools: ["plantuml-preview", "plantuml-to-svg", "plantuml-to-drawio"]
  },
  {
    slug: "markdown-mermaid-documentation",
    image: "/blog/markdown-mermaid-documentation.png",
    date: "2026-06-06",
    tools: ["markdown-preview", "mermaid-preview", "mermaid-to-svg", "mermaid-to-pdf"]
  },
  {
    slug: "graphviz-dot-dependency-graphs",
    image: "/blog/graphviz-dot-dependency-graphs.png",
    date: "2026-06-06",
    tools: ["graphviz-preview"]
  },
  {
    slug: "json-yaml-diagram-visualization",
    image: "/blog/json-yaml-diagram-visualization.png",
    date: "2026-06-06",
    tools: ["json-to-diagram", "yaml-to-diagram"]
  },
  {
    slug: "drawio-file-preview-guide",
    image: "/blog/drawio-file-preview-guide.png",
    date: "2026-06-06",
    tools: ["drawio-preview", "drawio-to-png", "drawio-to-svg"]
  },
  {
    slug: "chatgpt-mermaid-preview-workflow",
    image: "/blog/chatgpt-mermaid-preview-workflow.png",
    date: "2026-06-12",
    tools: ["mermaid-preview", "mermaid-ai-fixer", "text-to-mermaid", "mermaid-to-png", "mermaid-to-drawio"]
  },
  {
    slug: "mermaid-vs-plantuml-technical-docs",
    image: "/blog/mermaid-vs-plantuml-technical-docs.png",
    date: "2026-06-12",
    tools: ["mermaid-preview", "plantuml-preview", "plantuml-to-mermaid", "plantuml-to-svg", "mermaid-class-diagram"]
  },
  {
    slug: "plantuml-to-drawio-editable-diagram",
    image: "/blog/plantuml-to-drawio-editable-diagram.png",
    date: "2026-06-12",
    updatedAt: "2026-10-25",
    tools: ["plantuml-to-drawio", "plantuml-to-svg", "drawio-preview", "drawio-to-png"]
  },
  {
    slug: "ai-drawio-diagram-generator-guide",
    image: "/blog/ai-drawio-diagram-generator-guide.png",
    date: "2026-06-12",
    tools: ["ai-drawio-generator", "drawio-preview", "drawio-to-svg"]
  },
  {
    slug: "kubernetes-manifest-visualization-guide",
    image: "/blog/kubernetes-manifest-visualization-guide.png",
    date: "2026-06-12",
    tools: ["kubernetes-manifest-visualizer", "kubernetes-service-topology-diagram"]
  },
  {
    slug: "docker-compose-architecture-diagram-guide",
    image: "/blog/docker-compose-architecture-diagram-guide.png",
    date: "2026-06-12",
    tools: ["docker-compose-diagram", "nginx-config-visualizer"]
  },
  {
    slug: "ai-grafana-dashboard-json-guide",
    image: "/blog/ai-grafana-dashboard-json-guide.png",
    date: "2026-06-12",
    tools: ["grafana-dashboard-generator", "observability-pack-generator"]
  },
  {
    slug: "prometheus-alert-rules-api-latency-error-rate",
    image: "/blog/prometheus-alert-rules-api-latency-error-rate.png",
    date: "2026-06-12",
    tools: ["prometheus-alert-rule-generator", "observability-pack-generator"]
  },
  {
    slug: "openapi-to-sequence-diagram-guide",
    image: "/blog/openapi-to-sequence-diagram-guide.png",
    date: "2026-06-12",
    tools: ["openapi-to-sequence", "api-error-flow-diagram"],
    tier: "merge",
    canonicalSlug: "api-debugging-preview-har-postman-openapi"
  },
  {
    slug: "sql-to-er-diagram-online-guide",
    image: "/blog/sql-to-er-diagram-online-guide.png",
    date: "2026-06-12",
    tools: ["sql-to-er-diagram", "mermaid-er-diagram", "dbml-to-er-diagram", "prisma-schema-diagram"]
  },
  {
    slug: "json-schema-visualizer-api-payloads",
    image: "/blog/json-schema-visualizer-api-payloads.png",
    date: "2026-06-12",
    tools: ["json-schema-visualizer", "json-to-diagram", "yaml-to-diagram"],
    tier: "merge",
    canonicalSlug: "schema-preview-workflow-json-schema-zod-typescript"
  },
  {
    slug: "cron-expression-visualizer-guide",
    image: "/blog/cron-expression-visualizer-guide.png",
    date: "2026-06-12",
    tools: ["cron-expression-visualizer", "github-actions-workflow-diagram"]
  },
  {
    slug: "postman-collection-to-sequence-diagram",
    image: "/blog/postman-collection-to-sequence-diagram.png",
    date: "2026-06-14",
    tools: ["postman-collection-sequence-diagram", "openapi-to-sequence"],
    tier: "merge",
    canonicalSlug: "api-debugging-preview-har-postman-openapi"
  },
  {
    slug: "har-file-to-sequence-diagram-api-debugging",
    image: "/blog/har-file-to-sequence-diagram-api-debugging.png",
    date: "2026-06-14",
    tools: ["har-file-sequence-diagram", "log-to-sequence-diagram"],
    tier: "merge",
    canonicalSlug: "api-debugging-preview-har-postman-openapi"
  },
  {
    slug: "typescript-interface-to-diagram-api-docs",
    image: "/blog/typescript-interface-to-diagram-api-docs.png",
    date: "2026-06-14",
    tools: ["typescript-interface-visualizer", "json-schema-visualizer"],
    tier: "merge",
    canonicalSlug: "schema-preview-workflow-json-schema-zod-typescript"
  },
  {
    slug: "zod-schema-visualizer-validation-docs",
    image: "/blog/zod-schema-visualizer-validation-docs.png",
    date: "2026-06-14",
    tools: ["zod-schema-visualizer", "typescript-interface-visualizer"],
    tier: "merge",
    canonicalSlug: "schema-preview-workflow-json-schema-zod-typescript"
  },
  {
    slug: "json-schema-vs-zod-vs-typescript",
    image: "/blog/json-schema-vs-zod-vs-typescript.png",
    date: "2026-06-14",
    tools: ["json-schema-visualizer", "zod-schema-visualizer", "typescript-interface-visualizer"],
    tier: "merge",
    canonicalSlug: "schema-preview-workflow-json-schema-zod-typescript"
  },
  {
    slug: "cloudformation-template-visualizer-guide",
    image: "/blog/cloudformation-template-visualizer-guide.png",
    date: "2026-06-14",
    tools: ["cloudformation-template-diagram", "terraform-architecture-diagram"]
  },
  {
    slug: "terraform-vs-cloudformation-architecture-diagrams",
    image: "/blog/terraform-vs-cloudformation-architecture-diagrams.png",
    date: "2026-06-14",
    tools: ["terraform-architecture-diagram", "cloudformation-template-diagram"]
  },
  {
    slug: "c4-model-diagrams-software-architecture",
    image: "/blog/c4-model-diagrams-software-architecture.png",
    date: "2026-06-14",
    tools: ["c4-model-diagram-generator", "architecture-diagram-generator"]
  },
  {
    slug: "api-error-flow-documentation-guide",
    image: "/blog/api-error-flow-documentation-guide.png",
    date: "2026-06-14",
    tools: ["api-error-flow-diagram", "openapi-to-sequence"],
    tier: "merge",
    canonicalSlug: "api-debugging-preview-har-postman-openapi"
  },
  {
    slug: "browser-network-requests-sequence-diagram",
    image: "/blog/browser-network-requests-sequence-diagram.png",
    date: "2026-06-14",
    tools: ["har-file-sequence-diagram", "openapi-to-sequence"],
    tier: "merge",
    canonicalSlug: "api-debugging-preview-har-postman-openapi"
  },
  {
    slug: "frontend-api-debugging-har-sequence",
    image: "/blog/frontend-api-debugging-har-sequence.png",
    date: "2026-06-14",
    tools: ["har-file-sequence-diagram", "postman-collection-sequence-diagram"],
    tier: "merge",
    canonicalSlug: "api-debugging-preview-har-postman-openapi"
  },
  {
    slug: "architecture-documentation-checklist-ai-diagrams",
    image: "/blog/architecture-documentation-checklist-ai-diagrams.png",
    date: "2026-06-14",
    tools: ["c4-model-diagram-generator", "ai-diagram-generator", "mermaid-to-pdf", "mermaid-state-diagram", "mermaid-gantt-chart"]
  },
  {
    slug: "har-file-viewer-api-waterfall-debugging",
    image: "/blog/har-file-viewer-api-waterfall-debugging.png",
    date: "2026-06-16",
    tools: ["har-file-viewer", "har-file-sequence-diagram", "postman-collection-sequence-diagram"],
    tier: "merge",
    canonicalSlug: "api-debugging-preview-har-postman-openapi"
  },
  {
    slug: "svg-code-preview-editor-clean-export",
    image: "/blog/svg-code-preview-editor-clean-export.png",
    date: "2026-06-16",
    tools: ["svg-code-preview-editor", "drawio-to-svg", "markdown-preview"]
  },
  {
    slug: "open-graph-preview-debugger-social-cards",
    image: "/blog/open-graph-preview-debugger-social-cards.png",
    date: "2026-06-16",
    tools: ["open-graph-preview-debugger", "svg-code-preview-editor"],
    tier: "merge",
    canonicalSlug: "social-card-svg-preview-publishing-workflow"
  },
  {
    slug: "json-schema-form-preview-guide",
    image: "/blog/json-schema-form-preview-guide.png",
    date: "2026-06-16",
    tools: ["json-schema-form-preview", "json-schema-visualizer", "zod-schema-visualizer"],
    tier: "merge",
    canonicalSlug: "schema-preview-workflow-json-schema-zod-typescript"
  },
  {
    slug: "jsonpath-tester-api-response-debugging",
    image: "/blog/jsonpath-tester-api-response-debugging.png",
    date: "2026-06-16",
    tools: ["jsonpath-tester", "json-to-diagram", "openapi-to-sequence"],
    tier: "merge",
    canonicalSlug: "api-debugging-preview-har-postman-openapi"
  },
  {
    slug: "nginx-location-tester-routing-debug",
    image: "/blog/nginx-location-tester-routing-debug.png",
    date: "2026-06-16",
    tools: ["nginx-location-tester", "nginx-config-visualizer", "docker-compose-diagram"],
    tier: "merge",
    canonicalSlug: "config-preview-env-yaml-toml-before-deploy"
  },
  {
    slug: "ai-generated-code-preview-debugging-workflow",
    image: "/blog/ai-generated-code-preview-debugging-workflow.png",
    date: "2026-06-16",
    tools: ["svg-code-preview-editor", "jsonpath-tester", "nginx-location-tester"]
  },
  {
    slug: "api-debugging-preview-har-postman-openapi",
    image: "/blog/api-debugging-preview-har-postman-openapi.png",
    date: "2026-06-16",
    tools: ["openapi-to-sequence", "postman-collection-sequence-diagram", "har-file-viewer", "har-file-sequence-diagram", "jq-filter-tester", "jsonpath-tester", "http-header-parser"],
    tier: "core"
  },
  {
    slug: "schema-preview-workflow-json-schema-zod-typescript",
    image: "/blog/schema-preview-workflow-json-schema-zod-typescript.png",
    date: "2026-06-16",
    tools: ["typescript-interface-visualizer", "zod-schema-visualizer", "json-schema-visualizer", "json-schema-form-preview", "graphql-schema-visualizer", "protobuf-schema-visualizer"],
    tier: "core"
  },
  {
    slug: "social-card-svg-preview-publishing-workflow",
    image: "/blog/social-card-svg-preview-publishing-workflow.png",
    date: "2026-06-16",
    tools: ["markdown-preview", "svg-code-preview-editor", "open-graph-preview-debugger", "sitemap-xml-viewer", "robots-txt-tester"],
    tier: "core"
  },
  {
    slug: "jq-vs-jsonpath-api-debugging-workflow",
    image: "/blog/jq-vs-jsonpath-api-debugging-workflow.png",
    date: "2026-06-16",
    tools: ["jq-filter-tester", "jsonpath-tester", "json-to-diagram"]
  },
  {
    slug: "xpath-xml-api-debugging-guide",
    image: "/blog/xpath-xml-api-debugging-guide.png",
    date: "2026-06-16",
    tools: ["xpath-tester", "xml-to-diagram", "sitemap-xml-viewer"]
  },
  {
    slug: "config-preview-env-yaml-toml-before-deploy",
    image: "/blog/config-preview-env-yaml-toml-before-deploy.png",
    date: "2026-06-16",
    tools: ["env-diff-checker", "yaml-path-tester", "toml-visualizer", "nginx-location-tester", "nginx-config-visualizer", "http-header-parser"],
    tier: "core"
  },
  {
    slug: "technical-seo-preview-robots-sitemap-open-graph",
    image: "/blog/technical-seo-preview-robots-sitemap-open-graph.png",
    date: "2026-06-16",
    tools: ["robots-txt-tester", "sitemap-xml-viewer", "open-graph-preview-debugger", "svg-code-preview-editor", "markdown-preview"],
    tier: "core"
  },
  {
    slug: "script-preview-debugging-html-css-json-base64",
    image: "/blog/script-preview-debugging-html-css-json-base64.svg",
    date: "2026-06-17",
    tools: ["html-preview-sandbox", "css-gradient-preview", "json-diff-viewer", "base64-image-preview", "curl-command-parser", "url-query-parser", "css-box-shadow-preview", "color-palette-preview"],
    tier: "core"
  }
];

export const blogTopics: {slug: BlogTopic; title: string; description: string}[] = [
  {
    slug: "api-debugging",
    title: "API debugging",
    description: "HAR, Postman, OpenAPI, jq, JSONPath, XPath, headers, and request-flow review."
  },
  {
    slug: "schema-contracts",
    title: "Schema contracts",
    description: "JSON Schema, Zod, TypeScript, GraphQL, Protobuf, generated forms, and contract drift."
  },
  {
    slug: "diagram-authoring",
    title: "Diagram authoring",
    description: "Mermaid, PlantUML, Graphviz, C4, Draw.io, Markdown diagrams, and editable exports."
  },
  {
    slug: "ai-diagramming",
    title: "AI diagramming",
    description: "AI-generated diagrams, repair workflows, architecture docs, and prompt-to-preview loops."
  },
  {
    slug: "infrastructure-config",
    title: "Infrastructure and config",
    description: "Docker, Kubernetes, Terraform, CloudFormation, Nginx, YAML, TOML, cron, and observability files."
  },
  {
    slug: "technical-seo",
    title: "Technical SEO",
    description: "Robots.txt, sitemap XML, Open Graph, hreflang, social cards, and indexation checks."
  },
  {
    slug: "publishing-preview",
    title: "Publishing preview",
    description: "Markdown, SVG, HTML, CSS, screenshots, visual snippets, and publish-ready examples."
  }
];

export const blogPostTopics = {
  "d2-diagram-online-guide": "diagram-authoring",
  "figma-specs-guide": "publishing-preview",
  "figma-code-layers-guide": "publishing-preview",
  "design-spec-markdown-template": "publishing-preview",
  "mermaid-preview-guide": "diagram-authoring",
  "plantuml-online-preview-workflow": "diagram-authoring",
  "markdown-mermaid-documentation": "diagram-authoring",
  "graphviz-dot-dependency-graphs": "diagram-authoring",
  "json-yaml-diagram-visualization": "diagram-authoring",
  "drawio-file-preview-guide": "diagram-authoring",
  "chatgpt-mermaid-preview-workflow": "ai-diagramming",
  "mermaid-vs-plantuml-technical-docs": "diagram-authoring",
  "plantuml-to-drawio-editable-diagram": "diagram-authoring",
  "ai-drawio-diagram-generator-guide": "ai-diagramming",
  "kubernetes-manifest-visualization-guide": "infrastructure-config",
  "docker-compose-architecture-diagram-guide": "infrastructure-config",
  "ai-grafana-dashboard-json-guide": "infrastructure-config",
  "prometheus-alert-rules-api-latency-error-rate": "infrastructure-config",
  "openapi-to-sequence-diagram-guide": "api-debugging",
  "sql-to-er-diagram-online-guide": "schema-contracts",
  "json-schema-visualizer-api-payloads": "schema-contracts",
  "cron-expression-visualizer-guide": "infrastructure-config",
  "postman-collection-to-sequence-diagram": "api-debugging",
  "har-file-to-sequence-diagram-api-debugging": "api-debugging",
  "typescript-interface-to-diagram-api-docs": "schema-contracts",
  "zod-schema-visualizer-validation-docs": "schema-contracts",
  "json-schema-vs-zod-vs-typescript": "schema-contracts",
  "cloudformation-template-visualizer-guide": "infrastructure-config",
  "terraform-vs-cloudformation-architecture-diagrams": "infrastructure-config",
  "c4-model-diagrams-software-architecture": "diagram-authoring",
  "api-error-flow-documentation-guide": "api-debugging",
  "browser-network-requests-sequence-diagram": "api-debugging",
  "frontend-api-debugging-har-sequence": "api-debugging",
  "architecture-documentation-checklist-ai-diagrams": "ai-diagramming",
  "har-file-viewer-api-waterfall-debugging": "api-debugging",
  "svg-code-preview-editor-clean-export": "publishing-preview",
  "open-graph-preview-debugger-social-cards": "technical-seo",
  "json-schema-form-preview-guide": "schema-contracts",
  "jsonpath-tester-api-response-debugging": "api-debugging",
  "nginx-location-tester-routing-debug": "infrastructure-config",
  "ai-generated-code-preview-debugging-workflow": "publishing-preview",
  "api-debugging-preview-har-postman-openapi": "api-debugging",
  "schema-preview-workflow-json-schema-zod-typescript": "schema-contracts",
  "social-card-svg-preview-publishing-workflow": "publishing-preview",
  "jq-vs-jsonpath-api-debugging-workflow": "api-debugging",
  "xpath-xml-api-debugging-guide": "api-debugging",
  "config-preview-env-yaml-toml-before-deploy": "infrastructure-config",
  "technical-seo-preview-robots-sitemap-open-graph": "technical-seo",
  "script-preview-debugging-html-css-json-base64": "publishing-preview"
} satisfies Record<BlogSlug, BlogTopic>;

export const visibleBlogPosts = blogPosts.filter((post) => post.tier !== "merge");

export const sitemapBlogPosts = visibleBlogPosts;

export const coreBlogPosts = visibleBlogPosts.filter((post) => post.tier === "core");

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}

export function getCanonicalBlogPost(post: BlogPostConfig) {
  return post.canonicalSlug ? getBlogPost(post.canonicalSlug) : undefined;
}

export function getBlogPostTopic(post: BlogPostConfig) {
  return blogPostTopics[post.slug];
}

export function getVisibleBlogPostsByTopic(topic: BlogTopic) {
  return visibleBlogPosts.filter((post) => getBlogPostTopic(post) === topic);
}

export function getBlogPostLocales(post: BlogPostConfig): readonly Locale[] {
  return post.pageLocales ?? blogIndexableLocales;
}
