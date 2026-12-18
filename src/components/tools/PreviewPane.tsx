"use client";

import {AlertCircle, FileSearch2, Grid3X3, Maximize2, Minimize2, RotateCcw, ZoomIn, ZoomOut} from "lucide-react";
import {useEffect, useState, type ReactNode} from "react";
import type {TreeNode} from "@/lib/renderers/tree";
import {cn} from "@/lib/utils";

type PreviewPaneProps = {
  label: string;
  status: string;
  emptyText: string;
  error?: string;
  html?: string;
  imageUrl?: string;
  onImageLoad?: () => void;
  onImageError?: () => void;
  onRetry?: () => void;
  retryLabel?: string;
  errorAction?: ReactNode;
  tree?: TreeNode;
  fallback?: {
    title: string;
    body: string;
  };
  normalizePreviewHeadings?: boolean;
  className?: string;
  children?: ReactNode;
};

export function PreviewPane({
  label,
  status,
  emptyText,
  error,
  html,
  imageUrl,
  onImageLoad,
  onImageError,
  onRetry,
  retryLabel = "Retry rendering",
  errorAction,
  tree,
  fallback,
  normalizePreviewHeadings,
  className,
  children
}: PreviewPaneProps) {
  const [zoom, setZoom] = useState(1);
  const [showGrid, setShowGrid] = useState(true);
  const [fullscreen, setFullscreen] = useState(false);
  const previewHtml = normalizePreviewHeadings && html ? demotePreviewHeadings(html) : html;
  const hasZoomableContent = Boolean(!error && !fallback && !children && !tree && (imageUrl || previewHtml));

  useEffect(() => {
    if (!fullscreen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setFullscreen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [fullscreen]);

  const zoomPercent = Math.round(zoom * 100);
  const canvasStyle = showGrid && hasZoomableContent
    ? {
        backgroundImage: "radial-gradient(#cbd5e1 1px, transparent 1px)",
        backgroundSize: "16px 16px"
      }
    : undefined;

  const contentNode = error ? (
    <div className="flex items-start gap-3 rounded-md border border-red-200 bg-red-50 p-4 text-sm leading-6 text-red-700">
      <AlertCircle className="mt-0.5 h-5 w-5 flex-none" />
      <div>
        <p>{error}</p>
        {onRetry || errorAction ? (
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {onRetry ? <button type="button" onClick={onRetry} className="rounded-md border border-red-300 bg-white px-3 py-2 font-semibold hover:bg-red-100">{retryLabel}</button> : null}
            {errorAction}
          </div>
        ) : null}
      </div>
    </div>
  ) : fallback ? (
    <div className="flex h-full min-h-80 flex-col items-center justify-center rounded-md border border-dashed border-slate-300 bg-surface p-6 text-center">
      <FileSearch2 className="h-10 w-10 text-primary" />
      <h2 className="mt-4 text-base font-semibold text-ink">{fallback.title}</h2>
      <p className="mt-2 max-w-md text-sm leading-6 text-slate-600">{fallback.body}</p>
    </div>
  ) : children ? (
    children
  ) : tree ? (
    <TreeView node={tree} />
  ) : imageUrl ? (
    <div className="flex h-full min-h-80 items-center justify-center">
      <img
        src={imageUrl}
        alt={label}
        style={zoom !== 1 ? {transform: `scale(${zoom})`, transformOrigin: "top center"} : undefined}
        className="max-h-full max-w-full transition-transform"
        onLoad={onImageLoad}
        onError={onImageError}
      />
    </div>
  ) : previewHtml ? (
    <div
      style={zoom !== 1 ? {transform: `scale(${zoom})`, transformOrigin: "top left"} : undefined}
      className="markdown-preview diagram-preview-output transition-transform"
      dangerouslySetInnerHTML={{__html: previewHtml}}
    />
  ) : (
    <div className="flex h-full min-h-80 items-center justify-center rounded-md border border-dashed border-slate-300 bg-surface p-6 text-center text-sm text-slate-500">
      {emptyText}
    </div>
  );

  const controls = hasZoomableContent ? (
    <div className="flex flex-wrap items-center gap-1">
      <button
        type="button"
        aria-label="Zoom out"
        onClick={() => setZoom((value) => Math.max(0.5, Number((value - 0.25).toFixed(2))))}
        className="inline-flex h-7 w-7 items-center justify-center rounded border border-slate-200 bg-white text-slate-600 hover:border-primary hover:text-primary"
      >
        <ZoomOut className="h-3.5 w-3.5" />
      </button>
      <button
        type="button"
        aria-label="Reset zoom"
        onClick={() => setZoom(1)}
        className="inline-flex h-7 items-center gap-1 rounded border border-slate-200 bg-white px-2 text-xs font-semibold text-slate-600 hover:border-primary hover:text-primary"
      >
        {zoom !== 1 ? <RotateCcw className="h-3 w-3" /> : null}
        <span>{zoomPercent}%</span>
      </button>
      <button
        type="button"
        aria-label="Zoom in"
        onClick={() => setZoom((value) => Math.min(2, Number((value + 0.25).toFixed(2))))}
        className="inline-flex h-7 w-7 items-center justify-center rounded border border-slate-200 bg-white text-slate-600 hover:border-primary hover:text-primary"
      >
        <ZoomIn className="h-3.5 w-3.5" />
      </button>
      <button
        type="button"
        aria-label="Toggle canvas grid"
        aria-pressed={showGrid}
        onClick={() => setShowGrid((value) => !value)}
        className={cn(
          "inline-flex h-7 w-7 items-center justify-center rounded border text-slate-600",
          showGrid ? "border-primary bg-blue-50 text-primary" : "border-slate-200 bg-white hover:border-primary hover:text-primary"
        )}
      >
        <Grid3X3 className="h-3.5 w-3.5" />
      </button>
      <button
        type="button"
        aria-label={fullscreen ? "Exit fullscreen" : "Fullscreen preview"}
        onClick={() => setFullscreen((value) => !value)}
        className="inline-flex h-7 w-7 items-center justify-center rounded border border-slate-200 bg-white text-slate-600 hover:border-primary hover:text-primary"
      >
        {fullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
      </button>
    </div>
  ) : null;

  return (
    <div
      className={cn(
        fullscreen
          ? "fixed inset-4 z-50 flex flex-col overflow-hidden rounded-lg border border-slate-300 bg-white shadow-2xl"
          : "flex min-h-[520px] flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm",
        !fullscreen && className
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-4 py-3">
        <span className="text-sm font-semibold text-ink">{label}</span>
        <div className="flex flex-wrap items-center gap-2">
          {controls}
          <span className="rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600">{status}</span>
        </div>
      </div>
      <div
        style={canvasStyle}
        className="min-h-0 flex-1 overflow-auto bg-gradient-to-b from-white to-surface p-4"
      >
        {contentNode}
      </div>
    </div>
  );
}

function demotePreviewHeadings(value: string) {
  return value
    .replace(/<h2(\s|>)/gi, "<h3$1")
    .replace(/<\/h2>/gi, "</h3>")
    .replace(/<h1(\s|>)/gi, "<h3$1")
    .replace(/<\/h1>/gi, "</h3>");
}

function TreeView({node}: {node: TreeNode}) {
  return (
    <div className="rounded-md border border-slate-200 bg-surface p-4 font-mono text-sm">
      <TreeNodeView node={node} depth={0} />
    </div>
  );
}

function TreeNodeView({node, depth}: {node: TreeNode; depth: number}) {
  return (
    <div>
      <div className="flex items-start gap-2 py-1" style={{paddingLeft: depth * 18}}>
        <span className="rounded bg-white px-1.5 py-0.5 font-semibold text-primary ring-1 ring-slate-200">{node.key}</span>
        {node.value ? <span className="break-all text-slate-600">{node.value}</span> : null}
      </div>
      {node.children?.map((child, index) => (
        <TreeNodeView key={`${child.key}-${index}`} node={child} depth={depth + 1} />
      ))}
    </div>
  );
}
