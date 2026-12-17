"use client";

import {Download, ImageDown} from "lucide-react";
import {useEffect, useState} from "react";
import {downloadSvgAsPng} from "@/lib/exporters/png";
import {downloadText} from "@/lib/exporters/svg";
import {renderMermaid} from "@/lib/renderers/mermaid";

type TemplateLivePreviewProps = {
  slug: string;
  title: string;
  source: string;
  isChineseLocale: boolean;
};

function detectPreviewKind(source: string): "mermaid" | "plantuml" | null {
  const trimmed = source.trim();
  if (/^(flowchart|graph|sequenceDiagram|classDiagram|stateDiagram|stateDiagram-v2|erDiagram|gantt|journey|pie)\b/i.test(trimmed)) {
    return "mermaid";
  }
  if (/^@startuml\b/i.test(trimmed)) {
    return "plantuml";
  }
  return null;
}

export function TemplateLivePreview({slug, title, source, isChineseLocale}: TemplateLivePreviewProps) {
  const kind = detectPreviewKind(source);
  const [svg, setSvg] = useState<string | null>(null);
  const [loading, setLoading] = useState(Boolean(kind));
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!kind) return;
    let active = true;
    setLoading(true);
    setFailed(false);

    (async () => {
      try {
        if (kind === "mermaid") {
          const rendered = await renderMermaid(source);
          if (active) setSvg(rendered);
        } else {
          const response = await fetch("/api/tools/plantuml", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({source})
          });
          if (!response.ok) throw new Error("PlantUML render failed");
          const data = (await response.json()) as {svg?: string};
          if (!data.svg) throw new Error("Missing SVG");
          const DOMPurify = (await import("dompurify")).default;
          const clean = DOMPurify.sanitize(data.svg, {USE_PROFILES: {svg: true, svgFilters: true}});
          if (active) setSvg(clean);
        }
      } catch {
        if (active) setFailed(true);
      } finally {
        if (active) setLoading(false);
      }
    })();

    return () => {
      active = false;
    };
  }, [kind, source]);

  if (!kind || failed) {
    return null;
  }

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-ink">
            {isChineseLocale ? "实时渲染预览" : "Live diagram preview"}
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            {isChineseLocale ? "可直接导出高清 2x PNG 或矢量 SVG，或点击上方按钮进入编辑器修改。" : "Download crisp 2x PNG or vector SVG directly, or open in the editor above to customize."}
          </p>
        </div>
        {svg ? (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => downloadText(`${slug}.svg`, svg, "image/svg+xml;charset=utf-8")}
              className="inline-flex h-9 items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 hover:border-primary hover:text-primary"
            >
              <Download className="h-3.5 w-3.5" />
              {isChineseLocale ? "导出 SVG" : "Export SVG"}
            </button>
            <button
              type="button"
              onClick={() => void downloadSvgAsPng(svg, `${slug}.png`, {scale: 2})}
              className="inline-flex h-9 items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 hover:border-primary hover:text-primary"
            >
              <ImageDown className="h-3.5 w-3.5" />
              {isChineseLocale ? "导出 PNG (2x)" : "Export PNG (2x)"}
            </button>
          </div>
        ) : null}
      </div>
      <div
        aria-label={title}
        style={{
          backgroundImage: "radial-gradient(#cbd5e1 1px, transparent 1px)",
          backgroundSize: "16px 16px"
        }}
        className="mt-4 flex min-h-60 items-center justify-center overflow-auto rounded-lg border border-slate-200 bg-surface p-6"
      >
        {loading ? (
          <span className="text-sm text-slate-500">{isChineseLocale ? "正在渲染图表..." : "Rendering diagram preview..."}</span>
        ) : svg ? (
          <div className="diagram-preview-output max-w-full" dangerouslySetInnerHTML={{__html: svg}} />
        ) : null}
      </div>
    </section>
  );
}
