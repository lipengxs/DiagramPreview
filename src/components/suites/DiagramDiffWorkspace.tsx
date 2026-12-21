"use client";

import {Check, Copy, FileUp, GitCompareArrows} from "lucide-react";
import {useEffect, useRef, useState} from "react";
import {diffDiagrams, type DiagramDiffReport, type DiffFormat} from "@/lib/diagram-diff";
import {convertDrawioXmlToMermaid} from "@/lib/renderers/drawio-to-mermaid";
import {renderMermaid} from "@/lib/renderers/mermaid";

type SuiteDiffFormat = DiffFormat | "drawio";

type Props = {
  locale: string;
};

const SAMPLES: Record<SuiteDiffFormat, {before: string; after: string}> = {
  mermaid: {
    before: `flowchart LR
  Client[Web Client] --> API[Order API]
  API --> DB[(PostgreSQL)]`,
    after: `flowchart LR
  Client[Web Client] --> Gateway[API Gateway]
  Gateway --> API[Order API]
  API --> Cache[(Redis Cache)]
  API --> DB[(PostgreSQL)]
  API -.-> Queue[(Kafka Events)]`
  },
  drawio: {
    before: `<mxfile host="app.diagrams.net"><diagram name="Arch"><mxGraphModel><root><mxCell id="0"/><mxCell id="1" parent="0"/><mxCell id="2" value="Web App" style="rounded=1;" vertex="1" parent="1"><mxGeometry x="20" y="20" width="120" height="50" as="geometry"/></mxCell><mxCell id="3" value="API" style="rounded=0;" vertex="1" parent="1"><mxGeometry x="220" y="20" width="120" height="50" as="geometry"/></mxCell><mxCell id="4" value="HTTPS" edge="1" parent="1" source="2" target="3"><mxGeometry relative="1" as="geometry"/></mxCell></root></mxGraphModel></diagram></mxfile>`,
    after: `<mxfile host="app.diagrams.net"><diagram name="Arch"><mxGraphModel><root><mxCell id="0"/><mxCell id="1" parent="0"/><mxCell id="2" value="Web App" style="rounded=1;" vertex="1" parent="1"><mxGeometry x="20" y="20" width="120" height="50" as="geometry"/></mxCell><mxCell id="3" value="API" style="rounded=0;" vertex="1" parent="1"><mxGeometry x="220" y="20" width="120" height="50" as="geometry"/></mxCell><mxCell id="5" value="Redis Cache" style="rounded=1;" vertex="1" parent="1"><mxGeometry x="420" y="20" width="120" height="50" as="geometry"/></mxCell><mxCell id="4" value="HTTPS" edge="1" parent="1" source="2" target="3"><mxGeometry relative="1" as="geometry"/></mxCell><mxCell id="6" value="Cache Read" edge="1" parent="1" source="3" target="5"><mxGeometry relative="1" as="geometry"/></mxCell></root></mxGraphModel></diagram></mxfile>`
  },
  sql: {
    before: `CREATE TABLE users (
  id INT PRIMARY KEY,
  email TEXT NOT NULL
);`,
    after: `CREATE TABLE users (
  id INT PRIMARY KEY,
  email TEXT NOT NULL
);
CREATE TABLE orders (
  id INT PRIMARY KEY,
  user_id INT REFERENCES users(id),
  total DECIMAL
);`
  },
  plantuml: {
    before: `@startuml
actor User
participant API
User -> API : POST /checkout
API --> User : 200 OK
@enduml`,
    after: `@startuml
actor User
participant API
participant Stripe
participant Queue
User -> API : POST /checkout
API -> Stripe : Charge Card
Stripe --> API : Paid
API -> Queue : Publish order.paid
API --> User : 200 OK
@enduml`
  }
};

export function DiagramDiffWorkspace({locale}: Props) {
  const zh = locale.startsWith("zh");
  const beforeFileRef = useRef<HTMLInputElement | null>(null);
  const afterFileRef = useRef<HTMLInputElement | null>(null);
  const [format, setFormat] = useState<SuiteDiffFormat>("mermaid");
  const [before, setBefore] = useState(SAMPLES.mermaid.before);
  const [after, setAfter] = useState(SAMPLES.mermaid.after);
  const [report, setReport] = useState<DiagramDiffReport | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [beforeSvg, setBeforeSvg] = useState("");
  const [afterSvg, setAfterSvg] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let active = true;
    const timer = window.setTimeout(async () => {
      try {
        let nextReport: DiagramDiffReport;
        if (format === "drawio") {
          const [beforeMmd, afterMmd] = await Promise.all([
            before.trim() ? convertDrawioXmlToMermaid(before).then((r) => r.mermaid) : Promise.resolve(""),
            after.trim() ? convertDrawioXmlToMermaid(after).then((r) => r.mermaid) : Promise.resolve("")
          ]);
          nextReport = diffDiagrams(beforeMmd, afterMmd, "mermaid");
          nextReport = {
            ...nextReport,
            markdownSummary: nextReport.markdownSummary.replace("(MERMAID)", "(DRAW.IO)")
          };
        } else {
          nextReport = diffDiagrams(before, after, format);
        }

        if (!active) return;
        setReport(nextReport);
        setError(null);

        const [bSvg, aSvg] = await Promise.all([
          nextReport.before.mermaid ? renderMermaid(nextReport.before.mermaid).catch(() => "") : Promise.resolve(""),
          nextReport.after.mermaid ? renderMermaid(nextReport.after.mermaid).catch(() => "") : Promise.resolve("")
        ]);
        if (active) {
          setBeforeSvg(bSvg);
          setAfterSvg(aSvg);
        }
      } catch (err) {
        if (active) {
          setReport(null);
          setBeforeSvg("");
          setAfterSvg("");
          setError(err instanceof Error ? err.message : String(err));
        }
      }
    }, 180);

    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [before, after, format]);

  function switchFormat(next: SuiteDiffFormat) {
    setFormat(next);
    setBefore(SAMPLES[next].before);
    setAfter(SAMPLES[next].after);
  }

  async function copyPrSummary() {
    if (!report) return;
    await navigator.clipboard.writeText(report.markdownSummary);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <section className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white p-3 shadow-sm">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink">
            <GitCompareArrows className="h-4 w-4 text-primary" />
            {zh ? "选择对比格式：" : "Diagram format:"}
          </span>
          {(["mermaid", "drawio", "plantuml", "sql"] as SuiteDiffFormat[]).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => switchFormat(item)}
              className={
                format === item
                  ? "h-9 rounded-md bg-primary px-3 text-sm font-semibold text-white"
                  : "h-9 rounded-md border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 hover:border-primary hover:text-primary"
              }
            >
              {item === "mermaid" ? "Mermaid" : item === "drawio" ? "Draw.io XML" : item === "plantuml" ? "PlantUML" : "SQL DDL"}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => void copyPrSummary()}
          disabled={!report}
          className="inline-flex h-9 items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 hover:border-primary hover:text-primary disabled:opacity-50"
        >
          {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
          {copied ? (zh ? "已复制 PR 摘要" : "Copied PR summary") : zh ? "复制 PR Review Markdown 摘要" : "Copy PR review Markdown"}
        </button>
      </div>

      {error ? (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}</div>
      ) : null}

      {report ? (
        <div className="grid gap-4 rounded-lg border border-slate-200 bg-white p-5 shadow-sm md:grid-cols-2">
          <div>
            <h2 className="text-base font-bold text-ink">
              {zh ? "节点 / 表结构变更" : "Entities / Tables Diff"}
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              +{report.addedEntities.length} / -{report.removedEntities.length} ({report.unchangedEntities}{" "}
              {zh ? "项未变" : "unchanged"})
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {report.addedEntities.map((item) => (
                <span key={`ae-${item}`} className="rounded bg-emerald-50 px-2.5 py-1 font-mono text-xs font-semibold text-emerald-800 ring-1 ring-emerald-200">
                  + {item}
                </span>
              ))}
              {report.removedEntities.map((item) => (
                <span key={`re-${item}`} className="rounded bg-red-50 px-2.5 py-1 font-mono text-xs font-semibold text-red-800 ring-1 ring-red-200">
                  - {item}
                </span>
              ))}
              {!report.addedEntities.length && !report.removedEntities.length ? (
                <span className="text-xs text-slate-500">{zh ? "无节点或表增删" : "No entity additions or removals"}</span>
              ) : null}
            </div>
          </div>
          <div>
            <h2 className="text-base font-bold text-ink">
              {zh ? "连线 / 调用关系变更" : "Edges / Relationships Diff"}
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              +{report.addedEdges.length} / -{report.removedEdges.length} ({report.unchangedEdges}{" "}
              {zh ? "条未变" : "unchanged"})
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {report.addedEdges.map((item) => (
                <span key={`ad-${item}`} className="rounded bg-emerald-50 px-2.5 py-1 font-mono text-xs font-semibold text-emerald-800 ring-1 ring-emerald-200">
                  + {item}
                </span>
              ))}
              {report.removedEdges.map((item) => (
                <span key={`rd-${item}`} className="rounded bg-red-50 px-2.5 py-1 font-mono text-xs font-semibold text-red-800 ring-1 ring-red-200">
                  - {item}
                </span>
              ))}
              {!report.addedEdges.length && !report.removedEdges.length ? (
                <span className="text-xs text-slate-500">{zh ? "无连线增删" : "No relationship additions or removals"}</span>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}

      <div className="grid gap-5 lg:grid-cols-2">
        <div className="grid gap-3">
          <div className="rounded-lg border border-slate-200 bg-white shadow-sm">
            <div className="flex items-center justify-between gap-2 border-b border-slate-200 px-4 py-2.5 text-sm font-semibold text-ink">
              <span>{zh ? "变更前（Before / main）" : "Before (main)"}</span>
              <input
                ref={beforeFileRef}
                type="file"
                accept=".mmd,.mermaid,.drawio,.xml,.puml,.sql,.txt"
                onChange={async (event) => {
                  const file = event.target.files?.[0];
                  if (file) setBefore(await file.text());
                  event.target.value = "";
                }}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => beforeFileRef.current?.click()}
                className="inline-flex items-center gap-1 rounded border border-slate-200 bg-surface px-2 py-1 text-xs font-medium text-slate-600 hover:border-primary hover:text-primary"
              >
                <FileUp className="h-3.5 w-3.5" />
                {zh ? "载入文件" : "Load file"}
              </button>
            </div>
            <textarea
              value={before}
              onChange={(event) => setBefore(event.target.value)}
              rows={9}
              className="w-full resize-y rounded-b-lg p-4 font-mono text-xs leading-6 text-slate-800 outline-none"
            />
          </div>
          <div
            style={{backgroundImage: "radial-gradient(#cbd5e1 1px, transparent 1px)", backgroundSize: "16px 16px"}}
            className="min-h-64 overflow-auto rounded-lg border border-slate-200 bg-surface p-4"
          >
            {beforeSvg ? (
              <div className="diagram-preview-output" dangerouslySetInnerHTML={{__html: beforeSvg}} />
            ) : (
              <p className="text-xs text-slate-500">{zh ? "输入有效源码以渲染变更前预览" : "Enter valid source to render Before preview"}</p>
            )}
          </div>
        </div>

        <div className="grid gap-3">
          <div className="rounded-lg border border-slate-200 bg-white shadow-sm">
            <div className="flex items-center justify-between gap-2 border-b border-slate-200 px-4 py-2.5 text-sm font-semibold text-ink">
              <span>{zh ? "变更后（After / PR）" : "After (PR branch)"}</span>
              <input
                ref={afterFileRef}
                type="file"
                accept=".mmd,.mermaid,.drawio,.xml,.puml,.sql,.txt"
                onChange={async (event) => {
                  const file = event.target.files?.[0];
                  if (file) setAfter(await file.text());
                  event.target.value = "";
                }}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => afterFileRef.current?.click()}
                className="inline-flex items-center gap-1 rounded border border-slate-200 bg-surface px-2 py-1 text-xs font-medium text-slate-600 hover:border-primary hover:text-primary"
              >
                <FileUp className="h-3.5 w-3.5" />
                {zh ? "载入文件" : "Load file"}
              </button>
            </div>
            <textarea
              value={after}
              onChange={(event) => setAfter(event.target.value)}
              rows={9}
              className="w-full resize-y rounded-b-lg p-4 font-mono text-xs leading-6 text-slate-800 outline-none"
            />
          </div>
          <div
            style={{backgroundImage: "radial-gradient(#cbd5e1 1px, transparent 1px)", backgroundSize: "16px 16px"}}
            className="min-h-64 overflow-auto rounded-lg border border-slate-200 bg-surface p-4"
          >
            {afterSvg ? (
              <div className="diagram-preview-output" dangerouslySetInnerHTML={{__html: afterSvg}} />
            ) : (
              <p className="text-xs text-slate-500">{zh ? "输入有效源码以渲染变更后预览" : "Enter valid source to render After preview"}</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
