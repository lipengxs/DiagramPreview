import {createToolMetadata, ToolPage, type ToolRouteProps} from "../tool-page";

export const generateMetadata = createToolMetadata("mermaid-gitgraph-editor");

export default function MermaidGitgraphEditorPage(props: ToolRouteProps) {
  return <ToolPage {...props} slug="mermaid-gitgraph-editor" />;
}
