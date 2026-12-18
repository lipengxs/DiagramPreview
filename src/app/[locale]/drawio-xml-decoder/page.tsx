import {createToolMetadata, ToolPage, type ToolRouteProps} from "../tool-page";

export const generateMetadata = createToolMetadata("drawio-xml-decoder");

export default function DrawioXmlDecoderPage(props: ToolRouteProps) {
  return <ToolPage {...props} slug="drawio-xml-decoder" />;
}
