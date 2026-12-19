"use client";

import {Check, Copy, GitCompareArrows} from "lucide-react";
import {useEffect, useMemo, useState} from "react";
import {diffDiagrams, type DiffFormat} from "@/lib/diagram-diff";
import {renderMermaid} from "@/lib/renderers/mermaid";

type Props = {
  locale: string;
};

const SAMPLES: Record<DiffFormat, {before: string; after: string}> = {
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
  const [format, setFormat] = useState<DiffFormat>("mermaid");
  const [before, setBefore] = useState(SAMPLES.mermaid.before);
  const [after, setAfter] = useState(SAMPLES.mermaid.after);
  const [beforeSvg, setBeforeSvg] = useState("");
  const [afterSvg, setAfterSvg] = useState("");
  const [copied, setCopied] = useState(false);

  const {report, error} = useMemo(() => {
    try {
      return {report: diffDiagrams(before, after, format), error: null};
    } catch (err) {
      return {report: null, error: err instanceof Error ? err.message : String(err)};
    }
  }, [before, after, format]);

  useEffect(() => {
    let active = true;
    if (!report) {
      setBeforeSvg("");
      setAfterSvg("");
      return;
    }
    (async () => {
      try {
        const [bSvg, aSvg] = await Promise.all([
          report.before.mermaid ? renderMermaid(report.before.mermaid).catch(() => "") : Promise.resolve(""),
          report.after.mermaid ? renderMermaid(report.after.mermaid).catch(() => "") : Promise.resolve("")
        ]);
        if (active) {
          setBeforeSvg(bSvg);
          setAfterSvg(aSvg);
        }
      } catch {
        if (active) {
          setBeforeSvg("");
          setAfterSvg("");
        }
      }
    })();
    return () => {
      active = false;
    };
  }, [report]);

  function switchFormat(next: DiffFormat) {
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
          {(["mermaid", "plantuml", "sql"] as DiffFormat[]).map((item) => (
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
              {item === "mermaid" ? "Mermaid" : item === "plantuml" ? "PlantUML" : "SQL DDL"}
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
            <div className="border-b border-slate-200 px-4 py-2.5 text-sm font-semibold text-ink">
              {zh ? "变更前（Before / main）" : "Before (main)"}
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
            <div className="border-b border-slate-200 px-4 py-2.5 text-sm font-semibold text-ink">
              {zh ? "变更后（After / PR）" : "After (PR branch)"}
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
