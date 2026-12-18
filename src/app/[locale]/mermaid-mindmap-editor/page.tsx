import {createToolMetadata, ToolPage, type ToolRouteProps} from "../tool-page";

export const generateMetadata = createToolMetadata("mermaid-mindmap-editor");

export default function MermaidMindmapEditorPage(props: ToolRouteProps) {
  return <ToolPage {...props} slug="mermaid-mindmap-editor" />;
}
