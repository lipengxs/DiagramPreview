import {getDesignSpecMessages} from "@/config/design-spec-messages";
import type {Metadata} from "next";
import {getTranslations, setRequestLocale} from "next-intl/server";
import {templateIndexableLocales} from "@/config/seo-focus";
import {templateCategories, getLocalizedTemplates} from "@/config/templates";
import {TrackedToolLink} from "@/components/tools/TrackedToolLink";
import {type Locale} from "@/config/locales";
import {getTool} from "@/config/tools";
import {Link} from "@/i18n/navigation";
import {breadcrumbJsonLd, buildMetadata, collectionPageJsonLd} from "@/lib/seo";
import {absoluteUrl} from "@/lib/paths";
import {sourceUrl} from "@/lib/source-links";

type TemplatesPageProps = {
  params: Promise<{locale: Locale}>;
};

export async function generateMetadata({params}: TemplatesPageProps): Promise<Metadata> {
  const {locale} = await params;
  const isZh = locale.startsWith("zh");
  const metadata = buildMetadata({
    locale,
    path: `/${locale}/templates`,
    pageLocales: templateIndexableLocales,
    title: isZh ? "图表模板库与开发者示例 - Mermaid / PlantUML / Draw.io | DiagramPreview" : "Diagram Templates and Examples - DiagramPreview",
    description: isZh
      ? "40 个可直接复制与在线预览的 Mermaid、PlantUML、draw.io、API、数据库 ER 与 DevOps 图表模板，一键打开编辑并导出 SVG/PNG。"
      : "Paste-ready Mermaid, draw.io, API, schema, and DevOps diagram templates that open directly in DiagramPreview tools.",
    keywords: isZh
      ? ["图表模板", "mermaid 模板", "时序图模板", "架构图模板", "数据库 er 图模板"]
      : ["diagram templates", "mermaid templates", "drawio examples", "api sequence diagram examples"]
  });

  if (templateIndexableLocales.includes(locale)) {
    return metadata;
  }

  return {
    ...metadata,
    alternates: {canonical: absoluteUrl("/en/templates")},
    robots: {index: false, follow: true}
  };
}

export default async function TemplatesPage({params}: TemplatesPageProps) {
  const {locale} = await params;
  setRequestLocale(locale);
  const t = await getTranslations({locale});
  const isChineseLocale = locale.startsWith("zh");
  const specCopy = getDesignSpecMessages(locale).template;
  const templates = getLocalizedTemplates(locale);
  const pageTitle = isChineseLocale ? "可直接打开的图表模板" : "Paste-ready diagram templates";
  const pageDescription = isChineseLocale
    ? "从 Mermaid、draw.io、API、Schema 和 DevOps 示例开始，直接打开对应工具并带入示例输入。"
    : "Start from Mermaid, draw.io, API, schema, and DevOps examples that open directly in the matching DiagramPreview tool.";
  const collectionLd = collectionPageJsonLd({
    name: pageTitle,
    description: pageDescription,
    url: absoluteUrl(`/${locale}/templates`),
    items: templates.map((template) => ({
      name: template.title,
      description: template.description,
      url: absoluteUrl(`/${locale}${sourceUrl(`/${template.tool}`, template.source)}`)
    }))
  });
  const breadcrumbLd = breadcrumbJsonLd([
    {name: "DiagramPreview", url: absoluteUrl(`/${locale}`)},
    {name: pageTitle, url: absoluteUrl(`/${locale}/templates`)}
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(collectionLd)}} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(breadcrumbLd)}} />
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:px-8">
      <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-semibold text-primary">{isChineseLocale ? "示例库" : "Template library"}</p>
        <h1 className="mt-3 text-3xl font-bold tracking-normal text-ink sm:text-4xl">{pageTitle}</h1>
        <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">{pageDescription}</p>
      </section>

      {templateCategories.map((category) => {
        const categoryTemplates = templates.filter((template) => template.category === category.id);
        return (
          <section key={category.id} id={category.id} className="grid scroll-mt-24 gap-4">
            <div>
              <h2 className="text-xl font-bold text-ink">{category.id === "documentation" ? specCopy.title : category.title}</h2>
              <p className="mt-1 text-sm leading-6 text-slate-600">{category.id === "documentation" ? specCopy.description : category.description}</p>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {categoryTemplates.map((template) => {
                const tool = getTool(template.tool);
                const Icon = tool?.icon;
                return (
                  <article key={template.slug} className="rounded-lg border border-slate-200 bg-white p-4">
                    {Icon ? <Icon className="h-5 w-5 text-primary" /> : null}
                    <h3 className="mt-4 text-base font-semibold text-ink">
                      <Link href={`/templates/${template.slug}`} className="hover:text-primary hover:underline">
                        {template.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{template.description}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {template.slug === "workspace-design-spec" ? (
                        <TrackedToolLink href="/design-spec-generator" eventName="tool_entry_click" targetToolSlug="design-spec-generator" source="template:workspace-design-spec" className="rounded-md border border-primary px-3 py-2 text-sm font-semibold text-primary hover:bg-blue-50">
                          {specCopy.customize}
                        </TrackedToolLink>
                      ) : null}
                      <TrackedToolLink
                        href={sourceUrl(`/${template.tool}`, template.source)}
                        eventName="tool_entry_click"
                        targetToolSlug={template.tool}
                        source={`template:${template.slug}`}
                        className="rounded-md bg-primary px-3 py-2 text-sm font-semibold text-white hover:bg-blue-700"
                      >
                        {template.slug === "workspace-design-spec" ? specCopy.open : isChineseLocale ? "打开模板" : "Open template"}
                      </TrackedToolLink>
                      <Link href={`/templates/${template.slug}`} className="rounded-md border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 hover:border-primary hover:text-primary">
                        {isChineseLocale ? "查看源码" : "View source"}
                      </Link>
                      {template.downloadHref ? (
                        <a href={template.downloadHref} download className="rounded-md border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 hover:border-primary hover:text-primary">
                          {template.slug === "workspace-design-spec" ? specCopy.download : isChineseLocale ? "下载 Markdown" : "Download Markdown"}
                        </a>
                      ) : null}
                      <Link href={`/${template.tool}`} className="rounded-md border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 hover:border-primary hover:text-primary">
                        {tool ? t(`tools.${tool.slug}.name`) : template.tool}
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        );
      })}
      </div>
    </>
  );
}
