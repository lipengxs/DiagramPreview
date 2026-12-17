import {createToolMetadata, ToolPage, type ToolRouteProps} from "../tool-page";

export const generateMetadata = createToolMetadata("mermaid-class-diagram");

export default function MermaidClassDiagramPage(props: ToolRouteProps) {
  return <ToolPage {...props} slug="mermaid-class-diagram" />;
}
