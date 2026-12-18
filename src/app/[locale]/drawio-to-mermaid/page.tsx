import {createToolMetadata, ToolPage, type ToolRouteProps} from "../tool-page";

export const generateMetadata = createToolMetadata("drawio-to-mermaid");

export default function DrawioToMermaidPage(props: ToolRouteProps) {
  return <ToolPage {...props} slug="drawio-to-mermaid" />;
}
