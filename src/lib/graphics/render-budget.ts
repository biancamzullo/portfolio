/** Bound backing-store memory on phones, especially for the tall neural field. */
export function canvasRatio(
  width: number,
  height: number,
  dpr: number,
  compact: boolean,
) {
  return Math.min(
    dpr,
    compact ? 1.25 : 1.5,
    compact ? Math.sqrt(900_000 / Math.max(1, width * height)) : Infinity,
  );
}
