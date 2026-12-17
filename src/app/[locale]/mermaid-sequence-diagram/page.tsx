import {createToolMetadata, ToolPage, type ToolRouteProps} from "../tool-page";

export const generateMetadata = createToolMetadata("mermaid-sequence-diagram");

export default function MermaidSequenceDiagramPage(props: ToolRouteProps) {
  return <ToolPage {...props} slug="mermaid-sequence-diagram" />;
}
