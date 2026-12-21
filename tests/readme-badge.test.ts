import assert from "node:assert/strict";
import {test} from "node:test";
import {readmeBadgeSnippet} from "../src/lib/source-links";

test("readmeBadgeSnippet generates a valid shields.io Markdown link to DiagramPreview", () => {
  const url = "https://diagrampreview.com/en/mermaid-preview#source=flowchart+LR";
  const badge = readmeBadgeSnippet(url);
  assert.match(badge, /^\[!\[Edit in DiagramPreview\]\(https:\/\/img\.shields\.io\/badge\/DiagramPreview-Open_%26_Export-2563eb\)\]\(https:\/\/diagrampreview\.com\/en\/mermaid-preview#source=flowchart\+LR\)$/);
});
