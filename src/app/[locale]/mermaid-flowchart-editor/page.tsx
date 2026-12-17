import {createToolMetadata, ToolPage, type ToolRouteProps} from "../tool-page";

export const generateMetadata = createToolMetadata("mermaid-flowchart-editor");

export default function MermaidFlowchartEditorPage(props: ToolRouteProps) {
  return <ToolPage {...props} slug="mermaid-flowchart-editor" />;
}
