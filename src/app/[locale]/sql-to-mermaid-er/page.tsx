import {createToolMetadata, ToolPage, type ToolRouteProps} from "../tool-page";

export const generateMetadata = createToolMetadata("sql-to-mermaid-er");

export default function SqlToMermaidErPage(props: ToolRouteProps) {
  return <ToolPage {...props} slug="sql-to-mermaid-er" />;
}
