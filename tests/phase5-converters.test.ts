import assert from "node:assert/strict";
import {test} from "node:test";
import {drawioGraphToMermaid} from "../src/lib/renderers/drawio-to-mermaid";
import {formatXmlPretty} from "../src/lib/renderers/drawio-xml-decoder";
import {convertSqlToMermaidEr} from "../src/lib/renderers/sql";
import type {DrawioViewerGraph} from "../src/lib/renderers/drawio-viewer-model";

test("drawioGraphToMermaid converts nodes, shapes, dashed edges, and labels cleanly", () => {
  const graph: DrawioViewerGraph = {
    title: "System",
    nodes: [
      {id: "2", label: "Browser", shape: "ellipse", x: 0, y: 0, width: 120, height: 60, fill: "#fff", stroke: "#000", color: "#000", strokeWidth: 1, fontSize: 12, dashed: false, textOnly: false},
      {id: "3", label: "Valid?", shape: "diamond", x: 200, y: 0, width: 120, height: 60, fill: "#fff", stroke: "#000", color: "#000", strokeWidth: 1, fontSize: 12, dashed: false, textOnly: false},
      {id: "4", label: "API", shape: "rounded", x: 400, y: 0, width: 120, height: 60, fill: "#fff", stroke: "#000", color: "#000", strokeWidth: 1, fontSize: 12, dashed: false, textOnly: false}
    ],
    edges: [
      {id: "5", source: "2", target: "3", label: "HTTPS", dashed: false, points: [], orthogonal: false, stroke: "#000", color: "#000", strokeWidth: 1, fontSize: 12},
      {id: "6", source: "3", target: "4", label: "Yes", dashed: true, points: [], orthogonal: false, stroke: "#000", color: "#000", strokeWidth: 1, fontSize: 12}
    ]
  };

  const result = drawioGraphToMermaid(graph, "Architecture");
  assert.equal(result.nodeCount, 3);
  assert.equal(result.edgeCount, 2);
  assert.match(result.mermaid, /^flowchart LR/m);
  assert.match(result.mermaid, /N1\(\["Browser"\]\)/);
  assert.match(result.mermaid, /N2\{"Valid\?"\}/);
  assert.match(result.mermaid, /N3\("API"\)/);
  assert.match(result.mermaid, /N1 -->\|HTTPS\| N2/);
  assert.match(result.mermaid, /N2 -.->\|Yes\| N3/);
});

test("formatXmlPretty formats compact draw.io XML with readable indentation", () => {
  const pretty = formatXmlPretty('<mxfile><diagram name="Main"><mxGraphModel><root><mxCell id="0"/></root></mxGraphModel></diagram></mxfile>');
  assert.match(pretty, /^<mxfile>\n  <diagram name="Main">\n    <mxGraphModel>/);
  assert.match(pretty, /<mxCell id="0"\/>/);
});

test("convertSqlToMermaidEr parses CREATE TABLE and foreign keys into Mermaid erDiagram", () => {
  const sql = `
    CREATE TABLE users (id INT PRIMARY KEY, email VARCHAR(255) UNIQUE NOT NULL);
    CREATE TABLE orders (id INT PRIMARY KEY, user_id INT REFERENCES users(id), total DECIMAL(10,2));
  `;
  const result = convertSqlToMermaidEr(sql);
  assert.equal(result.tableCount, 2);
  assert.equal(result.relationCount, 1);
  assert.match(result.mermaid, /^erDiagram/m);
  assert.match(result.mermaid, /users \|\|--o\{ orders : user_id/);
});
