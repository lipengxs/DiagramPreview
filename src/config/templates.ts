import type {ToolSlug} from "./tools";
import {designSpecSources} from "./design-spec-template";
import {designSpecMessages} from "./design-spec-messages";
import {zhTemplateCopy} from "./templates-zh";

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
  },
  {
    slug: "redis-cache-aside-flowchart",
    category: "mermaid",
    tool: "mermaid-flowchart-editor",
    title: "Redis cache-aside read pattern flowchart",
    description: "Standard cache-aside read path showing Redis hit, cache miss fallback to PostgreSQL, and TTL backfill.",
    keywords: ["redis cache aside diagram", "caching flowchart mermaid", "cache hit miss flowchart"],
    source: "flowchart LR\n  Req[API Read Request] --> Cache{Redis Cache Hit?}\n  Cache -->|Hit| ReturnHit[Return Cached JSON]\n  Cache -->|Miss| DB[(Query PostgreSQL)]\n  DB --> Fill[SET key with TTL]\n  Fill --> ReturnMiss[Return Fresh Data]"
  },
  {
    slug: "api-rate-limiter-flowchart",
    category: "api",
    tool: "mermaid-flowchart-editor",
    title: "Token bucket API rate limiter flowchart",
    description: "Gateway rate-limiting flow checking API key quota, returning 429 Retry-After headers, or forwarding upstream.",
    keywords: ["rate limiter architecture diagram", "api rate limiting flowchart", "429 retry after diagram"],
    source: "flowchart TD\n  Req[Incoming API Call] --> Key[Extract API Key / IP]\n  Key --> Bucket{Tokens Available?}\n  Bucket -->|No| Reject[429 Too Many Requests + Retry-After]\n  Bucket -->|Yes| Decr[Consume Token in Redis]\n  Decr --> Upstream[Forward to Upstream Service]\n  Upstream --> Resp[200 OK + X-RateLimit-Remaining]"
  },
  {
    slug: "websocket-realtime-chat-sequence",
    category: "api",
    tool: "mermaid-sequence-diagram",
    title: "WebSocket real-time chat sequence diagram",
    description: "Bi-directional WebSocket upgrade, Redis Pub/Sub fanout, and multi-instance message delivery sequence.",
    keywords: ["websocket sequence diagram", "realtime chat architecture mermaid", "redis pubsub sequence"],
    source: "sequenceDiagram\n  participant ClientA as Client A\n  participant WS1 as WS Server 1\n  participant Redis as Redis Pub/Sub\n  participant WS2 as WS Server 2\n  participant ClientB as Client B\n  ClientA->>WS1: Send chat message\n  WS1->>Redis: PUBLISH room:42\n  Redis-->>WS2: Deliver event\n  WS2-->>ClientB: Push WebSocket frame"
  },
  {
    slug: "saml-sso-enterprise-login-sequence",
    category: "api",
    tool: "mermaid-sequence-diagram",
    title: "Enterprise SAML 2.0 SSO login sequence diagram",
    description: "SP-initiated SAML 2.0 single sign-on flow between browser, SaaS service provider, and corporate Okta/Azure IdP.",
    keywords: ["saml sso sequence diagram", "enterprise sso flow mermaid", "saml 2.0 authentication diagram"],
    source: "sequenceDiagram\n  actor Employee\n  participant SP as SaaS App (SP)\n  participant IdP as Okta / Azure AD\n  Employee->>SP: Open app.example.com\n  SP-->>Employee: Redirect with SAML AuthnRequest\n  Employee->>IdP: Corporate Login + MFA\n  IdP-->>Employee: Signed SAML Assertion\n  Employee->>SP: POST /sso/acs (Assertion)\n  SP-->>Employee: Set Session Cookie & Redirect"
  },
  {
    slug: "cqrs-event-sourcing-architecture",
    category: "mermaid",
    tool: "mermaid-to-drawio",
    title: "CQRS and event sourcing architecture diagram",
    description: "Command API writing to an append-only event store while projectors update read-optimized query views.",
    keywords: ["cqrs architecture diagram", "event sourcing mermaid", "cqrs event store flowchart"],
    source: "flowchart LR\n  Client[Client App] -->|Commands| CmdAPI[Command Service]\n  CmdAPI --> EventStore[(Event Store)]\n  EventStore --> Bus[(Event Stream)]\n  Bus --> Proj[Read Projector]\n  Proj --> ReadDB[(Read View DB)]\n  Client -->|Queries| QueryAPI[Query Service]\n  QueryAPI --> ReadDB"
  },
  {
    slug: "graphql-federation-architecture",
    category: "api",
    tool: "mermaid-to-svg",
    title: "GraphQL federation supergraph architecture",
    description: "Client queries routed through an Apollo Federation gateway to Users, Products, and Orders subgraphs.",
    keywords: ["graphql federation diagram", "supergraph architecture mermaid", "apollo router flowchart"],
    source: "flowchart TD\n  Web[Web Client] --> Router[GraphQL Federation Router]\n  Mobile[Mobile App] --> Router\n  Router --> Users[Users Subgraph]\n  Router --> Products[Products Subgraph]\n  Router --> Orders[Orders Subgraph]\n  Orders --> OrderDB[(Orders DB)]"
  },
  {
    slug: "nextjs-edge-ssr-request-flow",
    category: "mermaid",
    tool: "mermaid-flowchart-editor",
    title: "Next.js Edge middleware and SSR request flow",
    description: "Incoming HTTP request passing through CDN cache, Edge middleware locale routing, and server-side rendering.",
    keywords: ["nextjs architecture diagram", "ssr request flow mermaid", "edge middleware flowchart"],
    source: "flowchart LR\n  Browser --> CDN{Edge Cache Hit?}\n  CDN -->|Hit| Fast[Serve Cached HTML]\n  CDN -->|Miss| MW[Edge Middleware]\n  MW --> SSR[Next.js Server Render]\n  SSR --> API[Backend Data API]\n  API --> SSR\n  SSR --> Browser"
  },
  {
    slug: "postgresql-primary-replica-topology",
    category: "devops",
    tool: "mermaid-to-png",
    title: "PostgreSQL primary-replica read scaling diagram",
    description: "Write traffic routed to PostgreSQL primary with streaming WAL replication to read replicas.",
    keywords: ["postgresql replication diagram", "primary replica architecture mermaid", "database read scaling diagram"],
    source: "flowchart LR\n  App[App Servers] -->|Writes| Primary[(PostgreSQL Primary)]\n  App -->|Reads| Pool[PgBouncer Read Pool]\n  Primary -.->|WAL Stream| R1[(Read Replica 1)]\n  Primary -.->|WAL Stream| R2[(Read Replica 2)]\n  Pool --> R1\n  Pool --> R2"
  },
  {
    slug: "kafka-consumer-group-topology",
    category: "devops",
    tool: "mermaid-to-svg",
    title: "Kafka topic partitions and consumer group diagram",
    description: "Event producers publishing to partitioned Kafka topics consumed in parallel by scaled consumer groups.",
    keywords: ["kafka architecture diagram", "kafka consumer group mermaid", "event streaming topology"],
    source: "flowchart LR\n  P1[Order API] --> T[(Topic: orders / 3 partitions)]\n  P2[Checkout API] --> T\n  T --> C1[Billing Consumer 1]\n  T --> C2[Billing Consumer 2]\n  T --> A1[Analytics Consumer]"
  },
  {
    slug: "kubernetes-ingress-traffic-topology",
    category: "devops",
    tool: "mermaid-to-drawio",
    title: "Kubernetes Ingress to Service and Pod topology",
    description: "External HTTPS traffic routed through Ingress Controller, ClusterIP Services, and scaled application Pods.",
    keywords: ["kubernetes ingress diagram", "k8s traffic flow mermaid", "kubernetes service pod diagram"],
    source: "flowchart LR\n  Internet((HTTPS)) --> Ingress[NGINX Ingress Controller]\n  Ingress -->|/api| ApiSvc[API Service]\n  Ingress -->|/| WebSvc[Web Service]\n  ApiSvc --> ApiPod1[API Pod 1]\n  ApiSvc --> ApiPod2[API Pod 2]\n  WebSvc --> WebPod1[Web Pod 1]"
  },
  {
    slug: "ddd-order-aggregate-class-diagram",
    category: "schema",
    tool: "mermaid-class-diagram",
    title: "DDD Order aggregate UML class diagram",
    description: "Domain-Driven Design class diagram modeling Order aggregate root, Money value object, and OrderLine entities.",
    keywords: ["ddd class diagram mermaid", "uml order aggregate diagram", "mermaid classDiagram example"],
    source: "classDiagram\n  class Order {\n    +OrderId id\n    +OrderStatus status\n    +addLine(sku, qty, price)\n    +submit()\n  }\n  class OrderLine {\n    +String sku\n    +Int quantity\n    +Money unitPrice\n  }\n  class Money {\n    +Decimal amount\n    +String currency\n  }\n  Order \"1\" *-- \"1..*\" OrderLine\n  OrderLine --> Money"
  },
  {
    slug: "support-ticket-state-machine",
    category: "mermaid",
    tool: "mermaid-state-diagram",
    title: "Customer support ticket state machine diagram",
    description: "Mermaid stateDiagram-v2 lifecycle covering open, triaged, waiting on customer, resolved, reopened, and closed states.",
    keywords: ["ticket state machine diagram", "support workflow stateDiagram-v2", "mermaid state diagram example"],
    source: "stateDiagram-v2\n  [*] --> Open\n  Open --> InProgress : assign_agent\n  InProgress --> WaitingCustomer : request_details\n  WaitingCustomer --> InProgress : customer_reply\n  InProgress --> Resolved : publish_fix\n  Resolved --> Open : reopen\n  Resolved --> Closed : auto_close_7d\n  Closed --> [*]"
  },
  {
    slug: "blog-cms-database-er-diagram",
    category: "schema",
    tool: "mermaid-er-diagram",
    title: "Blog and CMS database ER diagram",
    description: "Users, posts, categories, tags, and comments modeled with primary and foreign keys in Mermaid erDiagram.",
    keywords: ["blog er diagram", "cms database schema mermaid", "mermaid erDiagram blog"],
    source: "erDiagram\n  USER ||--o{ POST : writes\n  POST ||--o{ COMMENT : receives\n  POST }o--o{ TAG : tagged_with\n  USER { uuid id PK\n string email UK }\n  POST { uuid id PK\n uuid author_id FK\n string slug UK }\n  COMMENT { uuid id PK\n uuid post_id FK\n text body }\n  TAG { uuid id PK\n string name UK }"
  },
  {
    slug: "database-migration-gantt-chart",
    category: "devops",
    tool: "mermaid-gantt-chart",
    title: "Zero-downtime database migration Gantt chart",
    description: "Phased database cutover schedule covering dual-write rollout, backfill, shadow read validation, and switchover.",
    keywords: ["database migration gantt chart", "cutover timeline mermaid", "mermaid gantt migration"],
    source: "gantt\n  title Zero-Downtime DB Migration\n  dateFormat YYYY-MM-DD\n  excludes weekends\n  section Prepare\n  Dual-Write Layer :done, d1, 2026-08-03, 4d\n  Backfill Worker  :active, d2, after d1, 6d\n  section Cutover\n  Shadow Read Diff :d3, after d2, 3d\n  Primary Switch   :crit, milestone, m1, after d3, 1d"
  },
  {
    slug: "plantuml-domain-class-diagram",
    category: "drawio",
    tool: "plantuml-to-svg",
    title: "PlantUML billing domain class diagram",
    description: "PlantUML class model for Customer, Subscription, Invoice, and Payment entities ready for SVG or draw.io export.",
    keywords: ["plantuml class diagram template", "billing uml class diagram", "puml class diagram example"],
    source: "@startuml\nclass Customer {\n  +id: UUID\n  +email: String\n}\nclass Subscription {\n  +plan: String\n  +status: String\n}\nclass Invoice {\n  +amount: Decimal\n  +paidAt: Timestamp\n}\nCustomer \"1\" --> \"0..*\" Subscription\nSubscription \"1\" --> \"0..*\" Invoice\n@enduml"
  }
];

export function getTemplate(slug: string) {
  return templates.find((template) => template.slug === slug);
}

export function getLocalizedTemplates(locale: string) {
  return templates.map((template) => localizeTemplate(template, locale));
}

export function getLocalizedTemplate(slug: string, locale: string) {
  const template = getTemplate(slug);
  if (!template) return undefined;
  return localizeTemplate(template, locale);
}

function localizeTemplate(template: TemplateConfig, locale: string): TemplateConfig {
  const translated = template.translations?.[locale];
  if (translated) {
    return {...template, ...translated};
  }
  if (locale.startsWith("zh") && zhTemplateCopy[template.slug]) {
    return {...template, ...zhTemplateCopy[template.slug]};
  }
  return template;
}
