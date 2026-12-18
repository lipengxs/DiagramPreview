export type LocalizedTemplateCopy = {
  title: string;
  description: string;
  keywords?: string[];
};

export const zhTemplateCopy: Record<string, LocalizedTemplateCopy> = {
  "readme-service-flow": {
    title: "README 服务调用流程图模板",
    description: "适合项目 README 与架构说明的紧凑型服务调用 Mermaid 流程图模板。",
    keywords: ["readme 流程图模板", "mermaid 服务架构图", "项目文档流程图"]
  },
  "incident-sequence": {
    title: "故障复盘时序图模板",
    description: "用于线上故障复盘、超时分析与恢复时间线的 Mermaid 时序图模板。",
    keywords: ["故障复盘时序图", "mermaid 时序图模板", "线上排障流程图"]
  },
  "text-to-mermaid-architecture-prompt": {
    title: "文本生成 Mermaid 架构图提示词模板",
    description: "用自然语言描述系统交互，一键生成可预览 Mermaid 架构图的标准提示词示例。",
    keywords: ["ai 生成 mermaid 提示词", "文本转架构图模板", "text to mermaid 示例"]
  },
  "minimal-drawio-xml": {
    title: "极简 draw.io XML 模板",
    description: "用于验证 draw.io 在线预览、页面解析与导出的最小 diagrams.net XML 文件模板。",
    keywords: ["drawio xml 模板", "diagrams.net 示例文件", "drawio 预览测试"]
  },
  "plantuml-to-drawio-login": {
    title: "PlantUML 登录流程转 draw.io 模板",
    description: "将 PlantUML 登录认证时序图一键转换为可编辑 draw.io 文件的标准示例。",
    keywords: ["plantuml 转 drawio 模板", "登录时序图 plantuml", "可编辑流程图模板"]
  },
  "openapi-checkout-flow": {
    title: "OpenAPI 结账接口时序模板",
    description: "聚焦结账创建与状态查询的 OpenAPI YAML 示例，可直接生成接口调用时序图。",
    keywords: ["openapi 时序图模板", "swagger 接口流程图", "结账 api 文档示例"]
  },
  "postman-request-order": {
    title: "Postman 接口请求顺序模板",
    description: "用于核对登录与下单接口先后调用顺序的 Postman Collection JSON 模板。",
    keywords: ["postman 转时序图模板", "api 请求顺序图", "postman 集合可视化"]
  },
  "json-schema-plan": {
    title: "JSON Schema 套餐契约模板",
    description: "包含必填字段、枚举值与扩展元数据的 JSON Schema 请求契约可视化模板。",
    keywords: ["json schema 可视化模板", "api 数据契约示例", "json schema 树状图"]
  },
  "protobuf-order-schema": {
    title: "Protobuf 订单协议模板",
    description: "包含 repeated 嵌套引用与枚举定义的 Protobuf proto3 订单结构可视化模板。",
    keywords: ["protobuf 可视化模板", "proto3 结构图", "grpc 接口模型示例"]
  },
  "sql-orders-er": {
    title: "SQL 订单数据库 ER 图模板",
    description: "包含用户、订单与订单明细外键关系的 CREATE TABLE SQL 建表 ER 图模板。",
    keywords: ["sql 转 er 图模板", "订单表结构 er 图", "数据库建模示例"]
  },
  "docker-compose-web-api": {
    title: "Docker Compose Web 与 API 拓扑模板",
    description: "展示 Web、API、PostgreSQL 与 Redis 服务依赖关系的 Docker Compose 架构图模板。",
    keywords: ["docker compose 架构图模板", "容器服务依赖图", "docker 可视化示例"]
  },
  "kubernetes-service": {
    title: "Kubernetes Service 清单模板",
    description: "用于配置评审与端口映射核对的轻量 Kubernetes Service YAML 可视化模板。",
    keywords: ["kubernetes yaml 可视化", "k8s service 模板", "k8s 配置图示例"]
  },
  "oauth2-authorization-code-sequence": {
    title: "OAuth 2.0 授权码模式时序图模板",
    description: "涵盖浏览器、应用后端、身份认证中心与资源 API 的标准 OAuth 2.0 + PKCE 登录时序图。",
    keywords: ["oauth2 时序图模板", "mermaid oauth2 流程图", "授权码模式时序图"]
  },
  "jwt-authentication-flow": {
    title: "JWT 认证与刷新令牌时序图模板",
    description: "完整展示 JWT 登录签发、接口鉴权、令牌过期与 Refresh Token 轮换流程。",
    keywords: ["jwt 认证流程图", "refresh token 时序图", "mermaid 鉴权模板"]
  },
  "stripe-webhook-payment-sequence": {
    title: "Stripe 支付与异步 Webhook 履约时序图",
    description: "展示支付下单、托管收银台回调与幂等 Webhook 入库的标准支付架构时序图。",
    keywords: ["支付 webhook 时序图", "stripe 支付流程图", "幂等回调架构图"]
  },
  "microservices-architecture-flowchart": {
    title: "微服务系统架构流程图模板",
    description: "涵盖 API 网关、认证、订单、商品与 Kafka 事件总线的微服务架构 Mermaid 模板，支持转 draw.io。",
    keywords: ["微服务架构图模板", "mermaid 系统架构图", "高并发微服务流程图"]
  },
  "rag-ai-pipeline-architecture": {
    title: "RAG 大模型检索增强架构图模板",
    description: "完整描绘文档切分、向量嵌入、向量库 Top-K 召回与 LLM 生成回答的 RAG 流水线架构图。",
    keywords: ["rag 架构图模板", "大模型 rag 流程图", "ai 检索增强架构图"]
  },
  "aws-three-tier-web-architecture": {
    title: "AWS 三层高可用 Web 架构图模板",
    description: "包含 CloudFront CDN、ALB、多可用区 ECS 容器、Redis 缓存与主备 RDS 的经典云架构图。",
    keywords: ["aws 三层架构图", "高可用云架构模板", "mermaid 云架构图"]
  },
  "saas-multi-tenant-er-diagram": {
    title: "SaaS 多租户数据库 ER 图模板",
    description: "覆盖组织、用户、成员角色、订阅计费与项目的 Mermaid erDiagram 多租户数据模型。",
    keywords: ["saas 多租户 er 图", "多租户数据库设计模板", "mermaid erDiagram 示例"]
  },
  "rbac-permissions-er-diagram": {
    title: "RBAC 角色权限数据库 ER 图模板",
    description: "清晰定义用户、角色与细粒度资源权限多对多关系的 Mermaid ER 图模板。",
    keywords: ["rbac 权限 er 图", "角色权限数据库模型", "权限系统 erDiagram"]
  },
  "software-release-gantt-chart": {
    title: "软件版本发布甘特图模板",
    description: "涵盖需求评审、前后端并行开发、QA 关键路径与上线里程碑的 Mermaid 甘特图模板。",
    keywords: ["mermaid 甘特图模板", "版本发布排期图", "研发项目甘特图"]
  },
  "cicd-deployment-pipeline-flowchart": {
    title: "CI/CD 灰度发布流水线流程图模板",
    description: "展示 PR 校验、Docker 构建、预发 E2E、人工审批与 10% 金丝雀发布的 CI/CD 流程图。",
    keywords: ["ci cd 流水线图模板", "灰度发布流程图", "devops 发布流程图"]
  },
  "order-state-machine-diagram": {
    title: "电商订单生命周期状态机模板",
    description: "使用 Mermaid stateDiagram-v2 建模草稿、待支付、已支付、已发货、已完成与退款状态流转。",
    keywords: ["订单状态机图模板", "mermaid 状态图示例", "stateDiagram-v2 模板"]
  },
  "plantuml-microservices-sequence": {
    title: "PlantUML 订单结账时序图模板",
    description: "涵盖下单、锁库存与支付扣款的 PlantUML 时序图模板，支持导出 SVG 或转 Mermaid。",
    keywords: ["plantuml 时序图模板", "下单扣款时序图", "puml 示例"]
  },
  "redis-cache-aside-flowchart": {
    title: "Redis 旁路缓存（Cache-Aside）流程图模板",
    description: "标准缓存读写模式流程图：命中 Redis 直接返回，未命中回源数据库并写回 TTL 缓存。",
    keywords: ["redis 缓存流程图", "cache aside 模式图", "缓存穿透回源流程图"]
  },
  "api-rate-limiter-flowchart": {
    title: "令牌桶 API 限流流程图模板",
    description: "展示网关提取 API Key、Redis 令牌桶扣减、429 限流返回与放行上游服务的完整流程。",
    keywords: ["api 限流流程图", "令牌桶限流架构图", "网关限流 mermaid"]
  },
  "websocket-realtime-chat-sequence": {
    title: "WebSocket 实时聊天与 Redis 广播时序图",
    description: "多实例 WebSocket 服务通过 Redis Pub/Sub 实现跨节点实时消息推送的时序图模板。",
    keywords: ["websocket 时序图模板", "即时通讯架构图", "redis pubsub 时序图"]
  },
  "saml-sso-enterprise-login-sequence": {
    title: "企业级 SAML 2.0 单点登录（SSO）时序图",
    description: "展示浏览器、SaaS 服务商与 Okta / Azure AD 身份提供商之间的 SP 发起式 SAML 2.0 认证流程。",
    keywords: ["saml sso 时序图", "企业单点登录流程图", "sso 认证架构图"]
  },
  "cqrs-event-sourcing-architecture": {
    title: "CQRS 与事件溯源架构图模板",
    description: "清晰呈现命令服务写入事件存储、事件总线异步投影与读写分离查询服务的 CQRS 架构。",
    keywords: ["cqrs 架构图模板", "事件溯源流程图", "读写分离架构 mermaid"]
  },
  "graphql-federation-architecture": {
    title: "GraphQL Federation 联邦网关架构图模板",
    description: "Web 与移动端请求经由联邦路由聚合 Users、Products、Orders 子图的微服务架构模板。",
    keywords: ["graphql 联邦架构图", "apollo federation 架构", "graphql 网关流程图"]
  },
  "nextjs-edge-ssr-request-flow": {
    title: "Next.js Edge 中间件与 SSR 请求流程图",
    description: "展示浏览器请求经过 CDN 缓存、Edge Middleware 路由与 Next.js 服务端渲染的完整链路。",
    keywords: ["nextjs 架构图模板", "ssr 请求流程图", "edge middleware 流程"]
  },
  "postgresql-primary-replica-topology": {
    title: "PostgreSQL 主从读写分离拓扑图模板",
    description: "展示写请求路由主库、WAL 流式复制到只读副本及 PgBouncer 连接池的数据库高可用拓扑。",
    keywords: ["postgresql 主从架构图", "数据库读写分离拓扑", "wal 复制架构图"]
  },
  "kafka-consumer-group-topology": {
    title: "Kafka 分区与消费者组拓扑图模板",
    description: "展示多生产者写入 Kafka 多分区主题，并由计费与分析消费者组并行消费的事件流拓扑。",
    keywords: ["kafka 架构图模板", "kafka 消费者组拓扑", "消息队列架构图"]
  },
  "kubernetes-ingress-traffic-topology": {
    title: "Kubernetes Ingress 流量转发拓扑图模板",
    description: "外部 HTTPS 流量经 NGINX Ingress 控制器按路径路由至 ClusterIP Service 与后端 Pod。",
    keywords: ["k8s ingress 流量图", "kubernetes 网络拓扑模板", "k8s service pod 架构"]
  },
  "ddd-order-aggregate-class-diagram": {
    title: "DDD 订单聚合根 UML 类图模板",
    description: "使用 Mermaid classDiagram 建模领域驱动设计中的 Order 聚合根、OrderLine 实体与 Money 值对象。",
    keywords: ["ddd 类图模板", "uml 聚合根类图", "mermaid classDiagram 示例"]
  },
  "support-ticket-state-machine": {
    title: "客服工单流转状态机模板",
    description: "覆盖新建、处理中、等待客户反馈、已解决、重新打开与自动关闭的 Mermaid 状态机模板。",
    keywords: ["工单状态机模板", "客服工单流程图", "mermaid 状态机示例"]
  },
  "blog-cms-database-er-diagram": {
    title: "博客与 CMS 内容系统数据库 ER 图模板",
    description: "包含用户、文章、评论与标签多对多关联的标准博客内容管理系统 Mermaid ER 图。",
    keywords: ["博客数据库 er 图", "cms 表结构模板", "mermaid erDiagram 博客"]
  },
  "database-migration-gantt-chart": {
    title: "数据库不停机迁移甘特图模板",
    description: "涵盖双写发布、历史数据回填、影子读校验与主库切换里程碑的迁移排期甘特图。",
    keywords: ["数据库迁移甘特图", "不停机割接排期图", "迁移计划 mermaid"]
  },
  "plantuml-domain-class-diagram": {
    title: "PlantUML 计费领域类图模板",
    description: "建模客户、订阅与账单关系的 PlantUML UML 类图模板，支持一键导出 SVG 或转 Mermaid。",
    keywords: ["plantuml 类图模板", "计费系统 uml 类图", "puml 类图示例"]
  }
};
