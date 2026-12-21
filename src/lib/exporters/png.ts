export type PngExportOptions = {
  scale?: 1 | 2 | 3;
  transparent?: boolean;
};

export async function svgToPngBlob(svg: string, options: PngExportOptions = {}): Promise<Blob> {
  const requestedScale = options.scale ?? 2;
  const transparent = options.transparent ?? false;
  const image = new Image();
  const parsedSvg = new DOMParser().parseFromString(svg, "image/svg+xml");
  const root = parsedSvg.documentElement;
  if (parsedSvg.querySelector("parsererror") || root.localName !== "svg") {
    throw new Error("Unable to load SVG for PNG export.");
  }
  const viewBox = root.getAttribute("viewBox")?.trim().split(/[\s,]+/).map(Number);
  if (viewBox?.length === 4 && viewBox.every(Number.isFinite) && viewBox[2] > 0 && viewBox[3] > 0) {
    // Responsive Mermaid SVGs need concrete image dimensions outside the page.
    if (!root.hasAttribute("width") || root.getAttribute("width")?.includes("%")) root.setAttribute("width", String(Math.ceil(viewBox[2])));
    if (!root.hasAttribute("height") || root.getAttribute("height")?.includes("%")) root.setAttribute("height", String(Math.ceil(viewBox[3])));
  }
  // Chromium taints canvases for blob SVGs containing Mermaid's foreignObject labels.
  const url = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(new XMLSerializer().serializeToString(root));

  try {
    await new Promise<void>((resolve, reject) => {
      const timeout = setTimeout(() => reject(new Error("SVG loading timed out during PNG export.")), 10_000);
      image.onload = () => {clearTimeout(timeout); resolve();};
      image.onerror = () => {clearTimeout(timeout); reject(new Error("Unable to load SVG for PNG export."));};
      image.src = url;
    });

    const baseWidth = image.naturalWidth;
    const baseHeight = image.naturalHeight;
    if (!baseWidth || !baseHeight || baseWidth > 8192 || baseHeight > 8192 || baseWidth * baseHeight > 16_777_216) {
      throw new Error("The image is too large for PNG export. Download SVG or split the diagram.");
    }

    let scale = requestedScale;
    while (scale > 1 && (baseWidth * scale > 8192 || baseHeight * scale > 8192 || baseWidth * baseHeight * scale * scale > 16_777_216)) {
      scale -= 1;
    }

    const canvas = document.createElement("canvas");
    canvas.width = Math.round(baseWidth * scale);
    canvas.height = Math.round(baseHeight * scale);
    const context = canvas.getContext("2d");

    if (!context) {
      throw new Error("Canvas is not available.");
    }

    if (!transparent) {
      context.fillStyle = "#ffffff";
      context.fillRect(0, 0, canvas.width, canvas.height);
    }
    context.scale(scale, scale);
    context.drawImage(image, 0, 0);

    return await new Promise<Blob>((resolve, reject) =>
      canvas.toBlob((value) => (value ? resolve(value) : reject(new Error("Unable to create a PNG image."))), "image/png")
    );
  } finally {
    image.onload = null;
    image.onerror = null;
  }
}

export async function downloadSvgAsPng(svg: string, filename: string, options: PngExportOptions = {}) {
  const blob = await svgToPngBlob(svg, options);
  const pngUrl = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = pngUrl;
  anchor.download = filename;
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(pngUrl), 1000);
}

export async function copySvgAsPng(svg: string, options: PngExportOptions = {}) {
  if (typeof ClipboardItem === "undefined" || !navigator.clipboard?.write) {
    throw new Error("Image clipboard copy is not supported in this browser. Use Export PNG instead.");
  }
  const blob = await svgToPngBlob(svg, options);
  await navigator.clipboard.write([new ClipboardItem({"image/png": blob})]);
}
