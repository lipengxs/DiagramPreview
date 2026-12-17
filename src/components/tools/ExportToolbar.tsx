"use client";

import {Copy, Download, FileDown, FileText, ImageDown, Link2, Printer, RotateCcw} from "lucide-react";
import {Button} from "@/components/ui/Button";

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
  onShareLink?: () => void;
  onExportSvg: () => void;
  onExportPng: () => void;
  pngScale?: 1 | 2 | 3;
  onPngScaleChange?: (scale: 1 | 2 | 3) => void;
  pngTransparent?: boolean;
  onPngTransparentChange?: (transparent: boolean) => void;
  transparentLabel?: string;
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
  onShareLink,
  onExportSvg,
  onExportPng,
  pngScale = 2,
  onPngScaleChange,
  pngTransparent = false,
  onPngTransparentChange,
  transparentLabel = "Transparent PNG",
  canDownloadFile,
  onDownloadFile,
  onPrint,
  onClear
}: ExportToolbarProps) {
  return (
    <div className="flex flex-wrap items-center gap-2 rounded-lg border border-slate-200 bg-white p-2 shadow-sm">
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
