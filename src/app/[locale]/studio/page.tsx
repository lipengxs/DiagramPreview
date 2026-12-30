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
  const ru = locale === "ru";
  const title = zh
    ? "DiagramPreview 多图项目工作台 (Studio)"
    : ru
      ? "Diagram Studio — единое рабочее пространство для диаграмм"
      : "Multi-Diagram Project Studio";
  const eyebrow = zh ? "一体化开发者工作台" : ru ? "Единая студия диаграмм" : "Unified Diagram Workspace";
  const subtitle = zh
    ? "在一个本地项目里同时管理拓扑图、时序图、数据库 ER 图与 D2 服务图，免登录自动保存，一键打包导出整套源码 + SVG + README.md。"
    : ru
      ? "Управляйте системной архитектурой, диаграммами последовательностей, ER-схемами баз данных и D2-графами в одном локальном проекте браузера. Изменения сохраняются автоматически, а весь набор экспортируется в ZIP вместе с SVG и README.md."
      : "Author and organize system topology, sequence, database ER, and D2 diagrams inside one local project workspace, then export a complete ZIP pack with sources, SVGs, and a README index.";

  const howToSteps = zh
    ? [
        "在左侧标签栏新增或切换 Mermaid、D2、SQL ER 与 PlantUML 图表标签，按系统模块组织架构文档。",
        "在分屏编辑器中实时编写源码并核对渲染效果，所有修改会自动保存到本地浏览器 localStorage。",
        "使用顶部工具栏导出 project.json 与团队共享项目结构，或直接导入已有 JSON 继续编辑。",
        "点击“打包导出 ZIP”一次性下载全部源码（source/）、矢量图（svg/）与自动生成的 README.md 目录。"
      ]
    : ru
      ? [
          "Создавайте вкладки для Mermaid, D2, SQL ER и PlantUML в одном проекте, разделяя архитектуру по доменам и сервисам.",
          "Редактируйте код в режиме раздельного экрана с мгновенным предпросмотром — все вкладки автоматически сохраняются в локальном хранилище браузера.",
          "Используйте экспорт и импорт project.json, чтобы переносить набор диаграмм между устройствами или делиться им с командой.",
          "Нажмите «Экспорт ZIP», чтобы скачать готовый архив с исходниками (source/), векторными файлами (svg/) и автоматически собранным README.md."
        ]
      : [
          "Create and organize tabs for Mermaid, D2, SQL ER, and PlantUML inside one project so every architecture view stays together.",
          "Edit diagram code in the split workspace with live rendering; changes are auto-saved to your browser localStorage.",
          "Export or import project.json anytime to back up your workspace or hand off a diagram pack to teammates.",
          "Click Export ZIP Pack to download a repository-ready archive containing source/ files, rendered svg/ graphics, and a generated README.md index."
        ];

  const useCases = zh
    ? [
        {
          heading: "新项目 RFC 与技术方案包",
          body: "把系统上下文图、核心时序图、数据库表结构和部署拓扑放在同一工作台维护，评审通过后一键导出 ZIP 直接提交进 docs/architecture/ 目录。"
        },
        {
          heading: "跨格式统一预览与校验",
          body: "团队往往同时使用 Mermaid、PlantUML、D2 与 SQL DDL。无需在多个标签页和外部工具间来回切换，在一个界面内集中管理与导出矢量图。"
        },
        {
          heading: "本地优先，免注册即开即用",
          body: "全部标签状态和源码保存在本地浏览器中，刷新不丢失，也支持随时导出 JSON 备份，适合注重隐私与速度的研发团队。"
        }
      ]
    : ru
      ? [
          {
            heading: "Комплект диаграмм для RFC и техдизайна",
            body: "Держите системную топологию, диаграммы последовательностей и схему БД в одном проекте, а затем одним кликом выгрузите ZIP-архив для папки docs/architecture в репозитории."
          },
          {
            heading: "Единый интерфейс для разных языков диаграмм",
            body: "Команды часто комбинируют Mermaid, PlantUML, D2 и SQL DDL. Studio объединяет их в одном окне с общим экспортом в SVG и Markdown-индексом."
          },
          {
            heading: "Локальное хранение без учётных записей",
            body: "Все вкладки сохраняются в localStorage вашего браузера без обязательной регистрации. Резервные копии доступны в формате project.json в любой момент."
          }
        ]
      : [
          {
            heading: "Complete RFC & architecture doc packs",
            body: "Keep context topology, sequence flows, and database schemas in one project and export a clean ZIP archive ready for your repository docs/architecture folder."
          },
          {
            heading: "Mixed diagram languages in one workspace",
            body: "Combine Mermaid, PlantUML, D2, and SQL DDL tabs without juggling separate editors, and export consistent SVGs alongside raw sources."
          },
          {
            heading: "Local-first persistence with JSON backup",
            body: "Work immediately with no login required; tabs persist in browser localStorage and export cleanly to portable project.json files."
          }
        ];

  const faq = zh
    ? [
        {question: "多图项目工作台的数据保存在哪里？", answer: "全部图表标签与源码自动保存在你的浏览器 localStorage 中，无需注册账号，也可随时导出 project.json 备份或分享。"},
        {question: "一键打包导出 ZIP 里包含哪些文件？", answer: "包含 source/ 全部原始源码、svg/ 渲染好的矢量图、project.json 项目配置以及自动生成的 README.md 图表索引文档。"},
        {question: "可以把单张图发送到 Diff 对比工具吗？", answer: "可以。你可以复制任意标签的源码粘贴到可视化图表 Diff 评审器中，快速生成 GitHub PR 架构变更摘要。"}
      ]
    : ru
      ? [
          {question: "Где хранятся диаграммы в Diagram Studio?", answer: "Все вкладки и исходный код сохраняются локально в localStorage вашего браузера без регистрации. Проект можно в любой момент экспортировать в project.json."},
          {question: "Что входит в ZIP-архив при экспорте проекта?", answer: "Архив содержит папку source/ с исходниками, папку svg/ с отрендеренными векторными диаграммами, файл конфигурации project.json и автоматически созданный README.md."},
          {question: "Какие типы диаграмм поддерживаются в одном проекте?", answer: "Вы можете свободно сочетать вкладки Mermaid, D2, SQL ER и PlantUML внутри одного рабочего пространства."}
        ]
      : [
          {question: "Where are my Studio diagrams stored?", answer: "All tabs and diagram sources are persisted locally in your browser localStorage with no login required, and can be backed up or shared via JSON import/export."},
          {question: "What is included in the ZIP pack export?", answer: "The ZIP archive contains source/ files, rendered svg/ diagrams, project.json, and an auto-generated README.md index ready for your repository."},
          {question: "Can I mix Mermaid, D2, SQL, and PlantUML tabs?", answer: "Yes. Every tab tracks its own format so you can maintain heterogeneous architecture docs in one workspace."}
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
          <p className="text-sm font-semibold text-primary">{eyebrow}</p>
          <h1 className="mt-2 text-3xl font-bold text-ink sm:text-4xl">{title}</h1>
          <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">{subtitle}</p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold">
            <Link href="/diagram-diff" className="rounded-md bg-blue-50 px-3 py-1.5 text-primary hover:bg-blue-100">
              {zh ? "前往可视化图表 Diff 评审器 →" : ru ? "Открыть визуальный Diff диаграмм →" : "Open Diagram Diff →"}
            </Link>
            <Link href="/batch-converter" className="rounded-md bg-slate-100 px-3 py-1.5 text-slate-700 hover:bg-slate-200">
              {zh ? "前往批量迁移工作台 →" : ru ? "Открыть пакетный конвертер →" : "Open Batch Converter →"}
            </Link>
          </div>
        </div>
      </section>
      <DiagramStudioWorkspace locale={locale} />
      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-ink">
            {zh ? "如何使用多图项目工作台" : ru ? "Как работать с проектом в Studio" : "How to organize a multi-diagram pack"}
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
