import {createToolMetadata, ToolPage, type ToolRouteProps} from "../tool-page";

export const generateMetadata = createToolMetadata("mermaid-to-pdf");

export default function MermaidToPdfPage(props: ToolRouteProps) {
  return <ToolPage {...props} slug="mermaid-to-pdf" />;
}
