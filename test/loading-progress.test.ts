import assert from "node:assert/strict";
import test from "node:test";
import { createLoadingProgress } from "../src/lib/loading-progress.ts";

test("a late first frame still starts at zero", () => {
  const advance = createLoadingProgress();
  assert.deepEqual(advance(60_000, true, false), {
    progress: 0,
    complete: false,
  });
  const next = advance(60_016, true, false);
  assert(next.progress > 0 && next.progress < 100);
  assert.equal(next.complete, false);
});

test("a long main-thread stall does not jump straight to the portfolio", () => {
  const advance = createLoadingProgress();
  advance(0, true, false);
  const before = advance(16, true, false);
  const after = advance(5000, true, false);
  assert(after.progress > before.progress && after.progress < 100);
  assert.equal(after.complete, false);
});

test("reduced-motion users see intermediate counter values through completion", () => {
  const advance = createLoadingProgress();
  const values: number[] = [];
  let state;
  for (let time = 0; time <= 1904; time += 16) {
    state = advance(time, true, true);
    values.push(state.progress);
  }
  assert.equal(values[0], 0);
  assert(new Set(values).size > 10);
  assert(values.every((value, i) => i === 0 || value >= values[i - 1]));
  assert.equal(state?.progress, 100);
  assert.equal(state?.complete, true);
});

test("font readiness gates completion without resetting the count", () => {
  const advance = createLoadingProgress();
  let state;
  for (let time = 0; time <= 2400; time += 16)
    state = advance(time, false, false);
  assert(state && state.progress > 0 && state.progress < 100);
  assert.equal(state.complete, false);
  assert.deepEqual(advance(2416, true, false), {
    progress: 100,
    complete: true,
  });
});
