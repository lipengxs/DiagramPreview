import assert from "node:assert/strict";
import {test} from "node:test";
import {convertPlantUmlToMermaid} from "../src/lib/renderers/plantuml-to-mermaid";

test("converts PlantUML sequence diagram with actors, replies, alt blocks, and notes", () => {
  const input = `@startuml
actor User
participant "Web App" as Web
participant Auth
User -> Web : Submit login
Web -> Auth : Verify password
alt Valid
  Auth --> Web : JWT token
else Invalid
  Auth --> Web : 401 Unauthorized
end
note over Web,Auth: Session expires in 15m
@enduml`;

  const result = convertPlantUmlToMermaid(input);
  assert.equal(result.diagramType, "sequence");
  assert.match(result.mermaid, /^sequenceDiagram/m);
  assert.match(result.mermaid, /actor User/);
  assert.match(result.mermaid, /participant Web as Web App/);
  assert.match(result.mermaid, /User->>Web: Submit login/);
  assert.match(result.mermaid, /Auth-->>Web: JWT token/);
  assert.match(result.mermaid, /alt Valid/);
  assert.match(result.mermaid, /Note over Web,Auth: Session expires in 15m/);
});

test("converts PlantUML class diagram with interfaces, members, and cardinality", () => {
  const input = `@startuml
interface PaymentGateway {
  +charge(amount)
}
class StripeGateway {
  +charge(amount)
}
class Order {
  +id: UUID
}
PaymentGateway <|.. StripeGateway
Order "1" *-- "1..*" LineItem : contains
@enduml`;

  const result = convertPlantUmlToMermaid(input);
  assert.equal(result.diagramType, "class");
  assert.match(result.mermaid, /^classDiagram/m);
  assert.match(result.mermaid, /<<interface>>/);
  assert.match(result.mermaid, /PaymentGateway <\|\.\. StripeGateway/);
  assert.match(result.mermaid, /Order "1" \*-- "1\.\.\*" LineItem : contains/);
});

test("converts PlantUML component arrows to Mermaid flowchart", () => {
  const input = `@startuml
[Web App] --> [API Gateway] : HTTPS
[API Gateway] --> [Order Service]
[Order Service] ..> [PostgreSQL] : SQL
@enduml`;

  const result = convertPlantUmlToMermaid(input);
  assert.equal(result.diagramType, "flowchart");
  assert.match(result.mermaid, /^flowchart LR/m);
  assert.match(result.mermaid, /N1\["Web App"\]/);
  assert.match(result.mermaid, /N1 -->\|HTTPS\| N2/);
  assert.match(result.mermaid, /N3 -.->\|SQL\| N4/);
});

test("rejects empty or non-diagram PlantUML input", () => {
  assert.throws(() => convertPlantUmlToMermaid("   "), /Paste PlantUML/);
  assert.throws(() => convertPlantUmlToMermaid("@startuml\n@enduml"), /No convertible/);
});
