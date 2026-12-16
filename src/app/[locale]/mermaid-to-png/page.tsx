import {createToolMetadata, ToolPage, type ToolRouteProps} from "../tool-page";

export const generateMetadata = createToolMetadata("mermaid-to-png");

export default function MermaidToPngPage(props: ToolRouteProps) {
  return <ToolPage {...props} slug="mermaid-to-png" />;
}
