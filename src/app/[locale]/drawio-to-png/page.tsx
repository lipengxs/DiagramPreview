import {createToolMetadata, ToolPage, type ToolRouteProps} from "../tool-page";

export const generateMetadata = createToolMetadata("drawio-to-png");

export default function DrawioToPngPage(props: ToolRouteProps) {
  return <ToolPage {...props} slug="drawio-to-png" />;
}
