import type {DrawioViewerGraph} from "./drawio-viewer-model";
import {parseDrawioDocument} from "./drawio-viewer-parser";

export type DrawioToMermaidResult = {
  mermaid: string;
  nodeCount: number;
  edgeCount: number;
  pageName: string;
  notices: string[];
};

export function drawioGraphToMermaid(graph: DrawioViewerGraph, pageName = "Page-1"): DrawioToMermaidResult {
  if (!graph.nodes.length) {
    throw new Error("No convertible shapes found in the draw.io page.");
  }

  const lines: string[] = ["flowchart LR"];
  const idMap = new Map<string, string>();
  const notices: string[] = [];

  graph.nodes.forEach((node, index) => {
    const mermaidId = `N${index + 1}`;
    idMap.set(node.id, mermaidId);
    const label = sanitizeLabel(node.label || `Node ${index + 1}`);
    lines.push(`  ${formatNode(mermaidId, label, node.shape)}`);
  });

  let edgeCount = 0;
  for (const edge of graph.edges) {
    const from = idMap.get(edge.source);
    const to = idMap.get(edge.target);
    if (!from || !to) {
      notices.push(`Skipped connector without valid source/target endpoints (${edge.id}).`);
      continue;
    }
    const arrow = edge.dashed ? "-.->" : "-->";
    const label = edge.label ? `|${sanitizeEdgeLabel(edge.label)}|` : "";
    lines.push(`  ${from} ${arrow}${label} ${to}`);
    edgeCount++;
  }

  notices.unshift(
    `Converted draw.io page "${pageName}" to Mermaid flowchart (${graph.nodes.length} nodes, ${edgeCount} edges).`
  );

  return {
    mermaid: lines.join("\n"),
    nodeCount: graph.nodes.length,
    edgeCount,
    pageName,
    notices
  };
}

export async function convertDrawioXmlToMermaid(source: string): Promise<DrawioToMermaidResult> {
  const doc = await parseDrawioDocument(source);
  const firstUsable = doc.pages.find((page) => page.graph && page.graph.nodes.length > 0);
  if (!firstUsable?.graph) {
    const firstError = doc.pages.find((page) => page.error)?.error;
    throw new Error(firstError?.message || "No supported shapes found in this .drawio file to convert to Mermaid.");
  }

  const result = drawioGraphToMermaid(firstUsable.graph, firstUsable.name);
  if (doc.pages.length > 1) {
    result.notices.push(`Detected ${doc.pages.length} pages; converted the first supported page ("${firstUsable.name}").`);
  }
  return result;
}

function formatNode(id: string, label: string, shape: DrawioViewerGraph["nodes"][number]["shape"]) {
  const quoted = `"${label}"`;
  if (shape === "diamond") return `${id}{${quoted}}`;
  if (shape === "ellipse") return `${id}([${quoted}])`;
  if (shape === "rounded") return `${id}(${quoted})`;
  return `${id}[${quoted}]`;
}

function sanitizeLabel(value: string) {
  return value.replace(/\s+/g, " ").replace(/"/g, "'").trim();
}

function sanitizeEdgeLabel(value: string) {
  return value.replace(/\s+/g, " ").replace(/\|/g, "/").trim();
}
