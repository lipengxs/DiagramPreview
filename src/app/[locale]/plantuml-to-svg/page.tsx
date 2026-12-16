import {createToolMetadata, ToolPage, type ToolRouteProps} from "../tool-page";

export const generateMetadata = createToolMetadata("plantuml-to-svg");

export default function PlantumlToSvgPage(props: ToolRouteProps) {
  return <ToolPage {...props} slug="plantuml-to-svg" />;
}
