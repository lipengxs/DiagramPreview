"use client";

import {Archive, CheckCircle2, FileUp, Play, Trash2, XCircle} from "lucide-react";
import {useRef, useState} from "react";
import {convertDrawioXmlToMermaid} from "@/lib/renderers/drawio-to-mermaid";
import {decodeDrawioXml} from "@/lib/renderers/drawio-xml-decoder";
import {convertMermaidToDrawio} from "@/lib/renderers/drawio-converters";
import {convertPlantUmlToMermaid} from "@/lib/renderers/plantuml-to-mermaid";
import {convertSqlToMermaidEr} from "@/lib/renderers/sql";

type Pipeline =
  | "plantuml-to-mermaid"
  | "drawio-to-mermaid"
  | "mermaid-to-drawio"
  | "drawio-xml-decoder"
  | "sql-to-mermaid-er";

type BatchFileItem = {
  id: string;
  name: string;
  source: string;
  status: "pending" | "success" | "error";
  outputName?: string;
  outputContent?: string;
  message?: string;
};

const PIPELINES: Array<{id: Pipeline; labelEn: string; labelZh: string; ext: string; accept: string}> = [
  {id: "plantuml-to-mermaid", labelEn: "PlantUML → Mermaid (.mmd)", labelZh: "PlantUML 批量转 Mermaid (.mmd)", ext: "mmd", accept: ".puml,.pu,.plantuml,.txt"},
  {id: "drawio-to-mermaid", labelEn: "Draw.io → Mermaid (.mmd)", labelZh: "Draw.io 批量转 Mermaid (.mmd)", ext: "mmd", accept: ".drawio,.xml"},
  {id: "mermaid-to-drawio", labelEn: "Mermaid → Draw.io (.drawio)", labelZh: "Mermaid 批量转 Draw.io (.drawio)", ext: "drawio", accept: ".mmd,.mermaid,.md,.txt"},
  {id: "drawio-xml-decoder", labelEn: "Draw.io XML Batch Decoder (.xml)", labelZh: "Draw.io 压缩 XML 批量解压 (.xml)", ext: "xml", accept: ".drawio,.xml"},
  {id: "sql-to-mermaid-er", labelEn: "SQL DDL → Mermaid ER (.mmd)", labelZh: "SQL 批量转 Mermaid ER (.mmd)", ext: "mmd", accept: ".sql,.txt"}
];

const DEMO_BATCHES: Record<Pipeline, Array<{name: string; source: string}>> = {
  "plantuml-to-mermaid": [
    {name: "auth-login.puml", source: "@startuml\nactor User\nparticipant Web\nparticipant Auth\nUser -> Web : Submit Login\nWeb -> Auth : Verify Password\nAuth --> Web : JWT Token\n@enduml"},
    {name: "order-domain.puml", source: "@startuml\nclass Order {\n  +id: UUID\n  +total: Decimal\n}\nclass LineItem {\n  +sku: String\n}\nOrder \"1\" *-- \"1..*\" LineItem : contains\n@enduml"},
    {name: "service-map.puml", source: "@startuml\n[Web App] --> [API Gateway] : HTTPS\n[API Gateway] --> [Billing] : gRPC\n@enduml"}
  ],
  "drawio-to-mermaid": [
    {
      name: "checkout-flow.drawio",
      source: `<mxfile host="app.diagrams.net"><diagram name="Checkout"><mxGraphModel><root><mxCell id="0"/><mxCell id="1" parent="0"/><mxCell id="2" value="Browser" style="rounded=1;" vertex="1" parent="1"><mxGeometry x="20" y="20" width="120" height="50" as="geometry"/></mxCell><mxCell id="3" value="API" style="rounded=0;" vertex="1" parent="1"><mxGeometry x="220" y="20" width="120" height="50" as="geometry"/></mxCell><mxCell id="4" value="HTTPS" edge="1" parent="1" source="2" target="3"><mxGeometry relative="1" as="geometry"/></mxCell></root></mxGraphModel></diagram></mxfile>`
    }
  ],
  "mermaid-to-drawio": [
    {name: "web-api.mmd", source: "flowchart LR\n  Browser[Browser] --> Gateway[API Gateway]\n  Gateway --> Auth[Auth Service]\n  Gateway --> Orders[Order Service]"},
    {name: "ci-cd.mmd", source: "flowchart LR\n  Push[Git Push] --> Test[Run Tests]\n  Test --> Build[Build Image]\n  Build --> Deploy[Deploy Prod]"}
  ],
  "drawio-xml-decoder": [
    {
      name: "sample-diagram.drawio",
      source: `<mxfile host="app.diagrams.net"><diagram id="p1" name="Page-1"><mxGraphModel><root><mxCell id="0"/><mxCell id="1" parent="0"/><mxCell id="2" value="Service A" vertex="1" parent="1"><mxGeometry x="10" y="10" width="100" height="40" as="geometry"/></mxCell></root></mxGraphModel></diagram></mxfile>`
    }
  ],
  "sql-to-mermaid-er": [
    {name: "users-orders.sql", source: "CREATE TABLE users (id INT PRIMARY KEY, email TEXT UNIQUE);\nCREATE TABLE orders (id INT PRIMARY KEY, user_id INT REFERENCES users(id), total DECIMAL);"},
    {name: "billing.sql", source: "CREATE TABLE plans (id INT PRIMARY KEY, code TEXT UNIQUE);\nCREATE TABLE subscriptions (id INT PRIMARY KEY, plan_id INT REFERENCES plans(id), status TEXT);"}
  ]
};

export function BatchConverterWorkspace({locale}: {locale: string}) {
  const zh = locale.startsWith("zh");
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [pipeline, setPipeline] = useState<Pipeline>("plantuml-to-mermaid");
  const [items, setItems] = useState<BatchFileItem[]>(() =>
    DEMO_BATCHES["plantuml-to-mermaid"].map((demo, idx) => ({
      id: `demo-${idx}`,
      name: demo.name,
      source: demo.source,
      status: "pending"
    }))
  );
  const [running, setRunning] = useState(false);

  const activePipeline = PIPELINES.find((p) => p.id === pipeline)!;
  const successCount = items.filter((item) => item.status === "success").length;
  const errorCount = items.filter((item) => item.status === "error").length;

  function changePipeline(next: Pipeline) {
    setPipeline(next);
    setItems(
      DEMO_BATCHES[next].map((demo, idx) => ({
        id: `demo-${next}-${idx}`,
        name: demo.name,
        source: demo.source,
        status: "pending"
      }))
    );
  }

  async function handleFiles(fileList: FileList | null) {
    if (!fileList?.length) return;
    const loaded: BatchFileItem[] = [];
    for (const file of Array.from(fileList).slice(0, 50)) {
      const text = await file.text();
      loaded.push({
        id: `${file.name}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        name: file.name,
        source: text,
        status: "pending"
      });
    }
    setItems((prev) => [...prev, ...loaded]);
  }

  async function runBatch() {
    setRunning(true);
    const updated: BatchFileItem[] = [];
    for (const item of items) {
      const base = item.name.replace(/\.[^.]+$/, "") || "diagram";
      try {
        let outputContent = "";
        let message = "";
        if (pipeline === "plantuml-to-mermaid") {
          const res = convertPlantUmlToMermaid(item.source);
          outputContent = res.mermaid;
          message = res.notices[0] || "Converted";
        } else if (pipeline === "drawio-to-mermaid") {
          const res = await convertDrawioXmlToMermaid(item.source);
          outputContent = res.mermaid;
          message = res.notices[0] || "Converted";
        } else if (pipeline === "mermaid-to-drawio") {
          const res = await convertMermaidToDrawio(item.source);
          outputContent = res.xml;
          message = `Converted ${res.stats.nodes} nodes, ${res.stats.edges} edges`;
        } else if (pipeline === "drawio-xml-decoder") {
          const res = await decodeDrawioXml(item.source);
          outputContent = res.xml;
          message = res.notices[0] || "Decoded";
        } else {
          const res = convertSqlToMermaidEr(item.source);
          outputContent = res.mermaid;
          message = `Converted ${res.tableCount} tables, ${res.relationCount} relations`;
        }
        updated.push({
          ...item,
          status: "success",
          outputName: `${base}.${activePipeline.ext}`,
          outputContent,
          message
        });
      } catch (err) {
        updated.push({
          ...item,
          status: "error",
          message: err instanceof Error ? err.message : String(err)
        });
      }
    }
    setItems(updated);
    setRunning(false);
  }

  async function downloadZip() {
    const succeeded = items.filter((item) => item.status === "success" && item.outputContent && item.outputName);
    if (!succeeded.length) return;
    const JSZip = (await import("jszip")).default;
    const zip = new JSZip();
    const usedNames = new Set<string>();
    const reportLines = [
      `# DiagramPreview Batch Migration Report`,
      `- Pipeline: ${activePipeline.labelEn}`,
      `- Total files: ${items.length}`,
      `- Succeeded: ${succeeded.length}`,
      `- Failed: ${errorCount}`,
      "",
      "| Input | Output | Status | Note |",
      "| --- | --- | --- | --- |"
    ];

    for (const item of items) {
      if (item.status === "success" && item.outputName && item.outputContent) {
        let finalName = item.outputName;
        let suffix = 2;
        while (usedNames.has(finalName)) {
          finalName = item.outputName.replace(/(\.[^.]+)$/, `-${suffix++}$1`);
        }
        usedNames.add(finalName);
        zip.file(finalName, item.outputContent);
        reportLines.push(`| ${item.name} | ${finalName} | OK | ${item.message || ""} |`);
      } else {
        reportLines.push(`| ${item.name} | - | FAILED | ${item.message || ""} |`);
      }
    }

    zip.file("MIGRATION-REPORT.md", reportLines.join("\n"));
    const blob = await zip.generateAsync({type: "blob"});
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `diagrampreview-${pipeline}-batch.zip`;
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <section className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:px-8">
      <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex flex-wrap items-center gap-2">
          {PIPELINES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => changePipeline(item.id)}
              className={
                pipeline === item.id
                  ? "h-9 rounded-md bg-primary px-3 text-sm font-semibold text-white"
                  : "h-9 rounded-md border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 hover:border-primary hover:text-primary"
              }
            >
              {zh ? item.labelZh : item.labelEn}
            </button>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept={activePipeline.accept}
            onChange={(event) => void handleFiles(event.target.files)}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex h-10 items-center gap-2 rounded-md border border-dashed border-primary bg-blue-50 px-4 text-sm font-semibold text-primary hover:bg-blue-100"
          >
            <FileUp className="h-4 w-4" />
            {zh ? "选择多份本地文件（最多 50 个）" : "Add local files (up to 50)"}
          </button>
          <button
            type="button"
            disabled={!items.length || running}
            onClick={() => void runBatch()}
            className="inline-flex h-10 items-center gap-2 rounded-md bg-primary px-4 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
          >
            <Play className="h-4 w-4" />
            {running ? (zh ? "正在批量转换..." : "Converting...") : zh ? `开始批量转换 (${items.length})` : `Run batch convert (${items.length})`}
          </button>
          <button
            type="button"
            disabled={!successCount}
            onClick={() => void downloadZip()}
            className="inline-flex h-10 items-center gap-2 rounded-md border border-slate-200 bg-white px-4 text-sm font-semibold text-ink hover:border-primary hover:text-primary disabled:opacity-50"
          >
            <Archive className="h-4 w-4" />
            {zh ? `打包下载 ZIP (${successCount})` : `Download ZIP (${successCount})`}
          </button>
          <button
            type="button"
            onClick={() => setItems([])}
            className="ml-auto inline-flex h-10 items-center gap-1.5 rounded-md border border-slate-200 px-3 text-sm font-medium text-slate-600 hover:border-red-300 hover:text-red-600"
          >
            <Trash2 className="h-4 w-4" />
            {zh ? "清空列表" : "Clear queue"}
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-200 bg-surface px-4 py-3 text-sm font-semibold text-ink">
          <span>{zh ? "待转换文件队列（100% 浏览器本地处理，零上传）" : "Conversion queue (100% local in browser, zero upload)"}</span>
          <span className="text-xs font-medium text-slate-600">
            {zh ? `成功 ${successCount} / 失败 ${errorCount}` : `${successCount} succeeded / ${errorCount} failed`}
          </span>
        </div>
        {items.length ? (
          <div className="divide-y divide-slate-200">
            {items.map((item) => (
              <div key={item.id} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-sm">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 font-mono font-semibold text-ink">
                    {item.status === "success" ? <CheckCircle2 className="h-4 w-4 text-emerald-600" /> : null}
                    {item.status === "error" ? <XCircle className="h-4 w-4 text-red-600" /> : null}
                    <span>{item.name}</span>
                    {item.outputName ? <span className="text-xs font-normal text-primary">→ {item.outputName}</span> : null}
                  </div>
                  {item.message ? <p className="mt-1 text-xs text-slate-600">{item.message}</p> : null}
                </div>
                <button
                  type="button"
                  onClick={() => setItems((prev) => prev.filter((x) => x.id !== item.id))}
                  className="text-xs font-medium text-slate-500 hover:text-red-600"
                >
                  {zh ? "移除" : "Remove"}
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-8 text-center text-sm text-slate-500">
            {zh ? "队列为空，点击上方按钮添加文件或切换转换管道载入示例。" : "Queue is empty. Add local files above or switch pipelines to load starter examples."}
          </div>
        )}
      </div>
    </section>
  );
}
