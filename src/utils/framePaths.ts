/**
 * Frame utility functions for the scrollytelling sequence
 */

/**
 * Generates a frame filename with zero-padded index
 * @param index Frame index (0-120)
 * @returns Filename like "00001.png" (5-digit, starting from 1)
 */
export function getFrameFilename(index: number): string {
  const paddedIndex = (index + 1).toString().padStart(5, "0");
  return `${paddedIndex}.png`;
}

/**
 * Generates a complete frame URL
 * @param index Frame index (0-120)
 * @param basePath Base path to frames directory (default: "/frames")
 * @returns Full URL like "/frames/00001.png"
 */
export function getFrameUrl(
  index: number,
  basePath: string = "/frames",
): string {
  return `${basePath}/${getFrameFilename(index)}`;
}

/**
 * Determines which narrative section a frame belongs to
 * @param frameIndex Frame index (0-120)
 * @returns Object with section info
 */
export function getFrameSection(frameIndex: number): {
  section: "entrance" | "portal" | "stageReveal";
  chapter: string;
  percentage: number;
} {
  const percentage = (frameIndex / 120) * 100;

  if (frameIndex <= 40) {
    return {
      section: "entrance",
      chapter: "Entrance",
      percentage,
    };
  } else if (frameIndex <= 80) {
    return {
      section: "portal",
      chapter: "Portal",
      percentage,
    };
  } else {
    return {
      section: "stageReveal",
      chapter: "Stage Reveal",
      percentage,
    };
  }
}

/**
 * Clamps a frame index to valid range
 * @param index Desired frame index
 * @param totalFrames Total number of frames (default: 121)
 * @returns Clamped frame index
 */
export function clampFrameIndex(
  index: number,
  totalFrames: number = 121,
): number {
  return Math.max(0, Math.min(index, totalFrames - 1));
}

/**
 * Converts scroll progress (0.0-1.0) to frame index
 * @param progress Scroll progress from Framer Motion (0.0-1.0)
 * @param totalFrames Total number of frames
 * @returns Frame index
 */
export function scrollProgressToFrameIndex(
  progress: number,
  totalFrames: number = 121,
): number {
  const index = progress * (totalFrames - 1);
  return clampFrameIndex(Math.round(index), totalFrames);
}
