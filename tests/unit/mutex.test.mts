// Deterministic tests for the mutex that keeps save, remove and clean-up from overlapping.
import assert from "node:assert/strict";
import test from "node:test";
import { createMutex } from "../../src/utils/mutex.ts";

test("jobs run one after another, in the order they were given", async () => {
  const mutex = createMutex();
  const log: string[] = [];
  const slow = mutex.run(async () => {
    log.push("a start");
    await new Promise((resolve) => setTimeout(resolve, 20));
    log.push("a end");
  });
  const fast = mutex.run(async () => {
    log.push("b start");
    log.push("b end");
  });
  await Promise.all([slow, fast]);
  assert.deepEqual(log, ["a start", "a end", "b start", "b end"]);
});

test("a failed job does not block the next one", async () => {
  const mutex = createMutex();
  const failing = mutex.run(async () => {
    throw new Error("boom");
  });
  await assert.rejects(failing, /boom/);
  assert.equal(await mutex.run(() => 42), 42);
});
