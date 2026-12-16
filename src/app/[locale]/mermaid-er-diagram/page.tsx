import {createToolMetadata, ToolPage, type ToolRouteProps} from "../tool-page";

export const generateMetadata = createToolMetadata("mermaid-er-diagram");

export default function MermaidErDiagramPage(props: ToolRouteProps) {
  return <ToolPage {...props} slug="mermaid-er-diagram" />;
}
