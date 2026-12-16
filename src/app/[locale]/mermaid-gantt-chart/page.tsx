import {createToolMetadata, ToolPage, type ToolRouteProps} from "../tool-page";

export const generateMetadata = createToolMetadata("mermaid-gantt-chart");

export default function MermaidGanttChartPage(props: ToolRouteProps) {
  return <ToolPage {...props} slug="mermaid-gantt-chart" />;
}
