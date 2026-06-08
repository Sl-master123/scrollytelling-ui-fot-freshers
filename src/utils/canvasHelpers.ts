/**
 * Canvas rendering utilities for the scrollytelling sequence
 */

export interface CanvasFitOptions {
  fit: "cover" | "contain";
  align: "center" | "top-left";
}

/**
 * Calculates dimensions for "object-fit: contain" behavior
 * Scales the image to fit within canvas while maintaining aspect ratio
 */
export function calculateContainFit(
  imageWidth: number,
  imageHeight: number,
  canvasWidth: number,
  canvasHeight: number,
): { x: number; y: number; width: number; height: number } {
  const scale = Math.min(canvasWidth / imageWidth, canvasHeight / imageHeight);
  const scaledWidth = imageWidth * scale;
  const scaledHeight = imageHeight * scale;

  return {
    x: (canvasWidth - scaledWidth) / 2,
    y: (canvasHeight - scaledHeight) / 2,
    width: scaledWidth,
    height: scaledHeight,
  };
}

/**
 * Calculates dimensions for "object-fit: cover" behavior
 * Scales the image to cover the canvas while maintaining aspect ratio
 */
export function calculateCoverFit(
  imageWidth: number,
  imageHeight: number,
  canvasWidth: number,
  canvasHeight: number,
): { x: number; y: number; width: number; height: number } {
  const scale = Math.max(canvasWidth / imageWidth, canvasHeight / imageHeight);
  const scaledWidth = imageWidth * scale;
  const scaledHeight = imageHeight * scale;

  return {
    x: (canvasWidth - scaledWidth) / 2,
    y: (canvasHeight - scaledHeight) / 2,
    width: scaledWidth,
    height: scaledHeight,
  };
}

/**
 * Gets the appropriate canvas context with optimizations
 */
export function getCanvasContext(
  canvas: HTMLCanvasElement,
  options?: { alpha?: boolean; willreadfrequently?: boolean },
): CanvasRenderingContext2D | null {
  return canvas.getContext("2d", {
    alpha: options?.alpha ?? false, // Opaque images for performance
    willReadFrequently: options?.willreadfrequently ?? false,
  });
}

/**
 * Clears the canvas with optional color
 */
export function clearCanvas(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  color?: string,
): void {
  if (color) {
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, width, height);
  } else {
    ctx.clearRect(0, 0, width, height);
  }
}

/**
 * Draws an image to canvas with fit mode
 */
export function drawImageToCanvas(
  ctx: CanvasRenderingContext2D,
  image: HTMLImageElement,
  canvasWidth: number,
  canvasHeight: number,
  fit: "cover" | "contain" = "contain",
): void {
  const dims =
    fit === "cover"
      ? calculateCoverFit(image.width, image.height, canvasWidth, canvasHeight)
      : calculateContainFit(
          image.width,
          image.height,
          canvasWidth,
          canvasHeight,
        );

  ctx.drawImage(image, dims.x, dims.y, dims.width, dims.height);
}

/**
 * Resizes canvas to match device pixel ratio for crispness
 */
export function resizeCanvasForDPR(
  canvas: HTMLCanvasElement,
  rect: DOMRect,
  ctx: CanvasRenderingContext2D,
): void {
  const dpr = window.devicePixelRatio || 1;
  const width = rect.width;
  const height = rect.height;

  if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);
  }
}
