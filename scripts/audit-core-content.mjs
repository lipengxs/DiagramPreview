import fs from "node:fs/promises";

const submissionTargets = {
  en: [
    "text-to-mermaid",
    "mermaid-preview",
    "mermaid-to-drawio",
    "mermaid-to-png",
    "mermaid-to-svg",
    "mermaid-to-pdf",
    "drawio-to-png",
    "mermaid-flowchart-editor",
    "mermaid-sequence-diagram",
    "mermaid-class-diagram",
    "mermaid-state-diagram",
    "mermaid-er-diagram",
    "mermaid-gantt-chart",
    "plantuml-preview",
    "plantuml-to-drawio",
    "plantuml-to-svg",
    "plantuml-to-mermaid",
    "drawio-preview",
    "openapi-to-sequence",
    "api-error-flow-diagram",
    "json-schema-visualizer",
    "json-schema-form-preview"
  ],
  "zh-CN": [
    "text-to-mermaid",
    "mermaid-preview",
    "mermaid-to-drawio",
    "mermaid-to-png",
    "mermaid-to-svg",
    "mermaid-to-pdf",
    "drawio-to-png",
    "mermaid-flowchart-editor",
    "mermaid-sequence-diagram",
    "mermaid-class-diagram",
    "mermaid-state-diagram",
    "mermaid-er-diagram",
    "mermaid-gantt-chart",
    "drawio-preview",
    "plantuml-preview",
    "plantuml-to-svg",
    "plantuml-to-mermaid",
    "d2-preview",
    "openapi-to-sequence",
    "json-schema-visualizer"
  ],
  es: ["protobuf-schema-visualizer", "drawio-preview"],
  fr: ["openapi-to-sequence"],
  de: ["drawio-preview"]
};
const failures = [];

for (const [locale, slugs] of Object.entries(submissionTargets)) {
  const messages = JSON.parse(await fs.readFile(new URL(`../src/messages/${locale}.json`, import.meta.url), "utf8"));
  for (const slug of slugs) {
    const content = messages.tools?.[slug];
    if (!content) {
      failures.push(`${locale}/${slug}: missing tool messages`);
      continue;
    }
    checkCount(locale, slug, "samples", Object.keys(content.samples || {}).length, 3);
    checkCount(locale, slug, "faq", content.faq?.length || 0, 3);
    checkCount(locale, slug, "howToUse", content.howToUse?.length || 0, 3);
    checkCount(locale, slug, "seoBody", content.seoBody?.length || 0, 3);
    checkCount(locale, slug, "deepDives", content.deepDives?.length || 0, 1);
  }
}

if (failures.length) {
  console.error(`Core content audit failed with ${failures.length} issue(s):`);
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log("Core content audit passed: every submitted tool has samples, FAQ, guidance, SEO body, and a tool-specific deep dive.");

function checkCount(locale, slug, field, actual, minimum) {
  if (actual < minimum) failures.push(`${locale}/${slug}: ${field} requires ${minimum}, found ${actual}`);
}
