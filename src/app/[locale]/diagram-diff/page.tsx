import type {Metadata} from "next";
import {setRequestLocale} from "next-intl/server";
import {DiagramDiffWorkspace} from "@/components/suites/DiagramDiffWorkspace";
import {type Locale} from "@/config/locales";
import {templateIndexableLocales} from "@/config/seo-focus";
import {Link} from "@/i18n/navigation";
import {absoluteUrl} from "@/lib/paths";
import {breadcrumbJsonLd, buildMetadata, faqJsonLd} from "@/lib/seo";

type Props = {params: Promise<{locale: Locale}>};

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {locale} = await params;
  const zh = locale.startsWith("zh");
  const ru = locale === "ru";
  return buildMetadata({
    locale,
    path: `/${locale}/diagram-diff`,
    pageLocales: ["en", "zh-CN", "ru"],
    title: zh
      ? "可视化图表 Diff 对比与 PR 评审工具 - Mermaid / PlantUML / SQL | DiagramPreview"
      : ru
        ? "Визуальный Diff диаграмм онлайн — сравнение Mermaid, PlantUML и SQL | DiagramPreview"
        : "Visual Diagram Diff & PR Review Tool - Mermaid, PlantUML & SQL | DiagramPreview",
    description: zh
      ? "免费在线对比两个版本的 Mermaid、PlantUML 或 SQL 数据库表结构，自动识别新增/删除节点与调用连线，并一键复制 GitHub PR 评审 Markdown 摘要。"
      : ru
        ? "Сравнивайте две версии диаграмм Mermaid, PlantUML или SQL DDL бок о бок, находите добавленные/удалённые узлы и копируйте сводку для PR."
        : "Compare Before and After versions of Mermaid, PlantUML, or SQL DDL diagrams side-by-side. Detect added or removed nodes and edges and copy a PR review Markdown summary.",
    keywords: zh
      ? ["mermaid diff", "架构图对比", "图表版本差异", "sql 表结构对比", "pr 架构评审"]
      : ru
        ? ["mermaid diff онлайн", "сравнение диаграмм", "сравнение sql схем", "plantuml diff"]
        : ["mermaid diff", "diagram diff online", "compare mermaid diagrams", "sql schema diff er diagram", "architecture pr review"]
  });
}

export default async function DiagramDiffPage({params}: Props) {
  const {locale} = await params;
  setRequestLocale(locale);
  const zh = locale.startsWith("zh");
  const ru = locale === "ru";
  const title = zh
    ? "可视化图表 Diff 与 PR 评审工具"
    : ru
      ? "Визуальный Diff диаграмм и ревью Pull Request"
      : "Visual Diagram Diff & PR Review";
  const eyebrow = zh ? "体系化评审套件" : ru ? "Инструмент ревью диаграмм" : "Diagram Review Suite";
  const subtitle = zh
    ? "并排粘贴 main 分支与 PR 分支的 Mermaid、PlantUML 或 SQL 源码，直观高亮新增/删除的节点、表与调用连线，一键复制 PR Review Markdown 评论。"
    : ru
      ? "Вставьте версии «До» (main) и «После» (PR) для Mermaid, PlantUML или SQL DDL бок о бок: инструмент автоматически выделит добавленные и удалённые узлы, таблицы и связи, а также сформирует готовую Markdown-сводку для Pull Request."
      : "Paste Before (main) and After (PR) Mermaid, PlantUML, or SQL source side-by-side to inspect added or removed nodes, tables, and relationships, then copy a PR review Markdown summary.";

  const howToSteps = zh
    ? [
        "在左侧粘贴变更前（如 main 分支）的 Mermaid、PlantUML、Draw.io XML 或 SQL 建表语句。",
        "在右侧粘贴变更后（如当前 PR 分支）的最新源码，工具会自动识别结构变化并高亮新增与删除项。",
        "在下方并排核对渲染后的图形差异，确认架构链路、表关系与字段改动符合预期。",
        "点击顶部“复制 PR Review Markdown 摘要”，将结构化变更清单直接粘贴到 GitHub 或 GitLab PR 评论中。"
      ]
    : ru
      ? [
          "Вставьте исходный код версии «До» (например, из ветки main) в формате Mermaid, PlantUML, Draw.io XML или SQL CREATE TABLE в левую панель.",
          "Вставьте обновлённый код версии «После» (из вашей ветки Pull Request) в правую панель — структурный анализатор мгновенно выделит добавленные и удалённые элементы.",
          "Сравните оба отрендеренных графа рядом, чтобы проверить новые сервисы, изменённые связи и переименованные таблицы до слияния ветки.",
          "Нажмите «Копировать PR Review Markdown» на панели инструментов, чтобы вставить структурированный отчёт об изменениях прямо в комментарий GitHub или GitLab."
        ]
      : [
          "Paste the baseline diagram (for example from your main branch) in Mermaid, PlantUML, Draw.io XML, or SQL CREATE TABLE syntax into the Before editor.",
          "Paste the updated PR version into the After editor so the structural parser highlights every added or removed node, table, and relationship.",
          "Review both rendered diagrams side-by-side to verify service flows, schema constraints, and naming changes before approving the pull request.",
          "Click Copy PR review Markdown in the toolbar to paste a clean, scannable architecture changelog directly into GitHub or GitLab."
        ];

  const useCases = zh
    ? [
        {
          heading: "架构评审与 RFC 变更核对",
          body: "当微服务拓扑、消息队列或缓存层发生增删时，纯文本 diff 往往难以一眼看出链路影响。可视化并排渲染配合节点级增删统计，让评审者几秒内确认新增依赖与潜在单点。"
        },
        {
          heading: "数据库 SQL DDL 迁移审计",
          body: "在执行线上 Schema 迁移前，将旧版与新版 SQL CREATE TABLE 语句放入对比器，自动渲染 ER 实体关系并列出新增表、删除表及外键连线改动，减少漏评风险。"
        },
        {
          heading: "100% 浏览器本地对比，不上传代码",
          body: "Mermaid、Draw.io XML 与 SQL 差异解析全部在当前浏览器内存中完成，无需登录账号，也不会将内部架构源码保存到第三方服务器。"
        }
      ]
    : ru
      ? [
          {
            heading: "Ревью архитектуры и RFC-документов",
            body: "При добавлении нового микросервиса, очереди сообщений или кэша обычный текстовый git diff плохо показывает влияние на топологию. Совместный просмотр двух схем и список изменённых связей помогают ревьюеру за секунды увидеть новые зависимости."
          },
          {
            heading: "Аудит миграций SQL DDL перед релизом",
            body: "Сравнивайте старую и новую схемы SQL CREATE TABLE перед выкаткой миграций в продакшн: инструмент строит ER-диаграммы обеих версий и показывает добавленные таблицы, удалённые сущности и изменения внешних ключей."
          },
          {
            heading: "Локальная обработка в браузере без регистрации",
            body: "Анализ изменений Mermaid, Draw.io XML и SQL выполняется локально в вашем браузере. Вам не нужно создавать учётную запись или загружать приватные архитектурные схемы на сторонние серверы."
          }
        ]
      : [
          {
            heading: "Architecture & RFC pull request reviews",
            body: "Plain text git diffs rarely make topology changes obvious when a service, queue, or cache node is added. Side-by-side rendering plus entity and edge summaries let reviewers verify dependency shifts in seconds."
          },
          {
            heading: "Pre-release SQL DDL migration audits",
            body: "Compare baseline and updated SQL CREATE TABLE scripts before running production migrations to inspect added tables, dropped entities, and foreign-key relationship changes visually."
          },
          {
            heading: "Browser-local diffing with zero signup",
            body: "Structural diffing for Mermaid, Draw.io XML, and SQL runs locally in your browser without requiring an account or storing private architecture diagrams on remote servers."
          }
        ];

  const faq = zh
    ? [
        {question: "图表 Diff 工具支持哪些格式对比？", answer: "支持 Mermaid（流程图、时序图、ER 图、状态图、类图）、PlantUML、Draw.io XML 与 SQL CREATE TABLE 建表语句的结构级对比与并排渲染。"},
        {question: "如何把架构变更摘要贴进 GitHub / GitLab PR？", answer: "点击顶部“复制 PR Review Markdown 摘要”按钮，即可一键生成包含新增/删除节点与连线明细的 Markdown 评论。"},
        {question: "对比过程会上传我的架构源码吗？", answer: "Mermaid、Draw.io XML 与 SQL 结构对比全部在浏览器本地完成，不会向服务器保存你的源码。"}
      ]
    : ru
      ? [
          {question: "Какие форматы диаграмм поддерживает визуальный Diff?", answer: "Инструмент поддерживает структурное сравнение и параллельный рендеринг для Mermaid (блок-схемы, диаграммы последовательностей, ER, классы, состояния), PlantUML, Draw.io XML и SQL CREATE TABLE."},
          {question: "Как вставить сводку изменений архитектуры в GitHub или GitLab PR?", answer: "Нажмите кнопку копирования PR Review Markdown на панели инструментов — в буфер обмена скопируется аккуратный список добавленных и удалённых узлов и связей."},
          {question: "Передаются ли исходники диаграмм на сервер?", answer: "Парсинг и сравнение Mermaid, Draw.io XML и SQL выполняются локально в браузере без регистрации и без сохранения ваших данных на сервере."}
        ]
      : [
          {question: "Which diagram formats can I diff side-by-side?", answer: "Diagram Diff compares Mermaid (flowchart, sequence, ER, class, state), PlantUML, Draw.io XML, and SQL CREATE TABLE schemas structurally and renders both versions side-by-side."},
          {question: "How do I share the architecture diff in a GitHub PR?", answer: "Click Copy PR review Markdown in the toolbar to copy a structured summary listing added and removed entities and relationships."},
          {question: "Is my diagram source uploaded during comparison?", answer: "Mermaid, Draw.io XML, and SQL structural diffing run locally in your browser without signup or server-side storage."}
        ];

  const breadcrumbLd = breadcrumbJsonLd([
    {name: "DiagramPreview", url: absoluteUrl(`/${locale}`)},
    {name: title, url: absoluteUrl(`/${locale}/diagram-diff`)}
  ]);
  const faqLd = faqJsonLd(faq);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(breadcrumbLd)}} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(faqLd)}} />
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-primary">{eyebrow}</p>
          <h1 className="mt-2 text-3xl font-bold text-ink sm:text-4xl">{title}</h1>
          <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">{subtitle}</p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold">
            <Link href="/studio" className="rounded-md bg-blue-50 px-3 py-1.5 text-primary hover:bg-blue-100">
              {zh ? "前往多图项目工作台 (Studio) →" : ru ? "Открыть Multi-Diagram Studio →" : "Open Multi-Diagram Studio →"}
            </Link>
            <Link href="/batch-converter" className="rounded-md bg-slate-100 px-3 py-1.5 text-slate-700 hover:bg-slate-200">
              {zh ? "前往批量迁移工作台 →" : ru ? "Открыть пакетный конвертер →" : "Open Batch Converter →"}
            </Link>
          </div>
        </div>
      </section>
      <DiagramDiffWorkspace locale={locale} />
      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-ink">
            {zh ? "如何使用图表 Diff 评审工具" : ru ? "Как сравнивать диаграммы перед слиянием PR" : "How to review diagram changes"}
          </h2>
          <ol className="mt-4 grid gap-3 text-sm leading-6 text-slate-600">
            {howToSteps.map((step, index) => (
              <li key={step} className="flex gap-3">
                <span className="flex h-6 w-6 flex-none items-center justify-center rounded-md bg-blue-50 text-xs font-bold text-primary">
                  {index + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-ink">
            {zh ? "常见问题" : ru ? "Часто задаваемые вопросы" : "Frequently asked questions"}
          </h2>
          <div className="mt-4 grid gap-4">
            {faq.map((item) => (
              <div key={item.question}>
                <h3 className="text-sm font-semibold text-ink">{item.question}</h3>
                <p className="mt-1 text-sm leading-6 text-slate-600">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-3 lg:col-span-2">
          {useCases.map((item) => (
            <div key={item.heading} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="text-base font-bold text-ink">{item.heading}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{item.body}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
