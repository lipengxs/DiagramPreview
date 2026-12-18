import {createToolMetadata, ToolPage, type ToolRouteProps} from "../tool-page";

export const generateMetadata = createToolMetadata("plantuml-to-mermaid");

export default function PlantumlToMermaidPage(props: ToolRouteProps) {
  return <ToolPage {...props} slug="plantuml-to-mermaid" />;
}
