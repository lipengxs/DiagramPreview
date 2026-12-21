import type {Metadata} from "next";
import {setRequestLocale} from "next-intl/server";
import {DiagramStudioWorkspace} from "@/components/suites/DiagramStudioWorkspace";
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
    path: `/${locale}/studio`,
    pageLocales: ["en", "zh-CN", "ru"],
    title: zh
      ? "多图项目工作台 (Diagram Studio) - Mermaid / D2 / SQL / PlantUML 统一管理与打包 | DiagramPreview"
      : ru
        ? "Diagram Studio онлайн — рабочее пространство Mermaid, D2, SQL и PlantUML | DiagramPreview"
        : "Multi-Diagram Studio - Manage Mermaid, D2, SQL & PlantUML Packs | DiagramPreview",
    description: zh
      ? "在一个本地项目工作台里同时维护多张 Mermaid、D2、SQL ER 与 PlantUML 架构图，自动本地持久化并支持一键打包导出整套源码、SVG 与 README.md。"
      : ru
        ? "Создавайте и храните несколько диаграмм Mermaid, D2, SQL ER и PlantUML в одном локальном проекте браузера с экспортом всего пакета в ZIP."
        : "Manage multiple Mermaid, D2, SQL ER, and PlantUML diagrams in one browser-local project workspace. Auto-saved locally with JSON import/export and one-click ZIP pack export.",
    keywords: zh
      ? ["diagram studio", "多图架构工作台", "mermaid 项目管理", "架构图打包导出", "开发者画图工作台"]
      : ru
        ? ["diagram studio онлайн", "mermaid редактор онлайн", "редактор диаграмм архитектура", "plantuml онлайн"]
        : ["diagram studio online", "multi diagram workspace", "mermaid project workspace", "architecture diagram pack", "developer diagram studio"]
  });
}

export default async function StudioPage({params}: Props) {
  const {locale} = await params;
  setRequestLocale(locale);
  const zh = locale.startsWith("zh");
  const title = zh ? "DiagramPreview 多图项目工作台 (Studio)" : "Multi-Diagram Project Studio";
  const faq = zh
    ? [
        {question: "多图项目工作台的数据保存在哪里？", answer: "全部图表标签与源码自动保存在你的浏览器 localStorage 中，无需注册账号，也可随时导出 project.json 备份或分享。"},
        {question: "一键打包导出 ZIP 里包含哪些文件？", answer: "包含 source/ 全部原始源码、svg/ 渲染好的矢量图、project.json 项目配置以及自动生成的 README.md 图表索引文档。"}
      ]
    : [
        {question: "Where are my Studio diagrams stored?", answer: "All tabs and diagram sources are persisted locally in your browser localStorage with no login required, and can be backed up or shared via JSON import/export."},
        {question: "What is included in the ZIP pack export?", answer: "The ZIP archive contains source/ files, rendered svg/ diagrams, project.json, and an auto-generated README.md index ready for your repository."}
      ];

  const breadcrumbLd = breadcrumbJsonLd([
    {name: "DiagramPreview", url: absoluteUrl(`/${locale}`)},
    {name: title, url: absoluteUrl(`/${locale}/studio`)}
  ]);
  const faqLd = faqJsonLd(faq);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(breadcrumbLd)}} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(faqLd)}} />
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-primary">{zh ? "一体化开发者工作台" : "Unified Diagram Workspace"}</p>
          <h1 className="mt-2 text-3xl font-bold text-ink sm:text-4xl">{title}</h1>
          <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">
            {zh
              ? "在一个本地项目里同时管理拓扑图、时序图、数据库 ER 图与 D2 服务图，免登录自动保存，一键打包导出整套源码 + SVG + README.md。"
              : "Author and organize system topology, sequence, database ER, and D2 diagrams inside one local project workspace, then export a complete ZIP pack with sources, SVGs, and a README index."}
          </p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold">
            <Link href="/diagram-diff" className="rounded-md bg-blue-50 px-3 py-1.5 text-primary hover:bg-blue-100">
              {zh ? "前往可视化图表 Diff 评审器 →" : "Open Diagram Diff →"}
            </Link>
            <Link href="/batch-converter" className="rounded-md bg-slate-100 px-3 py-1.5 text-slate-700 hover:bg-slate-200">
              {zh ? "前往批量迁移工作台 →" : "Open Batch Converter →"}
            </Link>
          </div>
        </div>
      </section>
      <DiagramStudioWorkspace locale={locale} />
    </>
  );
}
