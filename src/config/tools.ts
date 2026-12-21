import {
  Braces,
  Boxes,
  Code2,
  Database,
  FileCode2,
  FileDiff,
  FileJson,
  FileText,
  GitBranch,
  GitFork,
  Image,
  KeyRound,
  Network,
  Palette,
  Sparkles,
  Route,
  Timer,
  Workflow
} from "lucide-react";
import {indexableLocales, locales, type Locale} from "./locales";

const yandexCoreLocales: readonly Locale[] = [...indexableLocales, "ru"];

export type ToolSlug =
  | "mermaid-to-png"
  | "mermaid-to-svg"
  | "mermaid-to-pdf"
  | "drawio-to-png"
  | "drawio-to-mermaid"
  | "drawio-xml-decoder"
  | "plantuml-to-svg"
  | "plantuml-to-png"
  | "plantuml-to-mermaid"
  | "sql-to-mermaid-er"
  | "mermaid-flowchart-editor"
  | "mermaid-sequence-diagram"
  | "mermaid-class-diagram"
  | "mermaid-state-diagram"
  | "mermaid-mindmap-editor"
  | "mermaid-gitgraph-editor"
  | "mermaid-er-diagram"
  | "mermaid-gantt-chart"
  | "design-spec-generator"
  | "mermaid-preview"
  | "plantuml-preview"
  | "markdown-preview"
  | "graphviz-preview"
  | "d2-preview"
  | "drawio-preview"
  | "mind-map-preview"
  | "sequence-diagram-preview"
  | "json-to-diagram"
  | "yaml-to-diagram"
  | "ai-diagram-generator"
  | "text-to-mermaid"
  | "mermaid-ai-fixer"
  | "openapi-to-sequence"
  | "sql-to-er-diagram"
  | "json-schema-visualizer"
  | "ai-plantuml-generator"
  | "architecture-diagram-generator"
  | "ai-drawio-generator"
  | "grafana-dashboard-generator"
  | "prometheus-alert-rule-generator"
  | "xml-to-diagram"
  | "csv-to-diagram"
  | "docker-compose-diagram"
  | "kubernetes-manifest-visualizer"
  | "package-json-dependency-diagram"
  | "regex-railroad-diagram"
  | "plantuml-to-drawio"
  | "mermaid-to-drawio"
  | "drawio-to-svg"
  | "terraform-architecture-diagram"
  | "github-actions-workflow-diagram"
  | "dockerfile-visualizer"
  | "helm-values-visualizer"
  | "nginx-config-visualizer"
  | "opentelemetry-trace-sequence"
  | "log-to-sequence-diagram"
  | "graphql-schema-visualizer"
  | "protobuf-schema-visualizer"
  | "asyncapi-event-flow-diagram"
  | "dbml-to-er-diagram"
  | "prisma-schema-diagram"
  | "cron-expression-visualizer"
  | "jwt-decoder-diagram"
  | "api-error-flow-diagram"
  | "kubernetes-service-topology-diagram"
  | "ci-cd-pipeline-generator"
  | "observability-pack-generator"
  | "postman-collection-sequence-diagram"
  | "har-file-sequence-diagram"
  | "typescript-interface-visualizer"
  | "zod-schema-visualizer"
  | "cloudformation-template-diagram"
  | "c4-model-diagram-generator"
  | "har-file-viewer"
  | "svg-code-preview-editor"
  | "open-graph-preview-debugger"
  | "json-schema-form-preview"
  | "jsonpath-tester"
  | "nginx-location-tester"
  | "jq-filter-tester"
  | "xpath-tester"
  | "yaml-path-tester"
  | "toml-visualizer"
  | "env-diff-checker"
  | "robots-txt-tester"
  | "sitemap-xml-viewer"
  | "http-header-parser"
  | "html-preview-sandbox"
  | "webpage-to-markdown"
  | "css-gradient-preview"
  | "json-diff-viewer"
  | "base64-image-preview"
  | "curl-command-parser"
  | "url-query-parser"
  | "css-box-shadow-preview"
  | "color-palette-preview";

export type ToolCategory = "preview" | "converter" | "developer" | "data";

export type ToolNavGroup = "preview-tools" | "converters" | "developer-diagrams" | "data-visualizers" | "ai-diagram";

export type ToolConfig = {
  slug: ToolSlug;
  category: ToolCategory;
  navGroup: ToolNavGroup;
  icon: typeof Code2;
  popular?: boolean;
  recentlyAdded?: boolean;
  updatedAt?: string;
  pageLocales?: readonly Locale[];
  priority: number;
  implemented: boolean;
  renderer:
    | "mermaid"
    | "plantuml"
    | "markdown"
    | "graphviz"
    | "d2"
    | "drawio"
    | "mindmap"
    | "json"
    | "yaml"
    | "openapi"
    | "sql"
    | "json-schema"
    | "xml"
    | "csv"
    | "docker-compose"
    | "kubernetes"
    | "package-json"
    | "regex"
    | "plantuml-to-drawio"
    | "plantuml-to-mermaid"
    | "mermaid-to-drawio"
    | "drawio-to-mermaid"
    | "drawio-xml-decoder"
    | "sql-to-mermaid-er"
    | "drawio-svg"
    | "terraform"
    | "github-actions"
    | "dockerfile"
    | "helm-values"
    | "nginx"
    | "otel-trace"
    | "log-sequence"
    | "graphql"
    | "protobuf"
    | "asyncapi"
    | "dbml"
    | "prisma"
    | "cron"
    | "jwt"
    | "api-error-flow"
    | "kubernetes-topology"
    | "cicd-pipeline"
    | "postman"
    | "har"
    | "typescript"
    | "zod"
    | "cloudformation"
    | "c4"
    | "har-timeline"
    | "svg-preview"
    | "open-graph"
    | "json-schema-form"
    | "jsonpath"
    | "nginx-location"
    | "jq-filter"
    | "xpath"
    | "yaml-path"
    | "toml"
    | "env-diff"
    | "robots-txt"
    | "sitemap-xml"
    | "http-headers"
    | "html-preview"
    | "webpage-markdown"
    | "css-gradient"
    | "json-diff"
    | "base64-image"
    | "curl-parser"
    | "url-query"
    | "css-shadow"
    | "color-palette"
    | "ai";
  sampleKeys: string[];
};

export const tools: ToolConfig[] = [
  {
    slug: "mermaid-to-png",
    category: "converter",
    navGroup: "converters",
    icon: Image,
    popular: true,
    recentlyAdded: true,
    updatedAt: "2026-12-16",
    pageLocales: yandexCoreLocales,
    priority: 95,
    implemented: true,
    renderer: "mermaid",
    sampleKeys: ["flowchart", "sequence", "architecture"]
  },
  {
    slug: "mermaid-to-svg",
    category: "converter",
    navGroup: "converters",
    icon: FileCode2,
    popular: true,
    recentlyAdded: true,
    updatedAt: "2026-12-16",
    priority: 94,
    implemented: true,
    renderer: "mermaid",
    sampleKeys: ["flowchart", "sequence", "er"]
  },
  {
    slug: "mermaid-to-pdf",
    category: "converter",
    navGroup: "converters",
    icon: FileText,
    popular: true,
    recentlyAdded: true,
    updatedAt: "2026-12-16",
    priority: 93,
    implemented: true,
    renderer: "mermaid",
    sampleKeys: ["architecture", "sequence", "gantt"]
  },
  {
    slug: "drawio-to-png",
    category: "converter",
    navGroup: "converters",
    icon: Image,
    popular: true,
    recentlyAdded: true,
    updatedAt: "2026-12-16",
    priority: 92,
    implemented: true,
    renderer: "drawio",
    sampleKeys: ["architecture", "compressed", "multipage"]
  },
  {
    slug: "drawio-to-mermaid",
    category: "converter",
    navGroup: "converters",
    icon: Workflow,
    popular: true,
    recentlyAdded: true,
    updatedAt: "2026-12-18",
    priority: 92,
    implemented: true,
    renderer: "drawio-to-mermaid",
    sampleKeys: ["architecture", "compressed", "multipage"]
  },
  {
    slug: "drawio-xml-decoder",
    category: "converter",
    navGroup: "converters",
    icon: FileCode2,
    popular: true,
    recentlyAdded: true,
    updatedAt: "2026-12-18",
    priority: 87,
    implemented: true,
    renderer: "drawio-xml-decoder",
    sampleKeys: ["compressed", "architecture", "multipage"]
  },
  {
    slug: "plantuml-to-png",
    category: "converter",
    navGroup: "converters",
    icon: Image,
    popular: true,
    recentlyAdded: true,
    updatedAt: "2026-12-18",
    priority: 91,
    implemented: true,
    renderer: "plantuml",
    sampleKeys: ["sequence", "class", "component"]
  },
  {
    slug: "sql-to-mermaid-er",
    category: "converter",
    navGroup: "converters",
    icon: Database,
    popular: true,
    recentlyAdded: true,
    updatedAt: "2026-12-18",
    priority: 90,
    implemented: true,
    renderer: "sql-to-mermaid-er",
    sampleKeys: ["commerce", "saas", "billing"]
  },
  {
    slug: "mermaid-mindmap-editor",
    category: "preview",
    navGroup: "preview-tools",
    icon: Network,
    popular: true,
    recentlyAdded: true,
    updatedAt: "2026-12-18",
    priority: 87,
    implemented: true,
    renderer: "mermaid",
    sampleKeys: ["product", "architecture", "study"]
  },
  {
    slug: "mermaid-gitgraph-editor",
    category: "preview",
    navGroup: "preview-tools",
    icon: GitBranch,
    popular: true,
    recentlyAdded: true,
    updatedAt: "2026-12-18",
    priority: 86,
    implemented: true,
    renderer: "mermaid",
    sampleKeys: ["gitflow", "release", "hotfix"]
  },
  {
    slug: "mermaid-flowchart-editor",
    category: "preview",
    navGroup: "preview-tools",
    icon: Workflow,
    popular: true,
    recentlyAdded: true,
    updatedAt: "2026-12-16",
    priority: 91,
    implemented: true,
    renderer: "mermaid",
    sampleKeys: ["decision", "approval", "cicd"]
  },
  {
    slug: "mermaid-sequence-diagram",
    category: "preview",
    navGroup: "preview-tools",
    icon: Route,
    popular: true,
    recentlyAdded: true,
    updatedAt: "2026-12-16",
    priority: 91,
    implemented: true,
    renderer: "mermaid",
    sampleKeys: ["oauth", "checkout", "webhook"]
  },
  {
    slug: "mermaid-class-diagram",
    category: "preview",
    navGroup: "preview-tools",
    icon: Boxes,
    popular: true,
    recentlyAdded: true,
    updatedAt: "2026-12-16",
    priority: 89,
    implemented: true,
    renderer: "mermaid",
    sampleKeys: ["ecommerce", "auth", "plugin"]
  },
  {
    slug: "mermaid-state-diagram",
    category: "preview",
    navGroup: "preview-tools",
    icon: GitBranch,
    popular: true,
    recentlyAdded: true,
    updatedAt: "2026-12-16",
    priority: 88,
    implemented: true,
    renderer: "mermaid",
    sampleKeys: ["order", "ticket", "connection"]
  },
  {
    slug: "plantuml-to-svg",
    category: "converter",
    navGroup: "converters",
    icon: Route,
    popular: true,
    recentlyAdded: true,
    updatedAt: "2026-12-16",
    priority: 90,
    implemented: true,
    renderer: "plantuml",
    sampleKeys: ["sequence", "class", "component"]
  },
  {
    slug: "plantuml-to-mermaid",
    category: "converter",
    navGroup: "converters",
    icon: Workflow,
    popular: true,
    recentlyAdded: true,
    updatedAt: "2026-12-18",
    priority: 91,
    implemented: true,
    renderer: "plantuml-to-mermaid",
    sampleKeys: ["sequence", "class", "component"]
  },
  {
    slug: "mermaid-er-diagram",
    category: "preview",
    navGroup: "preview-tools",
    icon: Database,
    popular: true,
    recentlyAdded: true,
    updatedAt: "2026-12-16",
    priority: 89,
    implemented: true,
    renderer: "mermaid",
    sampleKeys: ["ecommerce", "saas", "rbac"]
  },
  {
    slug: "mermaid-gantt-chart",
    category: "preview",
    navGroup: "preview-tools",
    icon: Timer,
    popular: true,
    recentlyAdded: true,
    updatedAt: "2026-12-16",
    priority: 88,
    implemented: true,
    renderer: "mermaid",
    sampleKeys: ["release", "sprint", "migration"]
  },
  {
    slug: "design-spec-generator",
    category: "developer",
    navGroup: "preview-tools",
    icon: FileText,
    recentlyAdded: true,
    updatedAt: "2026-11-01",
    pageLocales: locales,
    priority: 65,
    implemented: true,
    renderer: "markdown",
    sampleKeys: []
  },
  {
    slug: "ai-diagram-generator",
    category: "developer",
    navGroup: "ai-diagram",
    icon: Sparkles,
    popular: true,
    recentlyAdded: true,
    priority: 98,
    implemented: true,
    renderer: "ai",
    sampleKeys: ["system", "api", "product"]
  },
  {
    slug: "text-to-mermaid",
    category: "converter",
    navGroup: "ai-diagram",
    icon: Sparkles,
    popular: true,
    recentlyAdded: true,
    priority: 96,
    implemented: true,
    renderer: "ai",
    sampleKeys: ["requirements", "incident", "architecture"]
  },
  {
    slug: "mermaid-ai-fixer",
    category: "developer",
    navGroup: "ai-diagram",
    icon: Sparkles,
    recentlyAdded: true,
    priority: 94,
    implemented: true,
    renderer: "ai",
    sampleKeys: ["brokenFlow", "brokenSequence", "brokenState"]
  },
  {
    slug: "architecture-diagram-generator",
    category: "developer",
    navGroup: "ai-diagram",
    icon: Boxes,
    popular: true,
    recentlyAdded: true,
    priority: 92,
    implemented: true,
    renderer: "ai",
    sampleKeys: ["saas", "eventDriven", "edge"]
  },
  {
    slug: "ai-plantuml-generator",
    category: "developer",
    navGroup: "ai-diagram",
    icon: Route,
    recentlyAdded: true,
    priority: 88,
    implemented: true,
    renderer: "ai",
    sampleKeys: ["sequence", "component", "activity"]
  },
  {
    slug: "ai-drawio-generator",
    category: "developer",
    navGroup: "ai-diagram",
    icon: Sparkles,
    popular: true,
    recentlyAdded: true,
    priority: 86,
    implemented: true,
    renderer: "ai",
    sampleKeys: ["microservices", "cicd", "dataFlow"]
  },
  {
    slug: "grafana-dashboard-generator",
    category: "developer",
    navGroup: "ai-diagram",
    icon: Sparkles,
    popular: true,
    recentlyAdded: true,
    priority: 84,
    implemented: true,
    renderer: "ai",
    sampleKeys: ["api", "nodeExporter", "loki"]
  },
  {
    slug: "prometheus-alert-rule-generator",
    category: "developer",
    navGroup: "ai-diagram",
    icon: Sparkles,
    popular: true,
    recentlyAdded: true,
    priority: 83,
    implemented: true,
    renderer: "ai",
    sampleKeys: ["api", "infrastructure", "kubernetes"]
  },
  {
    slug: "observability-pack-generator",
    category: "developer",
    navGroup: "ai-diagram",
    icon: Sparkles,
    popular: true,
    recentlyAdded: true,
    priority: 82,
    implemented: true,
    renderer: "ai",
    sampleKeys: ["api", "kubernetes", "worker"]
  },
  {
    slug: "openapi-to-sequence",
    category: "developer",
    navGroup: "developer-diagrams",
    icon: Workflow,
    popular: true,
    recentlyAdded: true,
    priority: 78,
    implemented: true,
    renderer: "openapi",
    sampleKeys: ["petstore", "auth", "orders"]
  },
  {
    slug: "api-error-flow-diagram",
    category: "developer",
    navGroup: "developer-diagrams",
    icon: Workflow,
    popular: true,
    recentlyAdded: true,
    priority: 79,
    implemented: true,
    renderer: "api-error-flow",
    sampleKeys: ["checkout", "auth", "rateLimit"]
  },
  {
    slug: "postman-collection-sequence-diagram",
    category: "developer",
    navGroup: "developer-diagrams",
    icon: Workflow,
    popular: true,
    recentlyAdded: true,
    priority: 81,
    implemented: true,
    renderer: "postman",
    sampleKeys: ["orders", "auth", "workspace"]
  },
  {
    slug: "har-file-sequence-diagram",
    category: "developer",
    navGroup: "developer-diagrams",
    icon: Network,
    popular: true,
    recentlyAdded: true,
    priority: 80,
    implemented: true,
    renderer: "har",
    sampleKeys: ["checkout", "assets", "apiDebug"]
  },
  {
    slug: "har-file-viewer",
    category: "developer",
    navGroup: "developer-diagrams",
    icon: Network,
    popular: true,
    recentlyAdded: true,
    priority: 80,
    implemented: true,
    renderer: "har-timeline",
    sampleKeys: ["checkout", "slowApi", "thirdParty"]
  },
  {
    slug: "plantuml-to-drawio",
    category: "developer",
    navGroup: "converters",
    icon: Route,
    popular: true,
    recentlyAdded: true,
    priority: 77,
    implemented: true,
    updatedAt: "2026-10-25",
    renderer: "plantuml-to-drawio",
    sampleKeys: ["sequence", "component", "class"]
  },
  {
    slug: "sql-to-er-diagram",
    category: "data",
    navGroup: "data-visualizers",
    icon: Database,
    popular: true,
    recentlyAdded: true,
    priority: 76,
    implemented: true,
    renderer: "sql",
    sampleKeys: ["commerce", "blog", "billing"]
  },
  {
    slug: "json-schema-visualizer",
    category: "data",
    navGroup: "data-visualizers",
    icon: FileJson,
    recentlyAdded: true,
    priority: 64,
    implemented: true,
    renderer: "json-schema",
    sampleKeys: ["user", "product", "event"]
  },
  {
    slug: "json-schema-form-preview",
    category: "data",
    navGroup: "data-visualizers",
    icon: FileJson,
    popular: true,
    recentlyAdded: true,
    priority: 64,
    implemented: true,
    renderer: "json-schema-form",
    sampleKeys: ["signup", "checkout", "settings"]
  },
  {
    slug: "jsonpath-tester",
    category: "data",
    navGroup: "data-visualizers",
    icon: FileJson,
    popular: true,
    recentlyAdded: true,
    priority: 62,
    implemented: true,
    renderer: "jsonpath",
    sampleKeys: ["users", "orders", "metrics"]
  },
  {
    slug: "jq-filter-tester",
    category: "data",
    navGroup: "data-visualizers",
    icon: FileJson,
    popular: true,
    recentlyAdded: true,
    priority: 63,
    implemented: true,
    renderer: "jq-filter",
    sampleKeys: ["emails", "orders", "map"]
  },
  {
    slug: "xpath-tester",
    category: "data",
    navGroup: "data-visualizers",
    icon: FileCode2,
    popular: true,
    recentlyAdded: true,
    priority: 62,
    implemented: true,
    renderer: "xpath",
    sampleKeys: ["rss", "html", "namespaces"]
  },
  {
    slug: "yaml-path-tester",
    category: "data",
    navGroup: "data-visualizers",
    icon: Braces,
    popular: true,
    recentlyAdded: true,
    priority: 61,
    implemented: true,
    renderer: "yaml-path",
    sampleKeys: ["kubernetes", "githubActions", "helm"]
  },
  {
    slug: "toml-visualizer",
    category: "data",
    navGroup: "data-visualizers",
    icon: FileCode2,
    recentlyAdded: true,
    priority: 60,
    implemented: true,
    renderer: "toml",
    sampleKeys: ["pyproject", "cargo", "config"]
  },
  {
    slug: "package-json-dependency-diagram",
    category: "developer",
    navGroup: "developer-diagrams",
    icon: GitFork,
    popular: true,
    recentlyAdded: true,
    priority: 74,
    implemented: true,
    renderer: "package-json",
    sampleKeys: ["nextApp", "library", "monorepo"]
  },
  {
    slug: "mermaid-to-drawio",
    category: "developer",
    navGroup: "converters",
    icon: Workflow,
    popular: true,
    recentlyAdded: true,
    pageLocales: yandexCoreLocales,
    priority: 71,
    implemented: true,
    updatedAt: "2026-10-25",
    renderer: "mermaid-to-drawio",
    sampleKeys: ["flowchart", "sequence", "architecture"]
  },
  {
    slug: "docker-compose-diagram",
    category: "developer",
    navGroup: "developer-diagrams",
    icon: Boxes,
    popular: true,
    recentlyAdded: true,
    priority: 73,
    implemented: true,
    renderer: "docker-compose",
    sampleKeys: ["webStack", "queue", "observability"]
  },
  {
    slug: "terraform-architecture-diagram",
    category: "developer",
    navGroup: "developer-diagrams",
    icon: Boxes,
    popular: true,
    recentlyAdded: true,
    priority: 68,
    implemented: true,
    renderer: "terraform",
    sampleKeys: ["awsWeb", "gcpQueue", "modules"]
  },
  {
    slug: "cloudformation-template-diagram",
    category: "developer",
    navGroup: "developer-diagrams",
    icon: Boxes,
    popular: true,
    recentlyAdded: true,
    priority: 72,
    implemented: true,
    renderer: "cloudformation",
    sampleKeys: ["serverless", "webApp", "network"]
  },
  {
    slug: "kubernetes-manifest-visualizer",
    category: "developer",
    navGroup: "developer-diagrams",
    icon: Network,
    recentlyAdded: true,
    priority: 69,
    implemented: true,
    renderer: "kubernetes",
    sampleKeys: ["deployment", "service", "ingress"]
  },
  {
    slug: "kubernetes-service-topology-diagram",
    category: "developer",
    navGroup: "developer-diagrams",
    icon: Network,
    popular: true,
    recentlyAdded: true,
    priority: 68,
    implemented: true,
    renderer: "kubernetes-topology",
    sampleKeys: ["webApp", "ingress", "workers"]
  },
  {
    slug: "github-actions-workflow-diagram",
    category: "developer",
    navGroup: "developer-diagrams",
    icon: GitBranch,
    recentlyAdded: true,
    priority: 66,
    implemented: true,
    renderer: "github-actions",
    sampleKeys: ["nodeCi", "dockerDeploy", "matrix"]
  },
  {
    slug: "ci-cd-pipeline-generator",
    category: "developer",
    navGroup: "developer-diagrams",
    icon: GitBranch,
    popular: true,
    recentlyAdded: true,
    priority: 65,
    implemented: true,
    renderer: "cicd-pipeline",
    sampleKeys: ["github", "gitlab", "release"]
  },
  {
    slug: "c4-model-diagram-generator",
    category: "developer",
    navGroup: "developer-diagrams",
    icon: Boxes,
    popular: true,
    recentlyAdded: true,
    priority: 63,
    implemented: true,
    renderer: "c4",
    sampleKeys: ["context", "container", "component"]
  },
  {
    slug: "regex-railroad-diagram",
    category: "developer",
    navGroup: "developer-diagrams",
    icon: Route,
    recentlyAdded: true,
    priority: 67,
    implemented: true,
    renderer: "regex",
    sampleKeys: ["email", "slug", "semver"]
  },
  {
    slug: "cron-expression-visualizer",
    category: "developer",
    navGroup: "developer-diagrams",
    icon: Timer,
    popular: true,
    recentlyAdded: true,
    priority: 64,
    implemented: true,
    renderer: "cron",
    sampleKeys: ["daily", "weekday", "quarterHourly"]
  },
  {
    slug: "jwt-decoder-diagram",
    category: "developer",
    navGroup: "developer-diagrams",
    icon: KeyRound,
    popular: true,
    recentlyAdded: true,
    priority: 62,
    implemented: true,
    renderer: "jwt",
    sampleKeys: ["accessToken", "idToken", "serviceToken"]
  },
  {
    slug: "dockerfile-visualizer",
    category: "developer",
    navGroup: "developer-diagrams",
    icon: Boxes,
    recentlyAdded: true,
    priority: 59,
    implemented: true,
    renderer: "dockerfile",
    sampleKeys: ["node", "python", "multiStage"]
  },
  {
    slug: "helm-values-visualizer",
    category: "developer",
    navGroup: "developer-diagrams",
    icon: Braces,
    recentlyAdded: true,
    priority: 57,
    implemented: true,
    renderer: "helm-values",
    sampleKeys: ["webApp", "ingress", "resources"]
  },
  {
    slug: "nginx-config-visualizer",
    category: "developer",
    navGroup: "developer-diagrams",
    icon: Network,
    recentlyAdded: true,
    priority: 56,
    implemented: true,
    renderer: "nginx",
    sampleKeys: ["reverseProxy", "loadBalance", "staticSite"]
  },
  {
    slug: "nginx-location-tester",
    category: "developer",
    navGroup: "developer-diagrams",
    icon: Network,
    popular: true,
    recentlyAdded: true,
    priority: 56,
    implemented: true,
    renderer: "nginx-location",
    sampleKeys: ["api", "assets", "fallback"]
  },
  {
    slug: "env-diff-checker",
    category: "developer",
    navGroup: "developer-diagrams",
    icon: KeyRound,
    popular: true,
    recentlyAdded: true,
    priority: 58,
    implemented: true,
    renderer: "env-diff",
    sampleKeys: ["missing", "docker", "production"]
  },
  {
    slug: "http-header-parser",
    category: "developer",
    navGroup: "developer-diagrams",
    icon: Network,
    popular: true,
    recentlyAdded: true,
    priority: 57,
    implemented: true,
    renderer: "http-headers",
    sampleKeys: ["security", "cors", "cache"]
  },
  {
    slug: "html-preview-sandbox",
    category: "preview",
    navGroup: "preview-tools",
    icon: FileCode2,
    popular: true,
    recentlyAdded: true,
    priority: 68,
    implemented: true,
    renderer: "html-preview",
    sampleKeys: ["landing", "email", "component"]
  },
  {
    slug: "webpage-to-markdown",
    category: "converter",
    navGroup: "converters",
    icon: FileText,
    popular: true,
    recentlyAdded: true,
    updatedAt: "2026-06-30",
    priority: 69,
    implemented: true,
    renderer: "webpage-markdown",
    sampleKeys: ["url", "articleHtml", "docsHtml"]
  },
  {
    slug: "css-gradient-preview",
    category: "preview",
    navGroup: "preview-tools",
    icon: Palette,
    popular: true,
    recentlyAdded: true,
    priority: 67,
    implemented: true,
    renderer: "css-gradient",
    sampleKeys: ["hero", "button", "mesh"]
  },
  {
    slug: "json-diff-viewer",
    category: "data",
    navGroup: "data-visualizers",
    icon: FileDiff,
    popular: true,
    recentlyAdded: true,
    priority: 66,
    implemented: true,
    renderer: "json-diff",
    sampleKeys: ["api", "config", "package"]
  },
  {
    slug: "base64-image-preview",
    category: "preview",
    navGroup: "preview-tools",
    icon: Image,
    recentlyAdded: true,
    priority: 65,
    implemented: true,
    renderer: "base64-image",
    sampleKeys: ["png", "svg", "dataUri"]
  },
  {
    slug: "css-box-shadow-preview",
    category: "preview",
    navGroup: "preview-tools",
    icon: Palette,
    popular: true,
    recentlyAdded: true,
    priority: 64,
    implemented: true,
    renderer: "css-shadow",
    sampleKeys: ["card", "button", "modal"]
  },
  {
    slug: "color-palette-preview",
    category: "preview",
    navGroup: "preview-tools",
    icon: Palette,
    popular: true,
    recentlyAdded: true,
    priority: 63,
    implemented: true,
    renderer: "color-palette",
    sampleKeys: ["brand", "status", "tailwind"]
  },
  {
    slug: "curl-command-parser",
    category: "developer",
    navGroup: "developer-diagrams",
    icon: Network,
    popular: true,
    recentlyAdded: true,
    priority: 62,
    implemented: true,
    renderer: "curl-parser",
    sampleKeys: ["postJson", "auth", "form"]
  },
  {
    slug: "url-query-parser",
    category: "developer",
    navGroup: "developer-diagrams",
    icon: Route,
    recentlyAdded: true,
    priority: 61,
    implemented: true,
    renderer: "url-query",
    sampleKeys: ["utm", "api", "encoded"]
  },
  {
    slug: "opentelemetry-trace-sequence",
    category: "developer",
    navGroup: "developer-diagrams",
    icon: Workflow,
    recentlyAdded: true,
    priority: 55,
    implemented: true,
    renderer: "otel-trace",
    sampleKeys: ["checkout", "login", "queue"]
  },
  {
    slug: "log-to-sequence-diagram",
    category: "developer",
    navGroup: "developer-diagrams",
    icon: FileText,
    recentlyAdded: true,
    priority: 54,
    implemented: true,
    renderer: "log-sequence",
    sampleKeys: ["api", "payment", "incident"]
  },
  {
    slug: "graphql-schema-visualizer",
    category: "data",
    navGroup: "data-visualizers",
    icon: FileCode2,
    recentlyAdded: true,
    priority: 53,
    implemented: true,
    renderer: "graphql",
    sampleKeys: ["commerce", "blog", "auth"]
  },
  {
    slug: "typescript-interface-visualizer",
    category: "data",
    navGroup: "data-visualizers",
    icon: FileCode2,
    popular: true,
    recentlyAdded: true,
    priority: 55,
    implemented: true,
    renderer: "typescript",
    sampleKeys: ["apiResponse", "checkout", "sdk"]
  },
  {
    slug: "zod-schema-visualizer",
    category: "data",
    navGroup: "data-visualizers",
    icon: FileCode2,
    popular: true,
    recentlyAdded: true,
    priority: 54,
    implemented: true,
    renderer: "zod",
    sampleKeys: ["user", "checkout", "env"]
  },
  {
    slug: "protobuf-schema-visualizer",
    category: "data",
    navGroup: "data-visualizers",
    icon: FileCode2,
    recentlyAdded: true,
    priority: 52,
    implemented: true,
    renderer: "protobuf",
    sampleKeys: ["orders", "events", "service"]
  },
  {
    slug: "asyncapi-event-flow-diagram",
    category: "developer",
    navGroup: "developer-diagrams",
    icon: Workflow,
    recentlyAdded: true,
    priority: 51,
    implemented: true,
    renderer: "asyncapi",
    sampleKeys: ["orders", "iot", "payments"]
  },
  {
    slug: "dbml-to-er-diagram",
    category: "data",
    navGroup: "data-visualizers",
    icon: Database,
    recentlyAdded: true,
    priority: 50,
    implemented: true,
    renderer: "dbml",
    sampleKeys: ["commerce", "blog", "saas"]
  },
  {
    slug: "prisma-schema-diagram",
    category: "data",
    navGroup: "data-visualizers",
    icon: Database,
    recentlyAdded: true,
    priority: 49,
    implemented: true,
    renderer: "prisma",
    sampleKeys: ["blog", "shop", "auth"]
  },
  {
    slug: "drawio-to-svg",
    category: "developer",
    navGroup: "converters",
    icon: FileCode2,
    recentlyAdded: true,
    priority: 48,
    implemented: true,
    renderer: "drawio-svg",
    sampleKeys: ["basic", "service", "flow"]
  },
  {
    slug: "xml-to-diagram",
    category: "data",
    navGroup: "data-visualizers",
    icon: FileCode2,
    recentlyAdded: true,
    priority: 63,
    implemented: true,
    renderer: "xml",
    sampleKeys: ["rss", "svg", "config"]
  },
  {
    slug: "csv-to-diagram",
    category: "data",
    navGroup: "data-visualizers",
    icon: FileText,
    recentlyAdded: true,
    priority: 61,
    implemented: true,
    renderer: "csv",
    sampleKeys: ["users", "metrics", "inventory"]
  },
  {
    slug: "mermaid-preview",
    category: "preview",
    navGroup: "preview-tools",
    icon: Workflow,
    popular: true,
    pageLocales: yandexCoreLocales,
    priority: 100,
    implemented: true,
    renderer: "mermaid",
    sampleKeys: ["flowchart", "sequence", "class", "state", "gantt", "er"]
  },
  {
    slug: "plantuml-preview",
    category: "preview",
    navGroup: "preview-tools",
    icon: Route,
    popular: true,
    pageLocales: yandexCoreLocales,
    priority: 90,
    implemented: true,
    updatedAt: "2026-10-25",
    renderer: "plantuml",
    sampleKeys: ["sequence", "class", "usecase", "activity"]
  },
  {
    slug: "markdown-preview",
    category: "preview",
    navGroup: "preview-tools",
    icon: FileText,
    popular: true,
    priority: 85,
    implemented: true,
    renderer: "markdown",
    sampleKeys: ["docs", "mermaid", "release"]
  },
  {
    slug: "svg-code-preview-editor",
    category: "preview",
    navGroup: "preview-tools",
    icon: FileCode2,
    popular: true,
    recentlyAdded: true,
    priority: 84,
    implemented: true,
    renderer: "svg-preview",
    sampleKeys: ["icon", "chart", "dataUri"]
  },
  {
    slug: "open-graph-preview-debugger",
    category: "preview",
    navGroup: "preview-tools",
    icon: FileText,
    popular: true,
    recentlyAdded: true,
    priority: 82,
    implemented: true,
    renderer: "open-graph",
    sampleKeys: ["article", "tool", "product"]
  },
  {
    slug: "robots-txt-tester",
    category: "preview",
    navGroup: "preview-tools",
    icon: FileText,
    popular: true,
    recentlyAdded: true,
    priority: 81,
    implemented: true,
    renderer: "robots-txt",
    sampleKeys: ["blog", "private", "sitemap"]
  },
  {
    slug: "sitemap-xml-viewer",
    category: "preview",
    navGroup: "preview-tools",
    icon: FileCode2,
    popular: true,
    recentlyAdded: true,
    priority: 80,
    implemented: true,
    renderer: "sitemap-xml",
    sampleKeys: ["basic", "hreflang", "index"]
  },
  {
    slug: "graphviz-preview",
    category: "developer",
    navGroup: "developer-diagrams",
    icon: GitFork,
    popular: true,
    priority: 72,
    implemented: true,
    renderer: "graphviz",
    sampleKeys: ["digraph", "dependency", "state"]
  },
  {
    slug: "d2-preview",
    category: "developer",
    navGroup: "developer-diagrams",
    icon: Boxes,
    popular: true,
    recentlyAdded: true,
    priority: 70,
    implemented: true,
    updatedAt: "2026-10-25",
    renderer: "d2",
    sampleKeys: ["architecture", "service", "sequence"]
  },
  {
    slug: "drawio-preview",
    category: "preview",
    navGroup: "preview-tools",
    icon: FileCode2,
    recentlyAdded: true,
    pageLocales: yandexCoreLocales,
    priority: 58,
    implemented: true,
    updatedAt: "2026-10-25",
    renderer: "drawio",
    sampleKeys: ["xml", "compressed", "pages", "serviceMap"]
  },
  {
    slug: "mind-map-preview",
    category: "developer",
    navGroup: "ai-diagram",
    icon: Network,
    popular: true,
    recentlyAdded: true,
    priority: 65,
    implemented: true,
    renderer: "mindmap",
    sampleKeys: ["outline", "product", "research"]
  },
  {
    slug: "sequence-diagram-preview",
    category: "developer",
    navGroup: "developer-diagrams",
    icon: GitBranch,
    popular: true,
    priority: 80,
    implemented: true,
    renderer: "mermaid",
    sampleKeys: ["api", "login", "payment"]
  },
  {
    slug: "json-to-diagram",
    category: "data",
    navGroup: "converters",
    icon: FileJson,
    popular: true,
    recentlyAdded: true,
    priority: 62,
    implemented: true,
    renderer: "json",
    sampleKeys: ["api", "package", "config"]
  },
  {
    slug: "yaml-to-diagram",
    category: "data",
    navGroup: "converters",
    icon: Braces,
    recentlyAdded: true,
    priority: 60,
    implemented: true,
    renderer: "yaml",
    sampleKeys: ["workflow", "kubernetes", "config"]
  }
];

export const toolSlugs = tools.map((tool) => tool.slug);

export const sortedTools = [...tools].sort((a, b) => b.priority - a.priority);

export function getToolsByGroup(group: ToolNavGroup) {
  return sortedTools.filter((tool) => tool.navGroup === group);
}

export function getTool(slug: string) {
  return tools.find((tool) => tool.slug === slug);
}

const relatedToolMap: Partial<Record<ToolSlug, ToolSlug[]>> = {
  "text-to-mermaid": ["mermaid-preview", "mermaid-to-drawio", "mermaid-to-png"],
  "mermaid-preview": ["mermaid-to-png", "mermaid-to-svg", "mermaid-to-drawio"],
  "mermaid-to-png": ["mermaid-to-svg", "mermaid-to-pdf", "mermaid-to-drawio"],
  "mermaid-to-svg": ["mermaid-to-png", "mermaid-to-pdf", "mermaid-to-drawio"],
  "mermaid-to-pdf": ["mermaid-to-png", "mermaid-to-svg", "mermaid-preview"],
  "drawio-to-png": ["drawio-preview", "drawio-to-mermaid", "drawio-xml-decoder"],
  "drawio-to-mermaid": ["mermaid-to-drawio", "drawio-preview", "drawio-xml-decoder"],
  "drawio-xml-decoder": ["drawio-preview", "drawio-to-mermaid", "drawio-to-png"],
  "plantuml-to-png": ["plantuml-to-svg", "plantuml-preview", "plantuml-to-mermaid"],
  "sql-to-mermaid-er": ["sql-to-er-diagram", "mermaid-er-diagram", "dbml-to-er-diagram"],
  "mermaid-mindmap-editor": ["mermaid-preview", "mind-map-preview", "mermaid-to-png"],
  "mermaid-gitgraph-editor": ["mermaid-preview", "mermaid-flowchart-editor", "mermaid-to-svg"],
  "mermaid-flowchart-editor": ["mermaid-to-png", "mermaid-to-drawio", "mermaid-sequence-diagram"],
  "mermaid-sequence-diagram": ["mermaid-to-png", "openapi-to-sequence", "plantuml-preview"],
  "mermaid-class-diagram": ["mermaid-er-diagram", "mermaid-to-svg", "plantuml-preview"],
  "mermaid-state-diagram": ["mermaid-flowchart-editor", "mermaid-to-svg", "mermaid-preview"],
  "mermaid-er-diagram": ["sql-to-er-diagram", "dbml-to-er-diagram", "mermaid-to-svg"],
  "mermaid-gantt-chart": ["mermaid-to-pdf", "mermaid-to-png", "mermaid-preview"],
  "mermaid-to-drawio": ["mermaid-preview", "mermaid-to-png", "drawio-preview"],
  "mermaid-ai-fixer": ["mermaid-preview", "mermaid-to-drawio", "text-to-mermaid"],
  "plantuml-to-drawio": ["plantuml-preview", "plantuml-to-mermaid", "drawio-preview"],
  "plantuml-to-mermaid": ["mermaid-preview", "plantuml-preview", "mermaid-to-drawio"],
  "plantuml-to-svg": ["plantuml-preview", "plantuml-to-mermaid", "plantuml-to-drawio"],
  "plantuml-preview": ["plantuml-to-svg", "plantuml-to-drawio", "ai-plantuml-generator"],
  "drawio-preview": ["mermaid-to-drawio", "plantuml-to-drawio", "drawio-to-svg"],
  "openapi-to-sequence": ["api-error-flow-diagram", "postman-collection-sequence-diagram", "har-file-sequence-diagram"],
  "api-error-flow-diagram": ["openapi-to-sequence", "postman-collection-sequence-diagram", "har-file-sequence-diagram"],
  "postman-collection-sequence-diagram": ["openapi-to-sequence", "har-file-sequence-diagram", "api-error-flow-diagram"],
  "har-file-sequence-diagram": ["openapi-to-sequence", "postman-collection-sequence-diagram", "api-error-flow-diagram"],
  "json-schema-visualizer": ["json-schema-form-preview", "protobuf-schema-visualizer", "zod-schema-visualizer"],
  "json-schema-form-preview": ["json-schema-visualizer", "protobuf-schema-visualizer", "typescript-interface-visualizer"],
  "protobuf-schema-visualizer": ["json-schema-visualizer", "json-schema-form-preview", "graphql-schema-visualizer"],
  "sql-to-er-diagram": ["dbml-to-er-diagram", "prisma-schema-diagram", "json-schema-visualizer"],
  "dbml-to-er-diagram": ["sql-to-er-diagram", "prisma-schema-diagram", "json-schema-visualizer"]
};

export function getRelatedTools(slug: ToolSlug): ToolConfig[] {
  const explicitRelatedTools = relatedToolMap[slug]
    ?.map((relatedSlug) => getTool(relatedSlug))
    .filter((tool): tool is ToolConfig => Boolean(tool));

  if (explicitRelatedTools?.length) {
    return explicitRelatedTools;
  }

  const tool = getTool(slug);
  if (!tool) {
    return tools.slice(0, 3);
  }

  return tools
    .filter((candidate) => candidate.slug !== slug && candidate.category === tool.category)
    .concat(tools.filter((candidate) => candidate.slug !== slug && candidate.category !== tool.category))
    .slice(0, 3);
}
