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
  const title = zh ? "可视化图表 Diff 与 PR 评审工具" : "Visual Diagram Diff & PR Review";
  const faq = zh
    ? [
        {question: "图表 Diff 工具支持哪些格式对比？", answer: "支持 Mermaid（流程图、时序图、ER 图、状态图、类图）、PlantUML 与 SQL CREATE TABLE 建表语句的结构级对比与并排渲染。"},
        {question: "如何把架构变更摘要贴进 GitHub / GitLab PR？", answer: "点击顶部“复制 PR Review Markdown 摘要”按钮，即可一键生成包含新增/删除节点与连线明细的 Markdown 评论。"}
      ]
    : [
        {question: "Which diagram formats can I diff side-by-side?", answer: "Diagram Diff compares Mermaid (flowchart, sequence, ER, class, state), PlantUML, and SQL CREATE TABLE schemas structurally and renders both versions side-by-side."},
        {question: "How do I share the architecture diff in a GitHub PR?", answer: "Click Copy PR review Markdown in the toolbar to copy a structured summary listing added and removed entities and relationships."}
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
          <p className="text-sm font-semibold text-primary">{zh ? "体系化评审套件" : "Diagram Review Suite"}</p>
          <h1 className="mt-2 text-3xl font-bold text-ink sm:text-4xl">{title}</h1>
          <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">
            {zh
              ? "并排粘贴 main 分支与 PR 分支的 Mermaid、PlantUML 或 SQL 源码，直观高亮新增/删除的节点、表与调用连线，一键复制 PR Review Markdown 评论。"
              : "Paste Before (main) and After (PR) Mermaid, PlantUML, or SQL source side-by-side to inspect added or removed nodes, tables, and relationships, then copy a PR review Markdown summary."}
          </p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold">
            <Link href="/studio" className="rounded-md bg-blue-50 px-3 py-1.5 text-primary hover:bg-blue-100">
              {zh ? "前往多图项目工作台 (Studio) →" : "Open Multi-Diagram Studio →"}
            </Link>
            <Link href="/batch-converter" className="rounded-md bg-slate-100 px-3 py-1.5 text-slate-700 hover:bg-slate-200">
              {zh ? "前往批量迁移工作台 →" : "Open Batch Converter →"}
            </Link>
          </div>
        </div>
      </section>
      <DiagramDiffWorkspace locale={locale} />
    </>
  );
}
