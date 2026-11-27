/** Start on the first painted frame, and never skip the intro after a long task. */
export function createLoadingProgress(duration = 1800) {
  let previous: number | undefined;
  let elapsed = 0;

  return (now: number, ready: boolean, reducedMotion: boolean) => {
    if (previous !== undefined) {
      elapsed += Math.min(80, Math.max(0, now - previous));
    }
    previous = now;
    const fraction = Math.min(1, elapsed / duration);
    const amount = Math.min(
      ready ? 100 : 92,
      100 * fraction * fraction * (3 - 2 * fraction),
    );
    return {
      // Reduced motion keeps the counter, without continuous fill or flickering digits.
      progress: reducedMotion ? Math.floor(amount / 5) * 5 : amount,
      complete: fraction === 1 && ready,
    };
  };
}
