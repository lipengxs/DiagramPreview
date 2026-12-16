import {createToolMetadata, ToolPage, type ToolRouteProps} from "../tool-page";

export const generateMetadata = createToolMetadata("mermaid-to-svg");

export default function MermaidToSvgPage(props: ToolRouteProps) {
  return <ToolPage {...props} slug="mermaid-to-svg" />;
}
