/**
 * Easing curves mirroring the ones Apple uses on apple.com — a long, soft
 * deceleration with almost no acceleration at the start.
 */
export const easeApple: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const easeAppleSoft: [number, number, number, number] = [
  0.28, 0.11, 0.32, 1,
];

export const durations = {
  fast: 0.5,
  base: 0.9,
  slow: 1.2,
} as const;

/**
 * Elements start animating once a quarter of them is past the fold, so the
 * motion reads as a response to scrolling rather than a page-load effect.
 */
export const viewport = {
  once: true,
  amount: 0.2,
  margin: "0px 0px -12% 0px",
} as const;
