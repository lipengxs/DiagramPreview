import type {Metadata} from "next";
import {getTranslations, setRequestLocale} from "next-intl/server";
import {notFound} from "next/navigation";
import {CopySourceButton} from "@/components/templates/CopySourceButton";
import {TemplateLivePreview} from "@/components/templates/TemplateLivePreview";
import {TrackedToolLink} from "@/components/tools/TrackedToolLink";
import {type Locale} from "@/config/locales";
import {templateIndexableLocales} from "@/config/seo-focus";
import {getLocalizedTemplate, getLocalizedTemplates, templateCategories, templates} from "@/config/templates";
import {getTool} from "@/config/tools";
import {Link} from "@/i18n/navigation";
import {absoluteUrl} from "@/lib/paths";
import {breadcrumbJsonLd, buildMetadata} from "@/lib/seo";
import {sourceUrl} from "@/lib/source-links";

type TemplateDetailPageProps = {
  params: Promise<{locale: Locale; slug: string}>;
};

export function generateStaticParams() {
  return templates.map((template) => ({slug: template.slug}));
}

export async function generateMetadata({params}: TemplateDetailPageProps): Promise<Metadata> {
  const {locale, slug} = await params;
  const template = getLocalizedTemplate(slug, locale);
  if (!template) {
    return {};
  }

  const isZh = locale.startsWith("zh");
  const metadata = buildMetadata({
    locale,
    path: `/${locale}/templates/${slug}`,
    pageLocales: templateIndexableLocales,
    title: isZh ? `${template.title} - 图表模板 | DiagramPreview` : `${template.title} - Diagram Template | DiagramPreview`,
    description: isZh
      ? `${template.description} 支持实时预览、一键复制源码或打开在线编辑器导出高清 SVG / PNG。`
      : `${template.description} Copy the source or open directly in DiagramPreview to edit and export SVG or PNG.`,
    keywords: template.keywords ?? [template.title.toLowerCase(), "diagram template", template.tool]
  });

  if (templateIndexableLocales.includes(locale)) {
    return metadata;
  }

  return {
    ...metadata,
    alternates: {canonical: absoluteUrl(`/en/templates/${slug}`)},
    robots: {index: false, follow: true}
  };
}

export default async function TemplateDetailPage({params}: TemplateDetailPageProps) {
  const {locale, slug} = await params;
  setRequestLocale(locale);
  const template = getLocalizedTemplate(slug, locale);
  if (!template) {
    notFound();
  }

  const t = await getTranslations({locale});
  const isChineseLocale = locale.startsWith("zh");
  const tool = getTool(template.tool);
  const category = templateCategories.find((item) => item.id === template.category);
  const relatedTemplates = getLocalizedTemplates(locale)
    .filter((item) => item.slug !== template.slug && item.category === template.category)
    .slice(0, 3);

  const breadcrumbLd = breadcrumbJsonLd([
    {name: "DiagramPreview", url: absoluteUrl(`/${locale}`)},
    {name: isChineseLocale ? "图表模板" : "Templates", url: absoluteUrl(`/${locale}/templates`)},
    {name: template.title, url: absoluteUrl(`/${locale}/templates/${template.slug}`)}
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(breadcrumbLd)}} />
      <article className="mx-auto grid max-w-5xl gap-8 px-4 py-8 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
          <Link href="/" className="hover:text-primary">DiagramPreview</Link>
          <span>/</span>
          <Link href="/templates" className="hover:text-primary">{isChineseLocale ? "模板库" : "Templates"}</Link>
          <span>/</span>
          <span className="font-medium text-ink">{template.title}</span>
        </nav>

        <header className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-primary">
            {category?.title ?? template.category}
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-normal text-ink sm:text-4xl">{template.title}</h1>
          <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">{template.description}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <TrackedToolLink
              href={sourceUrl(`/${template.tool}`, template.source)}
              eventName="tool_entry_click"
              targetToolSlug={template.tool}
              source={`template_detail:${template.slug}`}
              className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 text-sm font-semibold text-white hover:bg-blue-700"
            >
              {isChineseLocale ? "在编辑器中打开并导出" : "Open in editor & export"}
            </TrackedToolLink>
            <Link
              href={`/${template.tool}`}
              className="inline-flex h-10 items-center justify-center rounded-md border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 hover:border-primary hover:text-primary"
            >
              {tool ? t(`tools.${tool.slug}.name`) : template.tool}
            </Link>
            {template.downloadHref ? (
              <a
                href={template.downloadHref}
                download
                className="inline-flex h-10 items-center justify-center rounded-md border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 hover:border-primary hover:text-primary"
              >
                {isChineseLocale ? "下载文件" : "Download file"}
              </a>
            ) : null}
          </div>
        </header>

        <TemplateLivePreview
          slug={template.slug}
          title={template.title}
          source={template.source}
          isChineseLocale={isChineseLocale}
        />

        <section className="rounded-lg border border-slate-200 bg-white p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-semibold text-ink">
              {isChineseLocale ? "可直接粘贴的模板源码" : "Paste-ready template source"}
            </h2>
            <CopySourceButton
              source={template.source}
              label={isChineseLocale ? "复制源码" : "Copy source"}
              copiedLabel={isChineseLocale ? "已复制" : "Copied"}
            />
          </div>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            {isChineseLocale
              ? "点击上方按钮自动载入在线编辑器，或直接复制下方源码粘贴到你的文档与代码库中。"
              : "Click Open in editor above to load this template with live SVG/PNG export, or copy the source below into your repository or docs."}
          </p>
          <pre className="mt-4 overflow-auto rounded-lg border border-slate-800 bg-slate-950 p-4 text-xs leading-6 text-slate-100">
            <code>{template.source}</code>
          </pre>
        </section>

        {relatedTemplates.length ? (
          <section className="grid gap-4">
            <h2 className="text-xl font-bold text-ink">
              {isChineseLocale ? "同分类相关模板" : "Related templates"}
            </h2>
            <div className="grid gap-4 md:grid-cols-3">
              {relatedTemplates.map((item) => (
                <Link
                  key={item.slug}
                  href={`/templates/${item.slug}`}
                  className="rounded-lg border border-slate-200 bg-white p-4 hover:border-primary hover:bg-blue-50"
                >
                  <h3 className="font-semibold text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </article>
    </>
  );
}
