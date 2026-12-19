import {getTranslations, setRequestLocale} from "next-intl/server";
import type {Metadata} from "next";
import type {ReactNode} from "react";
import {WaitlistCta} from "@/components/growth/WaitlistCta";
import {FavoriteTools} from "@/components/home/FavoriteTools";
import {PrimaryTasks} from "@/components/home/PrimaryTasks";
import {RecentlyUsedTools} from "@/components/home/RecentlyUsedTools";
import {ToolCategoryGrid} from "@/components/home/ToolCategoryGrid";
import {ToolSearch, type SearchTool} from "@/components/home/ToolSearch";
import {type Locale} from "@/config/locales";
import {seoPriorityHomeToolSlugs} from "@/config/seo-focus";
import {tools} from "@/config/tools";
import {Link} from "@/i18n/navigation";
import {absoluteUrl} from "@/lib/paths";
import {buildMetadata, websiteJsonLd} from "@/lib/seo";

type HomePageProps = {
  params: Promise<{locale: Locale}>;
};

export async function generateMetadata({params}: HomePageProps): Promise<Metadata> {
  const {locale} = await params;
  const t = await getTranslations({locale});

  return buildMetadata({
    locale,
    path: `/${locale}`,
    title: t("home.metadata.title"),
    description: t("home.metadata.description"),
    keywords: t.raw("home.metadata.keywords")
  });
}

export default async function HomePage({params}: HomePageProps) {
  const {locale} = await params;
  setRequestLocale(locale);
  const t = await getTranslations({locale});

  const searchTools: SearchTool[] = tools.map((tool) => ({
    slug: tool.slug,
    name: t(`tools.${tool.slug}.name`),
    description: t(`tools.${tool.slug}.shortDescription`),
    category: t(`common.category.${tool.category}`)
  }));
  const defaultSearchTools = seoPriorityHomeToolSlugs
    .map((slug) => searchTools.find((tool) => tool.slug === slug))
    .filter((tool): tool is SearchTool => Boolean(tool));
  const pageDescription = t("home.metadata.description");
  const websiteLd = websiteJsonLd({
    locale,
    name: "DiagramPreview",
    description: pageDescription,
    url: absoluteUrl(`/${locale}`)
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(websiteLd)}} />
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
          <div className="flex flex-col justify-center">
            <p className="text-sm font-semibold text-primary">{t("home.hero.eyebrow")}</p>
            <h1 className="mt-3 max-w-3xl text-3xl font-bold tracking-normal text-ink sm:text-5xl">{t("home.hero.h1")}</h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">{t("home.hero.subtitle")}</p>
          </div>
          <ToolSearch
            tools={searchTools}
            defaultTools={defaultSearchTools}
            placeholder={t("home.hero.searchPlaceholder")}
            actionLabel={t("common.actions.openTool")}
          />
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-6 lg:px-8">
        <PrimaryTasks locale={locale} />
        <SuiteShortcutStrip locale={locale} />
        <DiagramShortcutStrip locale={locale} />
        <FavoriteTools
          tools={searchTools}
          title={locale.startsWith("zh") ? "收藏工具" : "Favorite tools"}
          actionLabel={t("common.actions.openTool")}
        />
        <RecentlyUsedTools
          tools={searchTools}
          title={locale.startsWith("zh") ? "继续最近使用" : "Continue recently used"}
          actionLabel={locale.startsWith("zh") ? "继续" : "Continue"}
        />
        <HomeSection title={locale.startsWith("zh") ? "从样例开始" : "Start from an example"}>
          <GrowthEntrySection locale={locale} />
        </HomeSection>
        <HomeSection title={t("home.sections.demo")}>
          <div className="grid gap-5 rounded-lg border border-slate-200 bg-white p-4 shadow-sm lg:grid-cols-[0.9fr_1.1fr] lg:p-5">
            <div className="flex flex-col justify-center">
              <p className="text-sm font-semibold text-primary">{t("home.demo.eyebrow")}</p>
              <h3 className="mt-2 text-2xl font-bold tracking-normal text-ink">{t("home.demo.title")}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{t("home.demo.description")}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {(t.raw("home.demo.badges") as string[]).map((badge) => (
                  <span key={badge} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600">
                    {badge}
                  </span>
                ))}
              </div>
            </div>
            <div className="overflow-hidden rounded-lg border border-slate-200 bg-slate-950">
              <video
                className="aspect-video h-full w-full bg-slate-950 object-cover"
                controls
                playsInline
                preload="none"
                poster="/og-image.png"
                aria-label={t("home.demo.videoLabel")}
              >
                <source src="/product-hunt-demo/product-hunt-demo-with-voice.mp4" type="video/mp4" />
                {t("home.demo.videoFallback")}
              </video>
            </div>
          </div>
        </HomeSection>
        <HomeSection title={t("home.sections.categories")}>
          <ToolCategoryGrid />
        </HomeSection>
        <HomeSection title={t("home.sections.why")}>
          <div className="grid gap-4 md:grid-cols-3">
            {(t.raw("home.why") as string[]).map((item) => (
              <p key={item} className="rounded-lg border border-slate-200 bg-white p-4 text-sm leading-7 text-slate-600">
                {item}
              </p>
            ))}
          </div>
        </HomeSection>
        <HomeSection title={t("home.sections.faq")}>
          <div className="grid gap-4 md:grid-cols-3">
            {(t.raw("home.faq") as Array<{question: string; answer: string}>).map((item) => (
              <div key={item.question} className="rounded-lg border border-slate-200 bg-white p-4">
                <h2 className="font-semibold text-ink">{item.question}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.answer}</p>
              </div>
            ))}
          </div>
        </HomeSection>
        <WaitlistCta locale={locale} source="plugin" intent="plugin_pro" />
      </div>
    </>
  );
}

function GrowthEntrySection({locale}: {locale: Locale}) {
  const isChineseLocale = locale.startsWith("zh");
  const entries = [
    {
      href: "/templates",
      eyebrow: isChineseLocale ? "模板库" : "Template library",
      title: isChineseLocale ? "打开可直接预览的图表模板" : "Open paste-ready diagram templates",
      description: isChineseLocale
        ? "从 Mermaid、draw.io、API、Schema 和 DevOps 示例开始，直接带入对应工具。"
        : "Start with Mermaid, draw.io, API, schema, and DevOps examples that load directly into the matching tool.",
      action: isChineseLocale ? "查看模板" : "View templates"
    },
    {
      href: "/workflows",
      eyebrow: isChineseLocale ? "工作流指南" : "Workflow guides",
      title: isChineseLocale ? "按开发场景串联多个工具" : "Follow developer diagram workflows",
      description: isChineseLocale
        ? "围绕 AI 生成、draw.io 预览、API 排障和 Schema 可视化，把工具组织成可执行流程。"
        : "Connect tools around AI diagrams, draw.io review, API debugging, and schema visualization.",
      action: isChineseLocale ? "查看工作流" : "View workflows"
    }
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {entries.map((entry) => (
        <section key={entry.href} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-primary">{entry.eyebrow}</p>
          <h3 className="mt-3 text-lg font-bold text-ink">{entry.title}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">{entry.description}</p>
          <Link
            href={entry.href}
            className="mt-4 inline-flex h-9 items-center justify-center rounded-md bg-primary px-3 text-sm font-semibold text-white hover:bg-blue-700"
          >
            {entry.action}
          </Link>
        </section>
      ))}
    </div>
  );
}

function HomeSection({title, children}: {title: string; children: ReactNode}) {
  return (
    <section>
      <h2 className="mb-4 text-xl font-bold text-ink">{title}</h2>
      {children}
    </section>
  );
}

function SuiteShortcutStrip({locale}: {locale: Locale}) {
  const zh = locale.startsWith("zh");
  const suites = [
    {
      href: "/studio",
      badge: "Studio",
      title: zh ? "多图项目工作台" : "Multi-Diagram Studio",
      body: zh ? "在一个本地项目里同时管理多张 Mermaid/D2/SQL 图，一键打包导出 ZIP。" : "Manage Mermaid, D2, SQL, and PlantUML tabs in one local project and export a complete ZIP pack."
    },
    {
      href: "/diagram-diff",
      badge: "PR Diff",
      title: zh ? "可视化图表 Diff 评审器" : "Visual Diagram Diff",
      body: zh ? "并排对比变更前后的架构与表结构，自动生成 GitHub PR 评审摘要。" : "Compare Before vs After Mermaid, PlantUML, or SQL schemas and copy a GitHub PR review summary."
    },
    {
      href: "/batch-converter",
      badge: "Batch ZIP",
      title: zh ? "批量迁移转换工作台" : "Batch Migration Hub",
      body: zh ? "一次拖入多份文件本地批量互转，附带迁移报告一键打包下载。" : "Bulk-convert up to 50 local PlantUML, Draw.io, Mermaid, or SQL files into one ZIP archive."
    }
  ];

  return (
    <section>
      <h2 className="mb-4 text-xl font-bold text-ink">{zh ? "体系化开发者工作套件" : "Systematic developer diagram suites"}</h2>
      <div className="grid gap-4 md:grid-cols-3">
        {suites.map((suite) => (
          <Link
            key={suite.href}
            href={suite.href}
            className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition hover:border-primary hover:bg-blue-50"
          >
            <span className="inline-block rounded bg-blue-50 px-2 py-0.5 text-xs font-semibold text-primary">
              {suite.badge}
            </span>
            <h3 className="mt-3 text-base font-bold text-ink">{suite.title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">{suite.body}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

function DiagramShortcutStrip({locale}: {locale: Locale}) {
  const zh = locale.startsWith("zh");
  const converters = [
    {href: "/mermaid-to-drawio", label: zh ? "Mermaid 转 draw.io" : "Mermaid to Draw.io"},
    {href: "/mermaid-to-png", label: zh ? "Mermaid 转 PNG" : "Mermaid to PNG"},
    {href: "/mermaid-to-svg", label: zh ? "Mermaid 转 SVG" : "Mermaid to SVG"},
    {href: "/mermaid-to-pdf", label: zh ? "Mermaid 转 PDF" : "Mermaid to PDF"},
    {href: "/drawio-to-png", label: zh ? "Draw.io 转 PNG" : "Draw.io to PNG"},
    {href: "/plantuml-to-mermaid", label: zh ? "PlantUML 转 Mermaid" : "PlantUML to Mermaid"},
    {href: "/plantuml-to-svg", label: zh ? "PlantUML 转 SVG" : "PlantUML to SVG"}
  ];
  const diagramTypes = [
    {href: "/plantuml-preview", label: zh ? "PlantUML 在线编辑器" : "PlantUML Online Editor"},
    {href: "/drawio-preview", label: zh ? "Draw.io 文件在线打开" : "Draw.io File Viewer"},
    {href: "/mermaid-flowchart-editor", label: zh ? "Mermaid 流程图" : "Mermaid Flowchart"},
    {href: "/mermaid-sequence-diagram", label: zh ? "Mermaid 时序图" : "Mermaid Sequence"},
    {href: "/mermaid-er-diagram", label: zh ? "Mermaid ER 图" : "Mermaid ER Diagram"},
    {href: "/mermaid-gantt-chart", label: zh ? "Mermaid 甘特图" : "Mermaid Gantt Chart"},
    {href: "/mermaid-class-diagram", label: zh ? "Mermaid 类图" : "Mermaid Class Diagram"},
    {href: "/mermaid-state-diagram", label: zh ? "Mermaid 状态图" : "Mermaid State Diagram"}
  ];

  return (
    <section className="grid gap-4 rounded-lg border border-slate-200 bg-white p-5 shadow-sm md:grid-cols-2">
      <div>
        <h2 className="text-base font-bold text-ink">{zh ? "高频格式转换" : "Popular diagram converters"}</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {converters.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md border border-slate-200 bg-surface px-3 py-1.5 text-sm font-medium text-slate-700 hover:border-primary hover:bg-blue-50 hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
      <div>
        <h2 className="text-base font-bold text-ink">{zh ? "按图表类型直达" : "Browse by diagram type"}</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {diagramTypes.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md border border-slate-200 bg-surface px-3 py-1.5 text-sm font-medium text-slate-700 hover:border-primary hover:bg-blue-50 hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
