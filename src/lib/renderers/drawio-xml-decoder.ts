import {drawioPageXml} from "./drawio-viewer-model";
import {parseDrawioDocument} from "./drawio-viewer-parser";

export type DecodedDrawioResult = {
  xml: string;
  html: string;
  pageCount: number;
  compressedPages: number;
  notices: string[];
};

export function formatXmlPretty(raw: string): string {
  const normalized = raw.replace(/>\s+</g, "><").trim();
  const tokens = normalized.replace(/(>)(<)(\/*)/g, "$1\n$2$3").split("\n");
  let indent = 0;
  const out: string[] = [];

  for (const token of tokens) {
    const line = token.trim();
    if (!line) continue;
    if (/^<\//.test(line)) indent = Math.max(0, indent - 1);
    out.push(`${"  ".repeat(indent)}${line}`);
    if (/^<[^!?/][^>]*[^/]>$/.test(line) && !/<\/[^>]+>$/.test(line)) {
      indent += 1;
    }
  }
  return out.join("\n");
}

export async function decodeDrawioXml(source: string): Promise<DecodedDrawioResult> {
  const doc = await parseDrawioDocument(source);
  const compressedPages = doc.pages.filter((page) => page.compressed).length;

  const pageFragments = doc.pages.map((page) => {
    if (page.modelXml) {
      return `<diagram id="${escapeAttr(page.id)}" name="${escapeAttr(page.name)}">${page.modelXml}</diagram>`;
    }
    const fallback = drawioPageXml(page);
    return fallback || `<diagram id="${escapeAttr(page.id)}" name="${escapeAttr(page.name)}"/>`;
  });

  const combined = `<mxfile host="DiagramPreview" decoded="true">${pageFragments.join("")}</mxfile>`;
  const pretty = formatXmlPretty(combined);
  const html = `<pre class="overflow-auto rounded-lg border border-slate-800 bg-slate-950 p-4 text-xs leading-5 text-slate-100"><code>${escapeHtml(pretty)}</code></pre>`;

  return {
    xml: pretty,
    html,
    pageCount: doc.pages.length,
    compressedPages,
    notices: [
      `Decoded ${doc.pages.length} draw.io page(s) (${compressedPages} compressed) into plain readable XML locally in your browser.`
    ]
  };
}

function escapeAttr(value: string) {
  return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function escapeHtml(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
