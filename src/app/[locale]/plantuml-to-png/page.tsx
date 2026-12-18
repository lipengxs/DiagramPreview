import {createToolMetadata, ToolPage, type ToolRouteProps} from "../tool-page";

export const generateMetadata = createToolMetadata("plantuml-to-png");

export default function PlantumlToPngPage(props: ToolRouteProps) {
  return <ToolPage {...props} slug="plantuml-to-png" />;
}
