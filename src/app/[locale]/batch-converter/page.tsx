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
  const ru = locale === "ru";
  const title = zh
    ? "批量图表转换与迁移工作台"
    : ru
      ? "Пакетный конвертер и миграция диаграмм"
      : "Batch Diagram Converter & Migration Hub";
  const eyebrow = zh ? "团队批量迁移套件" : ru ? "Пакетная миграция схем" : "Bulk Migration Suite";
  const subtitle = zh
    ? "一次拖入多份 .puml、.drawio、.mmd 或 .sql 文件，100% 在浏览器本地批量转换并附带 MIGRATION-REPORT.md 打包下载 ZIP。"
    : ru
      ? "Загрузите до 50 локальных файлов .puml, .drawio, .mmd или .sql и выполните пакетную конвертацию прямо в браузере с выгрузкой единого ZIP-архива и отчёта MIGRATION-REPORT.md."
      : "Load multiple .puml, .drawio, .mmd, or .sql files and run bulk local conversions in your browser, exporting every converted file plus a MIGRATION-REPORT.md inside one ZIP archive.";

  const faq = zh
    ? [
        {question: "批量转换会把我的架构文件上传到服务器吗？", answer: "不会。全部 5 条批量转换管道和 ZIP 打包均在你的浏览器本地运行，零文件上传。"},
        {question: "一次最多可以批量转换多少个文件？", answer: "单次支持选择最多 50 个本地文件，并会在生成的 ZIP 包内附带 MIGRATION-REPORT.md 逐文件结果报告。"}
      ]
    : ru
      ? [
          {question: "Загружаются ли файлы диаграмм на сервер при пакетной конвертации?", answer: "Нет. Все пять конвейеров конвертации и сборка ZIP-архива выполняются полностью локально в вашем браузере."},
          {question: "Сколько файлов можно конвертировать за один раз?", answer: "До 50 локальных файлов за один запуск; в итоговый ZIP автоматически добавляется подробный отчёт MIGRATION-REPORT.md."}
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
          <p className="text-sm font-semibold text-primary">{eyebrow}</p>
          <h1 className="mt-2 text-3xl font-bold text-ink sm:text-4xl">{title}</h1>
          <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">{subtitle}</p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold">
            <Link href="/studio" className="rounded-md bg-blue-50 px-3 py-1.5 text-primary hover:bg-blue-100">
              {zh ? "前往多图项目工作台 (Studio) →" : ru ? "Открыть Multi-Diagram Studio →" : "Open Multi-Diagram Studio →"}
            </Link>
            <Link href="/diagram-diff" className="rounded-md bg-slate-100 px-3 py-1.5 text-slate-700 hover:bg-slate-200">
              {zh ? "前往图表 Diff 评审器 →" : ru ? "Открыть визуальный Diff →" : "Open Diagram Diff →"}
            </Link>
          </div>
        </div>
      </section>
      <BatchConverterWorkspace locale={locale} />
      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-ink">
            {zh ? "支持的 5 条本地批量迁移管道" : ru ? "Пять локальных конвейеров пакетной конвертации" : "Five browser-local batch pipelines"}
          </h2>
          <ul className="mt-4 grid gap-2 text-sm leading-6 text-slate-600">
            <li>• {zh ? "PlantUML (.puml) 批量转 Mermaid (.mmd)：适配 GitHub / GitLab 原生渲染迁移。" : ru ? "PlantUML (.puml) → Mermaid (.mmd) для нативного рендеринга в GitHub и GitLab." : "PlantUML (.puml) to Mermaid (.mmd) for native GitHub and GitLab Markdown rendering."}</li>
            <li>• {zh ? "Draw.io (.drawio) 批量转 Mermaid (.mmd)：将旧流程图沉淀为可 Diff 文本源码。" : ru ? "Draw.io (.drawio) → Mermaid (.mmd) для перевода схем в версионируемый текст." : "Draw.io (.drawio) to Mermaid (.mmd) to move visual diagrams into version-controlled code."}</li>
            <li>• {zh ? "Mermaid (.mmd) 批量转可编辑 Draw.io XML (.drawio)：方便汇报与手工排版。" : ru ? "Mermaid (.mmd) → редактируемый Draw.io XML (.drawio) для презентаций." : "Mermaid (.mmd) to editable Draw.io XML (.drawio) for manual layout and slides."}</li>
            <li>• {zh ? "Draw.io 压缩 XML 批量解压为明文 XML：提升 Git PR 代码评审可读性。" : ru ? "Пакетная распаковка сжатого Draw.io XML в читаемый XML для git diff." : "Batch Draw.io XML decompression into indented plain XML for readable Git diffs."}</li>
            <li>• {zh ? "SQL DDL (.sql) 批量转 Mermaid ER 图：自动生成数据库实体关系文档。" : ru ? "SQL DDL (.sql) → Mermaid ER-диаграммы для автоматической документации БД." : "SQL DDL (.sql) to Mermaid ER diagrams for automated database documentation."}</li>
          </ul>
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
      </section>
    </>
  );
}
