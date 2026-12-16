import type {ToolSlug} from "./tools";
import {designSpecSources} from "./design-spec-template";
import {designSpecMessages} from "./design-spec-messages";

export type TemplateCategory = "documentation" | "mermaid" | "drawio" | "api" | "schema" | "devops";

export type TemplateConfig = {
  slug: string;
  category: TemplateCategory;
  tool: ToolSlug;
  title: string;
  description: string;
  keywords?: string[];
  source: string;
  downloadHref?: string;
  translations?: Record<string, {title: string; description: string; source: string; downloadHref?: string}>;
};

export const templateCategories: Array<{id: TemplateCategory; title: string; description: string}> = [
  {
    id: "documentation",
    title: "Design specification templates",
    description: "Editable Markdown specifications for consistent UI behavior and review."
  },
  {
    id: "mermaid",
    title: "Mermaid documentation templates",
    description: "Paste-ready Mermaid diagrams for README, incidents, product flows, and architecture notes."
  },
  {
    id: "drawio",
    title: "Draw.io review templates",
    description: "Small diagrams.net XML examples for opening, checking, and converting draw.io files."
  },
  {
    id: "api",
    title: "API debugging templates",
    description: "OpenAPI, Postman, HAR, and error-flow inputs for sequence diagram review."
  },
  {
    id: "schema",
    title: "Schema visualization templates",
    description: "JSON Schema, Protobuf, GraphQL, SQL, and DBML examples for contract review."
  },
  {
    id: "devops",
    title: "DevOps diagram templates",
    description: "Docker Compose, Kubernetes, Terraform, and CI/CD examples for infrastructure docs."
  }
];

export const templates: TemplateConfig[] = [
  {
    slug: "workspace-design-spec",
    category: "documentation",
    tool: "markdown-preview",
    title: "Markdown design specification",
    description: "A workspace settings specification with design tokens, component states, responsive rules, and acceptance criteria.",
    source: designSpecSources.en,
    downloadHref: "/templates/design-specs/workspace-settings.en.md",
    translations: Object.fromEntries(Object.entries(designSpecMessages).map(([locale, {template}]) => [locale, {
      title: template.title,
      description: template.description,
      source: template.source,
      downloadHref: `/templates/design-specs/workspace-settings.${locale}.md`
    }]))
  },
  {
    slug: "readme-service-flow",
    category: "mermaid",
    tool: "mermaid-preview",
    title: "README service flow",
    description: "A compact service flow diagram for project README files.",
    source: "flowchart LR\n  user[User] --> web[Web app]\n  web --> api[API gateway]\n  api --> auth[Auth service]\n  api --> orders[Order service]\n  orders --> db[(PostgreSQL)]"
  },
  {
    slug: "incident-sequence",
    category: "mermaid",
    tool: "mermaid-preview",
    title: "Incident sequence diagram",
    description: "A sequence diagram for incident notes and recovery timelines.",
    source: "sequenceDiagram\n  participant User\n  participant Web\n  participant API\n  participant Worker\n  User->>Web: Submit checkout\n  Web->>API: POST /checkout\n  API->>Worker: enqueue order.created\n  API-->>Web: 503 timeout\n  Worker-->>API: recovered after scale out"
  },
  {
    slug: "text-to-mermaid-architecture-prompt",
    category: "mermaid",
    tool: "text-to-mermaid",
    title: "Text to Mermaid architecture prompt",
    description: "Plain text prompt for generating an architecture diagram.",
    source: "Browser sends diagram text to a Next.js API route. The API calls an AI provider, returns Mermaid code, and the browser renders SVG. Exports include SVG, PNG, and Markdown source."
  },
  {
    slug: "minimal-drawio-xml",
    category: "drawio",
    tool: "drawio-preview",
    title: "Minimal draw.io XML",
    description: "A tiny diagrams.net XML file for testing draw.io preview and portability.",
    source: "<mxfile host=\"DiagramPreview\"><diagram name=\"System\"><mxGraphModel><root><mxCell id=\"0\"/><mxCell id=\"1\" parent=\"0\"/></root></mxGraphModel></diagram></mxfile>"
  },
  {
    slug: "plantuml-to-drawio-login",
    category: "drawio",
    tool: "plantuml-to-drawio",
    title: "PlantUML login flow to draw.io",
    description: "Convert a small PlantUML login sequence into an editable draw.io file.",
    source: "@startuml\nactor User\nparticipant Web\nparticipant Auth\nUser -> Web: submit credentials\nWeb -> Auth: verify password\nAuth --> Web: token\nWeb --> User: signed in\n@enduml"
  },
  {
    slug: "openapi-checkout-flow",
    category: "api",
    tool: "openapi-to-sequence",
    title: "OpenAPI checkout flow",
    description: "Focused OpenAPI paths for turning checkout behavior into a sequence diagram.",
    source: "openapi: 3.0.0\npaths:\n  /checkout:\n    post:\n      summary: Create checkout session\n      responses:\n        \"201\":\n          description: Checkout created\n        \"402\":\n          description: Payment required"
  },
  {
    slug: "postman-request-order",
    category: "api",
    tool: "postman-collection-sequence-diagram",
    title: "Postman request order",
    description: "A small Postman collection for checking API request order.",
    source: "{\"item\":[{\"name\":\"Login\",\"request\":{\"method\":\"POST\",\"url\":\"https://api.example.com/auth/login\"}},{\"name\":\"Create order\",\"request\":{\"method\":\"POST\",\"url\":\"https://api.example.com/orders\"}}]}"
  },
  {
    slug: "json-schema-plan",
    category: "schema",
    tool: "json-schema-visualizer",
    title: "JSON Schema plan contract",
    description: "A request schema with required fields, enum values, and metadata.",
    source: "{\n  \"type\": \"object\",\n  \"required\": [\"email\", \"plan\"],\n  \"properties\": {\n    \"email\": {\"type\": \"string\", \"format\": \"email\"},\n    \"plan\": {\"type\": \"string\", \"enum\": [\"free\", \"pro\"]},\n    \"metadata\": {\"type\": \"object\", \"additionalProperties\": true}\n  }\n}"
  },
  {
    slug: "protobuf-order-schema",
    category: "schema",
    tool: "protobuf-schema-visualizer",
    title: "Protobuf order schema",
    description: "Protobuf messages with repeated references for schema visualization.",
    source: "syntax = \"proto3\";\nmessage Order {\n  string id = 1;\n  repeated OrderItem items = 2;\n  OrderStatus status = 3;\n}\nmessage OrderItem { string sku = 1; int32 qty = 2; }\nenum OrderStatus { ORDER_STATUS_UNKNOWN = 0; PAID = 1; }"
  },
  {
    slug: "sql-orders-er",
    category: "schema",
    tool: "sql-to-er-diagram",
    title: "SQL orders ER diagram",
    description: "CREATE TABLE statements for previewing an order relationship diagram.",
    source: "CREATE TABLE users (id INT PRIMARY KEY, email TEXT);\nCREATE TABLE orders (id INT PRIMARY KEY, user_id INT REFERENCES users(id), total DECIMAL);\nCREATE TABLE order_items (id INT PRIMARY KEY, order_id INT REFERENCES orders(id), sku TEXT, qty INT);"
  },
  {
    slug: "docker-compose-web-api",
    category: "devops",
    tool: "docker-compose-diagram",
    title: "Docker Compose web and API",
    description: "A service topology template for Docker Compose architecture docs.",
    source: "services:\n  web:\n    image: example/web:1.0\n    depends_on: [api]\n  api:\n    image: example/api:1.0\n    depends_on: [db, redis]\n  db:\n    image: postgres:16\n  redis:\n    image: redis:7"
  },
  {
    slug: "kubernetes-service",
    category: "devops",
    tool: "kubernetes-manifest-visualizer",
    title: "Kubernetes service manifest",
    description: "A small Kubernetes manifest for configuration review.",
    source: "apiVersion: v1\nkind: Service\nmetadata:\n  name: diagram-preview\nspec:\n  selector:\n    app: diagram-preview\n  ports:\n    - port: 80\n      targetPort: 3000"
  },
  {
    slug: "oauth2-authorization-code-sequence",
    category: "mermaid",
    tool: "mermaid-preview",
    title: "OAuth 2.0 authorization code sequence diagram",
    description: "Standard OAuth 2.0 authorization code flow with PKCE between browser, app backend, and identity provider.",
    keywords: ["oauth2 sequence diagram", "mermaid oauth2 flow", "authorization code sequence template"],
    source: "sequenceDiagram\n  actor User\n  participant App as Web App\n  participant Auth as Identity Provider\n  participant API as Resource API\n  User->>App: Click Sign In\n  App-->>User: Redirect to /authorize\n  User->>Auth: Authenticate & Consent\n  Auth-->>App: Authorization Code\n  App->>Auth: POST /token (code + verifier)\n  Auth-->>App: Access Token + Refresh Token\n  App->>API: GET /me (Bearer token)\n  API-->>App: 200 User Profile"
  },
  {
    slug: "jwt-authentication-flow",
    category: "mermaid",
    tool: "mermaid-preview",
    title: "JWT authentication and refresh token flow",
    description: "End-to-end JWT login, API verification, token expiration, and refresh token rotation diagram.",
    keywords: ["jwt authentication flow diagram", "jwt sequence diagram mermaid", "refresh token flowchart"],
    source: "sequenceDiagram\n  participant Client\n  participant Gateway as API Gateway\n  participant Auth as Auth Service\n  Client->>Auth: POST /auth/login\n  Auth-->>Client: Access JWT (15m) + Refresh Cookie\n  Client->>Gateway: GET /orders (Bearer JWT)\n  Gateway-->>Client: 200 OK\n  Note over Client,Gateway: Access JWT expires\n  Client->>Auth: POST /auth/refresh\n  Auth-->>Client: New Access JWT"
  },
  {
    slug: "stripe-webhook-payment-sequence",
    category: "api",
    tool: "mermaid-preview",
    title: "Stripe Checkout and webhook fulfillment sequence",
    description: "Asynchronous payment verification using Stripe Checkout sessions and idempotent webhook handlers.",
    keywords: ["stripe webhook sequence diagram", "payment flow diagram mermaid", "checkout fulfillment diagram"],
    source: "sequenceDiagram\n  participant User\n  participant App\n  participant Stripe\n  participant Webhook as Webhook Worker\n  participant DB as Database\n  User->>App: Start Checkout\n  App->>Stripe: Create Checkout Session\n  Stripe-->>User: Hosted Payment Page\n  User->>Stripe: Complete Payment\n  Stripe->>Webhook: POST checkout.session.completed\n  Webhook->>DB: Mark Order Paid (Idempotent)\n  Webhook-->>Stripe: 200 OK"
  },
  {
    slug: "microservices-architecture-flowchart",
    category: "mermaid",
    tool: "mermaid-to-drawio",
    title: "Microservices architecture flowchart",
    description: "API gateway, auth, order, inventory, and event bus topology ready for Mermaid preview or draw.io conversion.",
    keywords: ["microservices architecture diagram", "mermaid microservices template", "system architecture flowchart"],
    source: "flowchart LR\n  Client[Web & Mobile] --> GW[API Gateway]\n  GW --> Auth[Auth Service]\n  GW --> Orders[Order Service]\n  GW --> Catalog[Catalog Service]\n  Orders --> Bus[(Kafka Event Bus)]\n  Bus --> Inventory[Inventory Worker]\n  Bus --> Notify[Notification Worker]\n  Orders --> OrderDB[(PostgreSQL)]"
  },
  {
    slug: "rag-ai-pipeline-architecture",
    category: "mermaid",
    tool: "mermaid-to-png",
    title: "RAG AI pipeline architecture diagram",
    description: "Retrieval-Augmented Generation workflow covering document chunking, embeddings, vector search, and LLM synthesis.",
    keywords: ["rag architecture diagram", "llm rag pipeline mermaid", "ai retrieval workflow diagram"],
    source: "flowchart LR\n  Docs[Source Docs] --> Chunk[Chunker]\n  Chunk --> Embed[Embedding Model]\n  Embed --> VectorDB[(Vector Store)]\n  Query[User Prompt] --> QEmbed[Query Embedding]\n  QEmbed --> VectorDB\n  VectorDB --> Context[Top-K Context]\n  Context --> LLM[LLM Generator]\n  Query --> LLM\n  LLM --> Answer[Grounded Response]"
  },
  {
    slug: "aws-three-tier-web-architecture",
    category: "devops",
    tool: "mermaid-to-drawio",
    title: "AWS three-tier web architecture diagram",
    description: "CloudFront, ALB, auto-scaled ECS containers, Redis cache, and Multi-AZ RDS architecture template.",
    keywords: ["aws architecture diagram mermaid", "three tier architecture template", "cloud architecture flowchart"],
    source: "flowchart TD\n  Users[Users] --> CF[CloudFront CDN]\n  CF --> ALB[Application Load Balancer]\n  ALB --> App1[ECS Service AZ-1]\n  ALB --> App2[ECS Service AZ-2]\n  App1 --> Cache[(ElastiCache Redis)]\n  App2 --> Cache\n  App1 --> RDS[(RDS Primary)]\n  RDS --> Replica[(RDS Standby)]"
  },
  {
    slug: "saas-multi-tenant-er-diagram",
    category: "schema",
    tool: "mermaid-er-diagram",
    title: "SaaS multi-tenant database ER diagram",
    description: "Organizations, users, memberships, subscriptions, and projects modeled in Mermaid erDiagram syntax.",
    keywords: ["saas er diagram", "multi tenant database schema", "mermaid er diagram template"],
    source: "erDiagram\n  ORGANIZATION ||--|{ MEMBERSHIP : contains\n  USER ||--o{ MEMBERSHIP : joins\n  ORGANIZATION ||--o{ SUBSCRIPTION : bills\n  ORGANIZATION ||--o{ PROJECT : owns\n  ORGANIZATION {\n    uuid id PK\n    string slug UK\n    string name\n  }\n  USER {\n    uuid id PK\n    string email UK\n  }\n  MEMBERSHIP {\n    uuid id PK\n    uuid org_id FK\n    uuid user_id FK\n    string role\n  }\n  SUBSCRIPTION {\n    uuid id PK\n    uuid org_id FK\n    string plan\n    string status\n  }"
  },
  {
    slug: "rbac-permissions-er-diagram",
    category: "schema",
    tool: "mermaid-er-diagram",
    title: "RBAC roles and permissions ER diagram",
    description: "Role-based access control database model connecting users, roles, and granular resource permissions.",
    keywords: ["rbac er diagram", "roles permissions database schema", "mermaid erd rbac"],
    source: "erDiagram\n  USER }o--o{ ROLE : assigned_to\n  ROLE }o--o{ PERMISSION : grants\n  USER {\n    uuid id PK\n    string email UK\n  }\n  ROLE {\n    uuid id PK\n    string name UK\n  }\n  PERMISSION {\n    uuid id PK\n    string resource\n    string action\n  }"
  },
  {
    slug: "software-release-gantt-chart",
    category: "mermaid",
    tool: "mermaid-gantt-chart",
    title: "Software release Gantt chart template",
    description: "Multi-phase software delivery timeline with spec, backend, frontend, QA critical path, and launch milestone.",
    keywords: ["mermaid gantt chart template", "software release gantt", "project timeline mermaid"],
    source: "gantt\n  title Software Release Plan\n  dateFormat YYYY-MM-DD\n  excludes weekends\n  section Planning\n  Product Spec        :done, spec, 2026-07-01, 4d\n  Architecture RFC    :done, rfc, after spec, 3d\n  section Build\n  Backend API         :active, api, after rfc, 8d\n  Frontend UI         :ui, after rfc, 7d\n  section Launch\n  QA & Regression     :crit, qa, after api, 4d\n  Production Launch   :milestone, m1, after qa, 1d"
  },
  {
    slug: "cicd-deployment-pipeline-flowchart",
    category: "devops",
    tool: "mermaid-to-svg",
    title: "CI/CD deployment pipeline flowchart",
    description: "Pull request validation, container build, staging smoke test, and production canary rollout diagram.",
    keywords: ["ci cd pipeline diagram", "github actions flowchart mermaid", "deployment workflow diagram"],
    source: "flowchart LR\n  PR[Pull Request] --> Checks[Lint + Unit Tests]\n  Checks --> Build[Build Docker Image]\n  Build --> Stage[Deploy Staging]\n  Stage --> E2E[Playwright E2E]\n  E2E --> Approve{Manual Gate}\n  Approve -->|Approved| Canary[10% Canary Prod]\n  Canary --> Full[100% Production]"
  },
  {
    slug: "order-state-machine-diagram",
    category: "mermaid",
    tool: "mermaid-preview",
    title: "Order lifecycle state machine diagram",
    description: "Mermaid stateDiagram-v2 template modeling draft, pending payment, paid, shipped, delivered, and refunded states.",
    keywords: ["mermaid state diagram template", "order state machine diagram", "stateDiagram-v2 example"],
    source: "stateDiagram-v2\n  [*] --> Draft\n  Draft --> PendingPayment : checkout\n  PendingPayment --> Paid : webhook_paid\n  PendingPayment --> Cancelled : timeout\n  Paid --> Shipped : dispatch\n  Shipped --> Delivered : confirm\n  Paid --> Refunded : refund\n  Delivered --> [*]"
  },
  {
    slug: "plantuml-microservices-sequence",
    category: "drawio",
    tool: "plantuml-to-svg",
    title: "PlantUML order checkout sequence diagram",
    description: "PlantUML sequence diagram template for order creation, payment capture, and inventory reservation.",
    keywords: ["plantuml sequence diagram template", "plantuml checkout example", "puml to svg example"],
    source: "@startuml\nactor Customer\nparticipant Web\nparticipant OrderAPI\nparticipant Payment\nparticipant Inventory\nCustomer -> Web: Place Order\nWeb -> OrderAPI: POST /orders\nOrderAPI -> Inventory: Reserve Stock\nInventory --> OrderAPI: Reserved\nOrderAPI -> Payment: Capture Charge\nPayment --> OrderAPI: Captured\nOrderAPI --> Web: 201 Created\n@enduml"
  }
];

export function getTemplate(slug: string) {
  return templates.find((template) => template.slug === slug);
}

export function getLocalizedTemplates(locale: string) {
  return templates.map((template) => ({...template, ...template.translations?.[locale]}));
}

export function getLocalizedTemplate(slug: string, locale: string) {
  const template = getTemplate(slug);
  if (!template) return undefined;
  return {...template, ...template.translations?.[locale]};
}
