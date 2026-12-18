export type PlantUmlToMermaidResult = {
  diagramType: "sequence" | "class" | "flowchart";
  mermaid: string;
  notices: string[];
};

export function convertPlantUmlToMermaid(rawSource: string): PlantUmlToMermaidResult {
  const trimmed = rawSource.trim();
  if (!trimmed) {
    throw new Error("Paste PlantUML (@startuml ... @enduml) source to convert to Mermaid.");
  }

  const lines = trimmed
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.length > 0 && !line.startsWith("'") && !/^@startuml\b/i.test(line) && !/^@enduml\b/i.test(line));

  if (!lines.length) {
    throw new Error("No convertible PlantUML statements found inside @startuml / @enduml.");
  }

  const notices: string[] = [];
  const filteredLines: string[] = [];
  for (const line of lines) {
    if (/^(skinparam|!theme|!include|hide\s+|show\s+|scale\s+|left to right direction|top to bottom direction)/i.test(line)) {
      notices.push(`Skipped PlantUML styling directive: ${line}`);
      continue;
    }
    filteredLines.push(line);
  }

  const joined = filteredLines.join("\n");
  const isClass =
    /^\s*(abstract\s+)?(class|interface|enum)\s+\w+/im.test(joined) ||
    /(<\|--|--\|>|<\|\.\.|\.\.\|>|\*--|--\*|o--|--o)/.test(joined);

  if (isClass) {
    return convertClassDiagram(filteredLines, notices);
  }

  const isComponent = /\[[^\]]+\]\s*-+>\s*\[[^\]]+\]/.test(joined) && !/^\s*(actor|participant)\b/im.test(joined);
  if (isComponent) {
    return convertFlowchart(filteredLines, notices);
  }

  const isSequence =
    /^\s*(actor|participant|boundary|control|entity|database|collections|queue)\s+/im.test(joined) ||
    /^\s*[\w" .-]+\s*(<-+|--?>|->>|-->>)\s*[\w" .-]+\s*:/m.test(joined);

  if (isSequence) {
    return convertSequenceDiagram(filteredLines, notices);
  }

  return convertFlowchart(filteredLines, notices);
}

function convertSequenceDiagram(lines: string[], notices: string[]): PlantUmlToMermaidResult {
  const out: string[] = ["sequenceDiagram"];
  let convertedCount = 0;

  for (const line of lines) {
    if (/^autonumber\b/i.test(line)) {
      out.push("  autonumber");
      continue;
    }
    if (/^title\s+/i.test(line)) {
      notices.push(`Skipped title line (Mermaid sequenceDiagram titles use YAML frontmatter): ${line}`);
      continue;
    }
    const decl = line.match(/^(actor|participant|boundary|control|entity|database|collections|queue)\s+(?:"([^"]+)"\s+as\s+(\w+)|(\w+)(?:\s+as\s+"?([^"]+)"?)?)/i);
    if (decl) {
      const kind = decl[1].toLowerCase() === "actor" ? "actor" : "participant";
      if (decl[2] && decl[3]) {
        out.push(`  ${kind} ${decl[3]} as ${sanitizeLabel(decl[2])}`);
      } else {
        const id = decl[4];
        const alias = decl[5] ? ` as ${sanitizeLabel(decl[5])}` : "";
        out.push(`  ${kind} ${id}${alias}`);
      }
      convertedCount++;
      continue;
    }

    if (/^(alt|else|opt|loop|par|and|critical|break)\b/i.test(line)) {
      out.push(`  ${line}`);
      convertedCount++;
      continue;
    }
    if (/^end\b/i.test(line)) {
      out.push("  end");
      continue;
    }

    const noteMatch = line.match(/^note\s+(left of|right of|over)\s+([^:]+):\s*(.+)$/i);
    if (noteMatch) {
      out.push(`  Note ${noteMatch[1]} ${noteMatch[2].trim()}: ${sanitizeLabel(noteMatch[3])}`);
      convertedCount++;
      continue;
    }

    const msg = line.match(/^"?([^"<>\-\s][^"<>\-]*?)"?\s*(<--|-<<|<<-|<-|-->>|->>|-->|->)\s*"?([^"<>\-:\s][^"<>\-:]*?)"?\s*(?::\s*(.*))?$/);
    if (msg) {
      const [, rawFrom, arrow, rawTo, rawLabel] = msg;
      const from = sanitizeId(rawFrom);
      const to = sanitizeId(rawTo);
      const label = sanitizeLabel(rawLabel || "message");
      const isReverse = arrow.startsWith("<");
      const isDashed = arrow.includes("--");
      const mermaidArrow = isDashed ? "-->>" : "->>";
      const src = isReverse ? to : from;
      const dst = isReverse ? from : to;
      out.push(`  ${src}${mermaidArrow}${dst}: ${label}`);
      convertedCount++;
      continue;
    }
  }

  if (convertedCount === 0) {
    throw new Error("Could not find convertible PlantUML sequence statements.");
  }

  return {
    diagramType: "sequence",
    mermaid: out.join("\n"),
    notices: [
      `Converted PlantUML sequence diagram to Mermaid (${convertedCount} statements).`,
      ...notices
    ]
  };
}

function convertClassDiagram(lines: string[], notices: string[]): PlantUmlToMermaidResult {
  const out: string[] = ["classDiagram"];
  let inBlock = false;
  let convertedCount = 0;

  for (const line of lines) {
    const classOpen = line.match(/^(?:(abstract)\s+)?(class|interface|enum)\s+"?(\w+)"?\s*(\{)?/i);
    if (classOpen) {
      const isAbstract = Boolean(classOpen[1]);
      const kind = classOpen[2].toLowerCase();
      const name = classOpen[3];
      const hasBrace = Boolean(classOpen[4]);
      if (hasBrace) {
        out.push(`  class ${name} {`);
        if (kind === "interface") out.push("    <<interface>>");
        else if (kind === "enum") out.push("    <<enumeration>>");
        else if (isAbstract) out.push("    <<abstract>>");
        inBlock = true;
      } else {
        out.push(`  class ${name}`);
        if (kind === "interface") out.push(`  <<interface>> ${name}`);
      }
      convertedCount++;
      continue;
    }

    if (inBlock) {
      if (line === "}") {
        out.push("  }");
        inBlock = false;
      } else if (!/^--+$/.test(line)) {
        out.push(`    ${line}`);
      }
      continue;
    }

    const rel = line.match(/^(\w+)\s*(?:"([^"]+)")?\s*(<\|--|--\|>|<\|\.\.|\.\.\|>|\*--|--\*|o--|--o|<--|-->|--)\s*(?:"([^"]+)")?\s*(\w+)(?:\s*:\s*(.+))?$/);
    if (rel) {
      const [, left, leftCard, arrow, rightCard, right, label] = rel;
      const lCard = leftCard ? ` "${leftCard}"` : "";
      const rCard = rightCard ? ` "${rightCard}"` : "";
      const suffix = label ? ` : ${sanitizeLabel(label)}` : "";
      out.push(`  ${left}${lCard} ${arrow}${rCard} ${right}${suffix}`);
      convertedCount++;
    }
  }

  if (inBlock) out.push("  }");

  if (convertedCount === 0) {
    throw new Error("Could not find convertible PlantUML class statements.");
  }

  return {
    diagramType: "class",
    mermaid: out.join("\n"),
    notices: [
      `Converted PlantUML class diagram to Mermaid (${convertedCount} declarations/relations).`,
      ...notices
    ]
  };
}

function convertFlowchart(lines: string[], notices: string[]): PlantUmlToMermaidResult {
  const out: string[] = ["flowchart LR"];
  const nodeIds = new Map<string, string>();
  let edgeCount = 0;

  const ensureNode = (raw: string) => {
    const cleanLabel = raw.replace(/^[\[\("']+|[\]\)"']+$/g, "").trim();
    const existing = nodeIds.get(cleanLabel);
    if (existing) return existing;
    const id = `N${nodeIds.size + 1}`;
    nodeIds.set(cleanLabel, id);
    out.push(`  ${id}["${cleanLabel.replace(/"/g, "'")}"]`);
    return id;
  };

  for (const line of lines) {
    const edge = line.match(/^(\[[^\]]+\]|"[^"]+"|[\w.-]+)\s*(<--|\.\.>|-+>)\s*(\[[^\]]+\]|"[^"]+"|[\w.-]+)(?:\s*:\s*(.+))?$/);
    if (!edge) continue;
    const [, rawFrom, arrow, rawTo, rawLabel] = edge;
    const fromId = ensureNode(rawFrom);
    const toId = ensureNode(rawTo);
    const isReverse = arrow.startsWith("<");
    const isDashed = arrow.includes("..");
    const src = isReverse ? toId : fromId;
    const dst = isReverse ? fromId : toId;
    const connector = isDashed ? "-.->" : "-->";
    const labelPart = rawLabel ? `|${sanitizeLabel(rawLabel)}|` : "";
    out.push(`  ${src} ${connector}${labelPart} ${dst}`);
    edgeCount++;
  }

  if (edgeCount === 0) {
    throw new Error("No convertible PlantUML arrows found. Use sequence, class, or component arrow syntax.");
  }

  return {
    diagramType: "flowchart",
    mermaid: out.join("\n"),
    notices: [
      `Converted PlantUML component/flow diagram to Mermaid flowchart (${nodeIds.size} nodes, ${edgeCount} edges).`,
      ...notices
    ]
  };
}

function sanitizeId(value: string) {
  const cleaned = value.trim().replace(/[^a-zA-Z0-9_]/g, "_");
  return cleaned || "Node";
}

function sanitizeLabel(value: string) {
  return value.trim().replace(/\s+/g, " ");
}
