import {createToolMetadata, ToolPage, type ToolRouteProps} from "../tool-page";

export const generateMetadata = createToolMetadata("mermaid-state-diagram");

export default function MermaidStateDiagramPage(props: ToolRouteProps) {
  return <ToolPage {...props} slug="mermaid-state-diagram" />;
}
