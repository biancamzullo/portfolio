type Work = { run: () => void; cancelled: boolean };

/** Admit one scene per browser yield, rather than starting every canvas at once. */
export function createStartupQueue(schedule: (run: () => void) => void) {
  const queue: Work[] = [];
  let pending = false;
  function pump() {
    if (pending || !queue.length) return;
    pending = true;
    schedule(() => {
      pending = false;
      let work = queue.shift();
      while (work?.cancelled) work = queue.shift();
      try {
        work?.run();
      } finally {
        pump();
      }
    });
  }
  return (run: () => void) => {
    const work = { run, cancelled: false };
    queue.push(work);
    pump();
    return () => {
      work.cancelled = true;
    };
  };
}

export const scheduleSceneStartup = createStartupQueue((run) => {
  if (typeof window.requestIdleCallback === "function") {
    window.requestIdleCallback(run, { timeout: 250 });
  } else {
    requestAnimationFrame(() => setTimeout(run, 0));
  }
});
