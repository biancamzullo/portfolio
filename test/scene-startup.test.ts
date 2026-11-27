import assert from "node:assert/strict";
import test from "node:test";
import { createStartupQueue } from "../src/lib/graphics/scene-startup.ts";
import { canvasRatio } from "../src/lib/graphics/render-budget.ts";

test("scene startup yields between jobs instead of creating all scenes together", () => {
  const turns: Array<() => void> = [];
  const queue = createStartupQueue((run) => turns.push(run));
  const started: string[] = [];
  queue(() => started.push("hero"));
  queue(() => started.push("about"));
  queue(() => started.push("projects"));
  assert.equal(started.length, 0);
  assert.equal(turns.length, 1);
  turns.shift()!();
  assert.deepEqual(started, ["hero"]);
  assert.equal(turns.length, 1);
  turns.shift()!();
  assert.deepEqual(started, ["hero", "about"]);
  turns.shift()!();
  assert.deepEqual(started, ["hero", "about", "projects"]);
});

test("a closed project never initializes its queued canvas", () => {
  const turns: Array<() => void> = [];
  const queue = createStartupQueue((run) => turns.push(run));
  let closedProjectStarted = false;
  let nextSceneStarted = false;
  const cancel = queue(() => {
    closedProjectStarted = true;
  });
  queue(() => {
    nextSceneStarted = true;
  });
  cancel();
  turns.shift()!();
  assert.equal(closedProjectStarted, false);
  assert.equal(nextSceneStarted, true);
});

test("tall phone artwork stays within its pixel budget", () => {
  const ratio = canvasRatio(350, 5000, 3, true);
  assert(350 * 5000 * ratio ** 2 <= 900_001);
  assert(ratio < 1);
  assert.equal(canvasRatio(390, 844, 3, true), 1.25);
  assert.equal(canvasRatio(1200, 800, 3, false), 1.5);
});
