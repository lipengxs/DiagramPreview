import type {Metadata} from "next";
import {setRequestLocale} from "next-intl/server";
import {BatchConverterWorkspace} from "@/components/suites/BatchConverterWorkspace";
import {type Locale} from "@/config/locales";
import {templateIndexableLocales} from "@/config/seo-focus";
import {Link} from "@/i18n/navigation";
import {absoluteUrl} from "@/lib/paths";
import {breadcrumbJsonLd, buildMetadata, faqJsonLd} from "@/lib/seo";

type Props = {params: Promise<{locale: Locale}>};

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {locale} = await params;
  const zh = locale.startsWith("zh");
  return buildMetadata({
    locale,
    path: `/${locale}/batch-converter`,
    pageLocales: templateIndexableLocales,
    title: zh
      ? "批量图表转换与迁移工作台 - PlantUML / Draw.io / Mermaid / SQL 批量打包 ZIP | DiagramPreview"
      : "Batch Diagram Converter & Migration Hub - Bulk Convert to ZIP | DiagramPreview",
    description: zh
      ? "一次上传最多 50 份本地文件，在浏览器本地批量执行 PlantUML 转 Mermaid、Draw.io 转 Mermaid、Mermaid 转 draw.io、Draw.io XML 解压与 SQL 转 ER，一键打包下载 ZIP。"
      : "Convert up to 50 local diagram files at once in your browser: PlantUML to Mermaid, Draw.io to Mermaid, Mermaid to draw.io, Draw.io XML decode, and SQL to Mermaid ER, bundled into a ZIP with a migration report.",
    keywords: zh
      ? ["批量图表转换", "plantuml 批量转 mermaid", "drawio 批量转 mermaid", "mermaid 批量转 drawio", "批量迁移图表"]
      : ["batch diagram converter", "bulk plantuml to mermaid", "batch drawio to mermaid", "batch mermaid to drawio", "diagram migration tool"]
  });
}

export default async function BatchConverterPage({params}: Props) {
  const {locale} = await params;
  setRequestLocale(locale);
  const zh = locale.startsWith("zh");
  const title = zh ? "批量图表转换与迁移工作台" : "Batch Diagram Converter & Migration Hub";
  const faq = zh
    ? [
        {question: "批量转换会把我的架构文件上传到服务器吗？", answer: "不会。全部 5 条批量转换管道和 ZIP 打包均在你的浏览器本地运行，零文件上传。"},
        {question: "一次最多可以批量转换多少个文件？", answer: "单次支持选择最多 50 个本地文件，并会在生成的 ZIP 包内附带 MIGRATION-REPORT.md 逐文件结果报告。"}
      ]
    : [
        {question: "Are my diagram files uploaded during batch conversion?", answer: "No. All five batch conversion pipelines and ZIP bundling execute 100% locally inside your browser."},
        {question: "How many files can I convert at once?", answer: "You can load up to 50 local files per batch and download all converted files plus a MIGRATION-REPORT.md summary in one ZIP."}
      ];

  const breadcrumbLd = breadcrumbJsonLd([
    {name: "DiagramPreview", url: absoluteUrl(`/${locale}`)},
    {name: title, url: absoluteUrl(`/${locale}/batch-converter`)}
  ]);
  const faqLd = faqJsonLd(faq);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(breadcrumbLd)}} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(faqLd)}} />
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-primary">{zh ? "团队批量迁移套件" : "Bulk Migration Suite"}</p>
          <h1 className="mt-2 text-3xl font-bold text-ink sm:text-4xl">{title}</h1>
          <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">
            {zh
              ? "一次拖入多份 .puml、.drawio、.mmd 或 .sql 文件，100% 在浏览器本地批量转换并附带 MIGRATION-REPORT.md 打包下载 ZIP。"
              : "Load multiple .puml, .drawio, .mmd, or .sql files and run bulk local conversions in your browser, exporting every converted file plus a MIGRATION-REPORT.md inside one ZIP archive."}
          </p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold">
            <Link href="/studio" className="rounded-md bg-blue-50 px-3 py-1.5 text-primary hover:bg-blue-100">
              {zh ? "前往多图项目工作台 (Studio) →" : "Open Multi-Diagram Studio →"}
            </Link>
            <Link href="/diagram-diff" className="rounded-md bg-slate-100 px-3 py-1.5 text-slate-700 hover:bg-slate-200">
              {zh ? "前往图表 Diff 评审器 →" : "Open Diagram Diff →"}
            </Link>
          </div>
        </div>
      </section>
      <BatchConverterWorkspace locale={locale} />
    </>
  );
}
