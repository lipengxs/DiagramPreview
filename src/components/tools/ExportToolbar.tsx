"use client";

import {BadgeCheck, ClipboardCopy, Copy, Download, FileDown, FileText, FileUp, FolderPlus, ImageDown, Link2, Palette, Printer, RotateCcw} from "lucide-react";
import {useRef} from "react";
import {Button} from "@/components/ui/Button";
import type {MermaidTheme} from "@/lib/renderers/mermaid";

type ExportToolbarProps = {
  actions: {
    copyCode: string;
    copyHtml: string;
    exportSvg: string;
    exportPng: string;
    exportPdf: string;
    downloadFile?: string;
    copyMarkdown?: string;
    shareLink?: string;
    clear: string;
  };
  canExportSvg: boolean;
  canExportPng: boolean;
  canCopyHtml: boolean;
  canShare?: boolean;
  showCopyHtml?: boolean;
  showExportSvg?: boolean;
  showExportPng?: boolean;
  showPrint?: boolean;
  onCopyCode: () => void;
  onCopyHtml: () => void;
  onCopyMarkdown?: () => void;
  onCopyBadge?: () => void;
  badgeLabel?: string;
  onShareLink?: () => void;
  onExportSvg: () => void;
  onExportPng: () => void;
  onCopyPng?: () => void;
  copyPngLabel?: string;
  pngScale?: 1 | 2 | 3;
  onPngScaleChange?: (scale: 1 | 2 | 3) => void;
  pngTransparent?: boolean;
  onPngTransparentChange?: (transparent: boolean) => void;
  transparentLabel?: string;
  mermaidTheme?: MermaidTheme;
  onMermaidThemeChange?: (theme: MermaidTheme) => void;
  onOpenLocalFile?: (text: string) => void;
  openFileLabel?: string;
  onSendToStudio?: () => void;
  sendToStudioLabel?: string;
  canDownloadFile?: boolean;
  onDownloadFile?: () => void;
  onPrint: () => void;
  onClear: () => void;
};

export function ExportToolbar({
  actions,
  canExportSvg,
  canExportPng,
  canCopyHtml,
  canShare = true,
  showCopyHtml = true,
  showExportSvg = true,
  showExportPng = true,
  showPrint = true,
  onCopyCode,
  onCopyHtml,
  onCopyMarkdown,
  onCopyBadge,
  badgeLabel = "README Badge",
  onShareLink,
  onExportSvg,
  onExportPng,
  onCopyPng,
  copyPngLabel = "Copy PNG",
  pngScale = 2,
  onPngScaleChange,
  pngTransparent = false,
  onPngTransparentChange,
  transparentLabel = "Transparent PNG",
  mermaidTheme,
  onMermaidThemeChange,
  onOpenLocalFile,
  openFileLabel = "Open file",
  onSendToStudio,
  sendToStudioLabel = "Save to Studio",
  canDownloadFile,
  onDownloadFile,
  onPrint,
  onClear
}: ExportToolbarProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  return (
    <div className="flex flex-wrap items-center gap-2 rounded-lg border border-slate-200 bg-white p-2 shadow-sm">
      {onOpenLocalFile ? (
        <>
          <input
            ref={fileInputRef}
            type="file"
            accept=".mmd,.mermaid,.puml,.pu,.plantuml,.sql,.d2,.dot,.gv,.yaml,.yml,.json,.xml,.drawio,.md,.txt,.proto,.graphql,.tf"
            onChange={async (event) => {
              const file = event.target.files?.[0];
              if (!file) return;
              const text = await file.text();
              onOpenLocalFile(text);
              event.target.value = "";
            }}
            className="hidden"
          />
          <Button onClick={() => fileInputRef.current?.click()}>
            <FileUp className="h-4 w-4" />
            {openFileLabel}
          </Button>
        </>
      ) : null}
      <Button onClick={onCopyCode}>
        <Copy className="h-4 w-4" />
        {actions.copyCode}
      </Button>
      {showCopyHtml ? (
        <Button onClick={onCopyHtml} disabled={!canCopyHtml}>
          <FileDown className="h-4 w-4" />
          {actions.copyHtml}
        </Button>
      ) : null}
      {onCopyMarkdown ? (
        <Button onClick={onCopyMarkdown} disabled={!canShare}>
          <FileText className="h-4 w-4" />
          {actions.copyMarkdown ?? "Markdown"}
        </Button>
      ) : null}
      {onCopyBadge ? (
        <Button onClick={onCopyBadge} disabled={!canShare}>
          <BadgeCheck className="h-4 w-4" />
          {badgeLabel}
        </Button>
      ) : null}
      {onShareLink ? (
        <Button onClick={onShareLink} disabled={!canShare}>
          <Link2 className="h-4 w-4" />
          {actions.shareLink ?? "Share"}
        </Button>
      ) : null}
      {showExportSvg ? (
        <Button onClick={onExportSvg} disabled={!canExportSvg}>
          <Download className="h-4 w-4" />
          {actions.exportSvg}
        </Button>
      ) : null}
      {showExportPng ? (
        <div className="inline-flex flex-wrap items-center gap-1 rounded-md border border-slate-200 bg-surface p-0.5">
          <Button onClick={onExportPng} disabled={!canExportPng} className="border-0 shadow-none">
            <ImageDown className="h-4 w-4" />
            {actions.exportPng}
          </Button>
          {onCopyPng ? (
            <Button onClick={onCopyPng} disabled={!canExportPng} className="border-0 shadow-none">
              <ClipboardCopy className="h-4 w-4" />
              {copyPngLabel}
            </Button>
          ) : null}
          {onPngScaleChange ? (
            <select
              aria-label="PNG scale"
              value={pngScale}
              onChange={(event) => onPngScaleChange(Number(event.target.value) as 1 | 2 | 3)}
              className="h-8 rounded border border-slate-200 bg-white px-1.5 text-xs font-semibold text-slate-700 outline-none focus:border-primary"
            >
              <option value={1}>1x</option>
              <option value={2}>2x</option>
              <option value={3}>3x</option>
            </select>
          ) : null}
          {onPngTransparentChange ? (
            <button
              type="button"
              onClick={() => onPngTransparentChange(!pngTransparent)}
              aria-pressed={pngTransparent}
              title={transparentLabel}
              className={
                pngTransparent
                  ? "h-8 rounded border border-primary bg-blue-50 px-2 text-xs font-semibold text-primary"
                  : "h-8 rounded border border-slate-200 bg-white px-2 text-xs font-medium text-slate-600 hover:border-slate-300"
              }
            >
              {transparentLabel}
            </button>
          ) : null}
        </div>
      ) : null}
      {mermaidTheme && onMermaidThemeChange ? (
        <label className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2 py-1 text-xs font-semibold text-slate-700">
          <Palette className="h-3.5 w-3.5 text-primary" />
          <select
            aria-label="Mermaid theme"
            value={mermaidTheme}
            onChange={(event) => onMermaidThemeChange(event.target.value as MermaidTheme)}
            className="h-7 bg-transparent text-xs font-semibold text-slate-700 outline-none"
          >
            <option value="default">Default</option>
            <option value="neutral">Neutral (RFC)</option>
            <option value="dark">Dark</option>
            <option value="forest">Forest</option>
          </select>
        </label>
      ) : null}
      {onSendToStudio ? (
        <Button onClick={onSendToStudio}>
          <FolderPlus className="h-4 w-4 text-primary" />
          {sendToStudioLabel}
        </Button>
      ) : null}
      {actions.downloadFile && onDownloadFile ? (
        <Button onClick={onDownloadFile} disabled={!canDownloadFile}>
          <FileDown className="h-4 w-4" />
          {actions.downloadFile}
        </Button>
      ) : null}
      {showPrint ? (
        <Button onClick={onPrint}>
          <Printer className="h-4 w-4" />
          {actions.exportPdf}
        </Button>
      ) : null}
      <Button onClick={onClear}>
        <RotateCcw className="h-4 w-4" />
        {actions.clear}
      </Button>
    </div>
  );
}
