/*
 * Measures of the sa2taka icon, shared by the markup and the script that moves the
 * eyes. 1 unit = 1px of the original 258px ASCII art.
 */

/** The drawn part of the icon. */
export const PORTRAIT_VIEW_BOX = { x: 38, y: 18, width: 208, height: 240 }

/** The part of the icon that holds the eyes and brows. */
export const EYES_BOX = { x: 76.5, y: 130, width: 66, height: 36 }

/**
 * The eyes, relative to EYES_BOX. In the original the left brow is 5px further
 * right; here both brows sit the same way over their eye.
 */
export const EYES = [
  { cx: 14.5, cy: 25, browX: 16 },
  { cx: 51.5, cy: 25, browX: 53 },
] as const
