import type {ToolConfig} from "@/config/tools";

export const MAX_SOURCE_FRAGMENT_BYTES = 32 * 1024;

// URLSearchParams produces ASCII percent encoding, so length is the encoded byte count.
export function sourceFragmentBytes(source: string) {
  return source.trim() ? 1 + sourceHash(source).length : 0;
}

export function boundedSourceUrl(path: string, source: string) {
  const tooLarge = sourceFragmentBytes(source) > MAX_SOURCE_FRAGMENT_BYTES;
  return {href: sourceUrl(path, tooLarge ? "" : source), tooLarge};
}

export function sourceUrl(path: string, source: string) {
  const url = new URL(path, "https://diagrampreview.com");
  if (source.trim()) {
    url.hash = sourceHash(source);
  }
  return `${url.pathname}${url.search}${url.hash}`;
}

export function absoluteSourceUrl(origin: string, pathname: string, source: string) {
  const url = new URL(pathname, origin);
  if (source.trim()) {
    url.hash = sourceHash(source);
  }
  return url.toString();
}

export function sharedSourceFromUrl(value: string) {
  const url = new URL(value);
  const hashSource = new URLSearchParams(url.hash.replace(/^#/, "")).get("source");
  return hashSource || url.searchParams.get("source") || "";
}

function sourceHash(source: string) {
  const params = new URLSearchParams();
  params.set("source", source);
  return params.toString();
}

export function markdownSnippet(source: string, url: string, renderer: ToolConfig["renderer"]) {
  const language = markdownLanguage(renderer);
  return `\`\`\`${language}\n${source.trim()}\n\`\`\`\n\nPreview and export this diagram: ${url}`;
}

export function readmeBadgeSnippet(url: string, label = "Edit in DiagramPreview") {
  const safeLabel = label.replace(/[\[\]]/g, "");
  return `[![${safeLabel}](https://img.shields.io/badge/DiagramPreview-Open_%26_Export-2563eb)](${url})`;
}

function markdownLanguage(renderer: ToolConfig["renderer"]) {
  if (renderer === "mermaid" || renderer === "openapi" || renderer === "sql") return "mermaid";
  if (renderer === "plantuml") return "plantuml";
  if (renderer === "json" || renderer === "json-schema") return "json";
  if (renderer === "yaml" || renderer === "kubernetes" || renderer === "docker-compose") return "yaml";
  if (renderer === "xml" || renderer === "drawio") return "xml";
  if (renderer === "protobuf") return "proto";
  if (renderer === "graphql") return "graphql";
  return "text";
}
