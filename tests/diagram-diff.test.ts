import assert from "node:assert/strict";
import {test} from "node:test";
import {diffDiagrams} from "../src/lib/diagram-diff";

test("diffDiagrams detects added and removed Mermaid nodes and edges", () => {
  const before = `flowchart LR
  Web --> API
  API --> DB`;
  const after = `flowchart LR
  Web --> Gateway
  Gateway --> API
  API --> Cache
  API --> DB`;

  const report = diffDiagrams(before, after, "mermaid");
  assert.deepEqual(report.addedEntities, ["Cache", "Gateway"]);
  assert.deepEqual(report.removedEntities, []);
  assert.ok(report.addedEdges.includes("API -> Cache"));
  assert.ok(report.removedEdges.includes("Web -> API"));
  assert.match(report.markdownSummary, /\+2 added/);
});

test("diffDiagrams compares SQL DDL schemas structurally", () => {
  const before = "CREATE TABLE users (id INT PRIMARY KEY, email TEXT);";
  const after = "CREATE TABLE users (id INT PRIMARY KEY, email TEXT);\nCREATE TABLE orders (id INT PRIMARY KEY, user_id INT REFERENCES users(id));";

  const report = diffDiagrams(before, after, "sql");
  assert.ok(report.addedEntities.includes("orders"));
  assert.ok(report.addedEdges.some((e) => e.includes("users") && e.includes("orders")));
});

test("diffDiagrams compares PlantUML sequence diagrams structurally", () => {
  const before = "@startuml\nClient -> API : GET /items\nAPI --> Client : 200 OK\n@enduml";
  const after = "@startuml\nClient -> API : GET /items\nAPI -> Cache : GET key\nCache --> API : miss\nAPI --> Client : 200 OK\n@enduml";

  const report = diffDiagrams(before, after, "plantuml");
  assert.ok(report.addedEntities.includes("Cache"));
  assert.ok(report.addedEdges.some((e) => e.includes("API -> Cache")));
});
