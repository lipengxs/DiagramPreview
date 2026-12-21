import {convertPlantUmlToMermaid} from "./renderers/plantuml-to-mermaid";
import {convertSqlToMermaidEr} from "./renderers/sql";

export type DiffFormat = "mermaid" | "plantuml" | "sql";

export type DiagramStructure = {
  format: DiffFormat;
  diagramType: string;
  mermaid: string;
  entities: string[];
  edges: string[];
};

export type DiagramDiffReport = {
  before: DiagramStructure;
  after: DiagramStructure;
  addedEntities: string[];
  removedEntities: string[];
  addedEdges: string[];
  removedEdges: string[];
  unchangedEntities: number;
  unchangedEdges: number;
  markdownSummary: string;
};

export function extractStructure(raw: string, format: DiffFormat): DiagramStructure {
  const trimmed = raw.trim();
  if (!trimmed) {
    return {format, diagramType: "empty", mermaid: "", entities: [], edges: []};
  }

  let mermaid = trimmed;
  if (format === "plantuml") {
    mermaid = convertPlantUmlToMermaid(trimmed).mermaid;
  } else if (format === "sql") {
    mermaid = convertSqlToMermaidEr(trimmed).mermaid;
  }

  const lines = mermaid
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith("%%"));

  const header = lines[0] || "unknown";
  const diagramType = header.split(/\s+/)[0] || "diagram";
  const entityMap = new Map<string, string>();
  const edges = new Set<string>();
  const addEntity = (id: string, display?: string) => {
    const cleanId = id.trim();
    if (!cleanId) return;
    const nextDisplay = display ? `${cleanId} (${display.trim()})` : cleanId;
    const existing = entityMap.get(cleanId);
    if (!existing || (display && existing === cleanId)) {
      entityMap.set(cleanId, nextDisplay);
    }
  };

  for (const line of lines.slice(1)) {
    if (/^(end|else|alt|opt|loop|subgraph|direction|autonumber|section|dateFormat|excludes|title)\b/i.test(line)) {
      continue;
    }

    // Sequence messages
    const seqMsg = line.match(/^([\w.-]+)\s*(-->>|->>|-->|->|-x|--x)\s*[+-]?([\w.-]+)\s*:\s*(.+)$/);
    if (seqMsg) {
      addEntity(seqMsg[1]);
      addEntity(seqMsg[3]);
      edges.add(`${seqMsg[1]} -> ${seqMsg[3]}: ${seqMsg[4].trim()}`);
      continue;
    }

    // Participant / actor declarations
    const participant = line.match(/^(?:participant|actor)\s+([\w.-]+)(?:\s+as\s+(.+))?$/i);
    if (participant) {
      addEntity(participant[1], participant[2]);
      continue;
    }

    // ER diagram relations
    const erRel = line.match(/^([\w.-]+)\s+([|}{o]+--[|}{o]+)\s+([\w.-]+)\s*:\s*(.+)$/);
    if (erRel) {
      addEntity(erRel[1]);
      addEntity(erRel[3]);
      edges.add(`${erRel[1]} ${erRel[2]} ${erRel[3]} (${erRel[4].trim()})`);
      continue;
    }

    // ER / Class entity blocks
    const blockStart = line.match(/^(?:class\s+)?([\w.-]+)\s*\{$/);
    if (blockStart) {
      addEntity(blockStart[1]);
      continue;
    }

    // Flowchart / State / Class arrows
    const flowEdge = line.match(/^([\w.-]+)(?:\[[^\]]*\]|\([^)]*\)|\{[^}]*\})?\s*(-->|-.->|==>|<\|--|<\|--|\*--|o--)\s*(?:\|([^|]+)\|)?\s*([\w.-]+)(?:\[[^\]]*\]|\([^)]*\)|\{[^}]*\})?(?:\s*:\s*(.+))?$/);
    if (flowEdge) {
      addEntity(flowEdge[1]);
      addEntity(flowEdge[4]);
      const label = (flowEdge[3] || flowEdge[5] || "").trim();
      edges.add(label ? `${flowEdge[1]} -> ${flowEdge[4]} (${label})` : `${flowEdge[1]} -> ${flowEdge[4]}`);
      continue;
    }

    // Standalone flowchart node declaration
    const nodeDecl = line.match(/^([\w.-]+)\s*(?:\["?([^"\]]+)"?\]|\(\["?([^"\]]+)"?\]\)|\("?([^")]+)"?\)|\{"?([^"}]+)"?\})$/);
    if (nodeDecl) {
      const label = (nodeDecl[2] || nodeDecl[3] || nodeDecl[4] || nodeDecl[5] || "").trim();
      addEntity(nodeDecl[1], label);
    }
  }

  return {
    format,
    diagramType,
    mermaid,
    entities: [...entityMap.values()].sort(),
    edges: [...edges].sort()
  };
}

export function diffDiagrams(beforeRaw: string, afterRaw: string, format: DiffFormat): DiagramDiffReport {
  const before = extractStructure(beforeRaw, format);
  const after = extractStructure(afterRaw, format);

  const beforeEntities = new Set(before.entities);
  const afterEntities = new Set(after.entities);
  const beforeEdges = new Set(before.edges);
  const afterEdges = new Set(after.edges);

  const addedEntities = after.entities.filter((item) => !beforeEntities.has(item));
  const removedEntities = before.entities.filter((item) => !afterEntities.has(item));
  const addedEdges = after.edges.filter((item) => !beforeEdges.has(item));
  const removedEdges = before.edges.filter((item) => !afterEdges.has(item));
  const unchangedEntities = after.entities.filter((item) => beforeEntities.has(item)).length;
  const unchangedEdges = after.edges.filter((item) => beforeEdges.has(item)).length;

  const mdLines = [
    `### Architecture Diagram Diff (${format.toUpperCase()})`,
    `- **Nodes / Entities**: +${addedEntities.length} added, -${removedEntities.length} removed, ${unchangedEntities} unchanged`,
    `- **Edges / Relations**: +${addedEdges.length} added, -${removedEdges.length} removed, ${unchangedEdges} unchanged`
  ];

  if (addedEntities.length) mdLines.push("", "**Added entities:**", ...addedEntities.map((e) => `- \`+ ${e}\``));
  if (removedEntities.length) mdLines.push("", "**Removed entities:**", ...removedEntities.map((e) => `- \`- ${e}\``));
  if (addedEdges.length) mdLines.push("", "**Added relationships:**", ...addedEdges.map((e) => `- \`+ ${e}\``));
  if (removedEdges.length) mdLines.push("", "**Removed relationships:**", ...removedEdges.map((e) => `- \`- ${e}\``));
  if (!addedEntities.length && !removedEntities.length && !addedEdges.length && !removedEdges.length) {
    mdLines.push("", "_No structural node or edge changes detected._");
  }

  return {
    before,
    after,
    addedEntities,
    removedEntities,
    addedEdges,
    removedEdges,
    unchangedEntities,
    unchangedEdges,
    markdownSummary: mdLines.join("\n")
  };
}
