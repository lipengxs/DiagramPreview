"use client";

import {Archive, Check, ClipboardCopy, Download, FileUp, FolderDown, FolderUp, ImageDown, Palette, Plus, Trash2} from "lucide-react";
import {useEffect, useRef, useState} from "react";
import {copySvgAsPng, downloadSvgAsPng, svgToPngBlob} from "@/lib/exporters/png";
import {downloadText} from "@/lib/exporters/svg";
import {renderD2Preview} from "@/lib/renderers/d2";
import {convertDrawioXmlToMermaid} from "@/lib/renderers/drawio-to-mermaid";
import {renderMermaid, type MermaidTheme} from "@/lib/renderers/mermaid";
import {convertPlantUmlToMermaid} from "@/lib/renderers/plantuml-to-mermaid";
import {convertSqlToMermaidEr} from "@/lib/renderers/sql";

type StudioFormat = "mermaid" | "d2" | "sql" | "plantuml";

type StudioTab = {
  id: string;
  title: string;
  format: StudioFormat;
  source: string;
};

const STORAGE_KEY = "diagrampreview:studio:v1";

const STARTER_TABS: StudioTab[] = [
  {
    id: "topology",
    title: "01-system-topology",
    format: "mermaid",
    source: `flowchart LR
  Web[Web & Mobile] --> GW[API Gateway]
  GW --> Auth[Auth Service]
  GW --> Orders[Order Service]
  Orders --> Cache[(Redis)]
  Orders --> DB[(PostgreSQL)]
  Orders -.-> Bus[(Kafka Events)]`
  },
  {
    id: "checkout-seq",
    title: "02-checkout-sequence",
    format: "mermaid",
    source: `sequenceDiagram
  actor User
  participant Web
  participant OrderAPI
  participant Stripe
  User->>Web: Click Pay
  Web->>OrderAPI: POST /checkout
  OrderAPI->>Stripe: Create PaymentIntent
  Stripe-->>OrderAPI: client_secret
  OrderAPI-->>Web: 200 OK`
  },
  {
    id: "orders-er",
    title: "03-database-erd",
    format: "sql",
    source: `CREATE TABLE users (
  id INT PRIMARY KEY,
  email TEXT UNIQUE NOT NULL
);
CREATE TABLE orders (
  id INT PRIMARY KEY,
  user_id INT REFERENCES users(id),
  total DECIMAL NOT NULL,
  status TEXT
);
CREATE TABLE order_items (
  id INT PRIMARY KEY,
  order_id INT REFERENCES orders(id),
  sku TEXT,
  qty INT
);`
  },
  {
    id: "service-d2",
    title: "04-d2-service-map",
    format: "d2",
    source: `cdn: Edge CDN
web: Next.js App
api: Core API
db: PostgreSQL

cdn -> web: HTTPS
web -> api: REST
api -> db: SQL`
  }
];

async function renderTabSvg(tab: StudioTab, theme: MermaidTheme): Promise<string> {
  if (tab.format === "mermaid") {
    return renderMermaid(tab.source, theme);
  }
  if (tab.format === "d2") {
    return renderD2Preview(tab.source);
  }
  if (tab.format === "sql") {
    const {mermaid} = convertSqlToMermaidEr(tab.source);
    return renderMermaid(mermaid, theme);
  }
  const {mermaid} = convertPlantUmlToMermaid(tab.source);
  return renderMermaid(mermaid, theme);
}

function extensionForFormat(format: StudioFormat) {
  if (format === "d2") return "d2";
  if (format === "sql") return "sql";
  if (format === "plantuml") return "puml";
  return "mmd";
}

function escapeHtml(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function buildStandaloneHtmlDoc(projectName: string, sections: Array<{title: string; format: string; svg?: string; source: string}>) {
  const toc = sections
    .map((sec, idx) => `<li><a href="#diagram-${idx + 1}">${escapeHtml(sec.title)}</a> <span class="badge">${escapeHtml(sec.format)}</span></li>`)
    .join("\n");
  const body = sections
    .map(
      (sec, idx) => `<section id="diagram-${idx + 1}" class="card">
  <h2>${escapeHtml(sec.title)} <span class="badge">${escapeHtml(sec.format)}</span></h2>
  ${sec.svg ? `<div class="canvas">${sec.svg}</div>` : `<p class="warn">Render skipped due to syntax error.</p>`}
  <details><summary>View source</summary><pre><code>${escapeHtml(sec.source)}</code></pre></details>
</section>`
    )
    .join("\n");

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>${escapeHtml(projectName)} — Architecture Pack (DiagramPreview)</title>
<style>
  body{font-family:Inter,system-ui,-apple-system,sans-serif;max-width:1120px;margin:0 auto;padding:32px 20px;background:#f8fafc;color:#0f172a;line-height:1.6}
  h1{margin:0 0 8px;font-size:28px}
  .meta{color:#475569;font-size:14px;margin-bottom:24px}
  .toc{background:#fff;border:1px solid #e2e8f0;border-radius:10px;padding:16px 24px;margin-bottom:24px}
  .toc ul{margin:8px 0 0;padding-left:20px}
  .toc a{color:#2563eb;text-decoration:none;font-weight:600}
  .card{background:#fff;border:1px solid #e2e8f0;border-radius:10px;padding:20px;margin-bottom:20px;page-break-inside:avoid}
  .canvas{overflow:auto;padding:16px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;margin:12px 0}
  .badge{display:inline-block;font-size:11px;text-transform:uppercase;background:#eff6ff;color:#2563eb;padding:2px 8px;border-radius:4px;margin-left:6px}
  pre{background:#0f172a;color:#e2e8f0;padding:14px;border-radius:8px;overflow:auto;font-size:12px}
  @media print{body{background:#fff;padding:0}.toc,details{display:none}.card{border:none;padding:8px 0}}
</style>
</head>
<body>
  <h1>${escapeHtml(projectName)}</h1>
  <p class="meta">Self-contained architecture documentation generated locally with <a href="https://diagrampreview.com/en/studio">DiagramPreview Studio</a>.</p>
  <nav class="toc"><strong>Contents</strong><ul>${toc}</ul></nav>
  ${body}
</body>
</html>`;
}

export function DiagramStudioWorkspace({locale}: {locale: string}) {
  const zh = locale.startsWith("zh");
  const importRef = useRef<HTMLInputElement | null>(null);
  const bulkFilesRef = useRef<HTMLInputElement | null>(null);
  const [projectName, setProjectName] = useState("architecture-pack");
  const [tabs, setTabs] = useState<StudioTab[]>(STARTER_TABS);
  const [activeId, setActiveId] = useState<string>(STARTER_TABS[0].id);
  const [mermaidTheme, setMermaidTheme] = useState<MermaidTheme>("default");
  const [svg, setSvg] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [exportingZip, setExportingZip] = useState(false);
  const [copiedPng, setCopiedPng] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) return;
      const parsed = JSON.parse(saved) as {projectName?: string; tabs?: StudioTab[]};
      if (parsed.tabs?.length) {
        setTabs(parsed.tabs);
        setActiveId(parsed.tabs[0].id);
        if (parsed.projectName) setProjectName(parsed.projectName);
      }
    } catch {
      // Ignore malformed local storage
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({projectName, tabs}));
    } catch {
      // Ignore storage quota errors
    }
  }, [projectName, tabs]);

  const activeTab = tabs.find((tab) => tab.id === activeId) ?? tabs[0];

  useEffect(() => {
    if (!activeTab) return;
    let alive = true;
    const timer = window.setTimeout(async () => {
      try {
        const rendered = await renderTabSvg(activeTab, mermaidTheme);
        if (alive) {
          setSvg(rendered);
          setError(null);
        }
      } catch (err) {
        if (alive) {
          setSvg("");
          setError(err instanceof Error ? err.message : String(err));
        }
      }
    }, 180);
    return () => {
      alive = false;
      window.clearTimeout(timer);
    };
  }, [activeTab, mermaidTheme]);

  function updateActiveTab(patch: Partial<StudioTab>) {
    setTabs((prev) => prev.map((tab) => (tab.id === activeTab.id ? {...tab, ...patch} : tab)));
  }

  function addTab() {
    const id = `diagram-${Date.now()}`;
    const next: StudioTab = {
      id,
      title: `0${tabs.length + 1}-new-diagram`,
      format: "mermaid",
      source: "flowchart LR\n  Start([Start]) --> Step[Process]\n  Step --> Done([Done])"
    };
    setTabs((prev) => [...prev, next]);
    setActiveId(id);
  }

  async function importDiagramFiles(fileList: FileList | null) {
    if (!fileList?.length) return;
    const imported: StudioTab[] = [];
    for (const file of Array.from(fileList).slice(0, 20)) {
      const text = await file.text();
      const baseTitle = file.name.replace(/\.[^.]+$/, "") || "imported";
      const ext = file.name.split(".").pop()?.toLowerCase() || "";
      try {
        if (ext === "drawio" || ext === "xml" || /^<mxfile\b/i.test(text.trim())) {
          const converted = await convertDrawioXmlToMermaid(text);
          imported.push({id: `imp-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, title: baseTitle, format: "mermaid", source: converted.mermaid});
        } else if (ext === "sql" || /\bCREATE\s+TABLE\b/i.test(text)) {
          imported.push({id: `imp-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, title: baseTitle, format: "sql", source: text});
        } else if (ext === "puml" || ext === "pu" || /^@startuml\b/i.test(text.trim())) {
          imported.push({id: `imp-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, title: baseTitle, format: "plantuml", source: text});
        } else if (ext === "d2") {
          imported.push({id: `imp-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, title: baseTitle, format: "d2", source: text});
        } else {
          imported.push({id: `imp-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, title: baseTitle, format: "mermaid", source: text});
        }
      } catch {
        imported.push({id: `imp-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, title: baseTitle, format: "mermaid", source: text});
      }
    }
    if (imported.length) {
      setTabs((prev) => [...prev, ...imported]);
      setActiveId(imported[0].id);
    }
  }

  function removeTab(id: string) {
    if (tabs.length <= 1) return;
    const remaining = tabs.filter((tab) => tab.id !== id);
    setTabs(remaining);
    if (activeId === id) setActiveId(remaining[0].id);
  }

  function exportProjectJson() {
    downloadText(`${projectName || "studio-project"}.json`, JSON.stringify({projectName, tabs}, null, 2), "application/json;charset=utf-8");
  }

  async function importProjectJson(file: File | undefined) {
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text()) as {projectName?: string; tabs?: StudioTab[]};
      if (!Array.isArray(parsed.tabs) || !parsed.tabs.length) return;
      setTabs(parsed.tabs);
      setActiveId(parsed.tabs[0].id);
      if (parsed.projectName) setProjectName(parsed.projectName);
    } catch {
      setError(zh ? "项目 JSON 格式无效。" : "Invalid Studio project JSON file.");
    }
  }

  async function handleCopyPng() {
    if (!svg) return;
    try {
      await copySvgAsPng(svg, {scale: 2});
      setCopiedPng(true);
      window.setTimeout(() => setCopiedPng(false), 1800);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    }
  }

  async function exportProjectZip() {
    setExportingZip(true);
    try {
      const JSZip = (await import("jszip")).default;
      const zip = new JSZip();
      const readmeLines = [`# ${projectName || "Architecture Pack"}`, "", "Generated locally with DiagramPreview Studio.", ""];
      const htmlSections: Array<{title: string; format: string; svg?: string; source: string}> = [];

      for (const tab of tabs) {
        const safeName = tab.title.replace(/[^a-zA-Z0-9._-]+/g, "-") || tab.id;
        const ext = extensionForFormat(tab.format);
        zip.file(`source/${safeName}.${ext}`, tab.source);
        readmeLines.push(`## ${tab.title}`, "");
        try {
          const tabSvg = await renderTabSvg(tab, mermaidTheme);
          zip.file(`svg/${safeName}.svg`, tabSvg);
          try {
            const pngBlob = await svgToPngBlob(tabSvg, {scale: 2});
            zip.file(`png/${safeName}@2x.png`, pngBlob);
          } catch {
            // Keep SVG even if PNG exceeds canvas limit
          }
          readmeLines.push(`![${tab.title}](./svg/${safeName}.svg)`, "");
          htmlSections.push({title: tab.title, format: tab.format, svg: tabSvg, source: tab.source});
        } catch {
          readmeLines.push(`_SVG render skipped due to syntax error in source/${safeName}.${ext}._`, "");
          htmlSections.push({title: tab.title, format: tab.format, source: tab.source});
        }
      }

      zip.file("README.md", readmeLines.join("\n"));
      zip.file("architecture-doc.html", buildStandaloneHtmlDoc(projectName || "Architecture Pack", htmlSections));
      zip.file("project.json", JSON.stringify({projectName, tabs}, null, 2));
      const blob = await zip.generateAsync({type: "blob"});
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${projectName || "architecture-pack"}.zip`;
      a.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    } finally {
      setExportingZip(false);
    }
  }

  return (
    <section className="mx-auto grid max-w-7xl gap-5 px-4 py-6 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white p-3 shadow-sm">
        <div className="flex flex-wrap items-center gap-2">
          <input
            aria-label={zh ? "项目名称" : "Project name"}
            value={projectName}
            onChange={(event) => setProjectName(event.target.value)}
            className="h-9 rounded-md border border-slate-200 px-3 text-sm font-semibold text-ink outline-none focus:border-primary"
          />
          <button
            type="button"
            onClick={addTab}
            className="inline-flex h-9 items-center gap-1.5 rounded-md border border-primary bg-blue-50 px-3 text-sm font-semibold text-primary hover:bg-blue-100"
          >
            <Plus className="h-4 w-4" />
            {zh ? "新建图表" : "New diagram"}
          </button>
          <input
            ref={bulkFilesRef}
            type="file"
            multiple
            accept=".mmd,.mermaid,.puml,.pu,.sql,.d2,.drawio,.xml,.txt"
            onChange={(event) => {
              void importDiagramFiles(event.target.files);
              event.target.value = "";
            }}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => bulkFilesRef.current?.click()}
            className="inline-flex h-9 items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 hover:border-primary hover:text-primary"
          >
            <FileUp className="h-3.5 w-3.5" />
            {zh ? "批量导入文件" : "Import files"}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label className="inline-flex h-9 items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-700">
            <Palette className="h-3.5 w-3.5 text-primary" />
            <select
              aria-label="Studio theme"
              value={mermaidTheme}
              onChange={(event) => setMermaidTheme(event.target.value as MermaidTheme)}
              className="bg-transparent text-xs font-semibold text-slate-700 outline-none"
            >
              <option value="default">Default</option>
              <option value="neutral">Neutral (RFC)</option>
              <option value="dark">Dark</option>
              <option value="forest">Forest</option>
            </select>
          </label>
          <input
            ref={importRef}
            type="file"
            accept=".json"
            onChange={(event) => void importProjectJson(event.target.files?.[0])}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => importRef.current?.click()}
            className="inline-flex h-9 items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 hover:border-primary hover:text-primary"
          >
            <FolderUp className="h-3.5 w-3.5" />
            {zh ? "导入 JSON" : "Import JSON"}
          </button>
          <button
            type="button"
            onClick={exportProjectJson}
            className="inline-flex h-9 items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 hover:border-primary hover:text-primary"
          >
            <FolderDown className="h-3.5 w-3.5" />
            {zh ? "保存 JSON" : "Save JSON"}
          </button>
          <button
            type="button"
            disabled={exportingZip}
            onClick={() => void exportProjectZip()}
            className="inline-flex h-9 items-center gap-1.5 rounded-md bg-primary px-3 text-xs font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
          >
            <Archive className="h-3.5 w-3.5" />
            {exportingZip ? (zh ? "正在打包..." : "Bundling...") : zh ? `打包导出 ZIP (SVG+2x PNG+HTML)` : `Export ZIP (SVG+PNG+HTML)`}
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {tabs.map((tab) => (
          <div
            key={tab.id}
            className={
              tab.id === activeTab.id
                ? "inline-flex items-center gap-2 rounded-md border border-primary bg-blue-50 px-3 py-1.5 text-sm font-semibold text-primary"
                : "inline-flex items-center gap-2 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:border-primary"
            }
          >
            <button type="button" onClick={() => setActiveId(tab.id)} className="text-left">
              {tab.title}
              <span className="ml-1.5 rounded bg-white/80 px-1.5 py-0.5 text-[10px] uppercase text-slate-500 ring-1 ring-slate-200">
                {tab.format}
              </span>
            </button>
            {tabs.length > 1 ? (
              <button type="button" aria-label="Delete tab" onClick={() => removeTab(tab.id)} className="text-slate-400 hover:text-red-600">
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            ) : null}
          </div>
        ))}
      </div>

      {activeTab ? (
        <div className="grid gap-5 lg:h-[640px] lg:grid-cols-2">
          <div className="flex min-h-[380px] flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-3 py-2.5">
              <input
                aria-label={zh ? "当前图表名称" : "Diagram title"}
                value={activeTab.title}
                onChange={(event) => updateActiveTab({title: event.target.value})}
                className="h-8 rounded border border-slate-200 px-2.5 text-sm font-semibold text-ink outline-none focus:border-primary"
              />
              <select
                aria-label={zh ? "图表格式" : "Diagram format"}
                value={activeTab.format}
                onChange={(event) => updateActiveTab({format: event.target.value as StudioFormat})}
                className="h-8 rounded border border-slate-200 bg-white px-2 text-xs font-semibold text-slate-700 outline-none focus:border-primary"
              >
                <option value="mermaid">Mermaid</option>
                <option value="d2">D2</option>
                <option value="sql">SQL DDL → ER</option>
                <option value="plantuml">PlantUML → Mermaid</option>
              </select>
            </div>
            <textarea
              value={activeTab.source}
              onChange={(event) => updateActiveTab({source: event.target.value})}
              className="min-h-0 flex-1 resize-none p-4 font-mono text-xs leading-6 text-slate-800 outline-none"
            />
          </div>

          <div className="flex min-h-[380px] flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-3 py-2.5">
              <span className="text-sm font-semibold text-ink">{zh ? "实时预览" : "Live preview"}</span>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={!svg}
                  onClick={() => void handleCopyPng()}
                  className="inline-flex h-8 items-center gap-1 rounded border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-700 hover:border-primary hover:text-primary disabled:opacity-50"
                >
                  {copiedPng ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <ClipboardCopy className="h-3.5 w-3.5" />}
                  {copiedPng ? (zh ? "已复制" : "Copied") : zh ? "复制图片" : "Copy PNG"}
                </button>
                <button
                  type="button"
                  disabled={!svg}
                  onClick={() => downloadText(`${activeTab.title}.svg`, svg, "image/svg+xml;charset=utf-8")}
                  className="inline-flex h-8 items-center gap-1 rounded border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-700 hover:border-primary hover:text-primary disabled:opacity-50"
                >
                  <Download className="h-3.5 w-3.5" />
                  SVG
                </button>
                <button
                  type="button"
                  disabled={!svg}
                  onClick={() => void downloadSvgAsPng(svg, `${activeTab.title}.png`, {scale: 2})}
                  className="inline-flex h-8 items-center gap-1 rounded border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-700 hover:border-primary hover:text-primary disabled:opacity-50"
                >
                  <ImageDown className="h-3.5 w-3.5" />
                  PNG 2x
                </button>
              </div>
            </div>
            <div
              style={{backgroundImage: "radial-gradient(#cbd5e1 1px, transparent 1px)", backgroundSize: "16px 16px"}}
              className="min-h-0 flex-1 overflow-auto bg-surface p-4"
            >
              {error ? (
                <div className="rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}</div>
              ) : svg ? (
                <div className="diagram-preview-output" dangerouslySetInnerHTML={{__html: svg}} />
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
