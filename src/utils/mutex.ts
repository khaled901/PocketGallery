// src/utils/mutex.ts
// Runs jobs one after another, never at the same time. Saving, removing and cleaning up
// go through one mutex, so they cannot corrupt each other's database rows or image files.

export type Mutex = { run<T>(job: () => Promise<T> | T): Promise<T> };

export function createMutex(): Mutex {
  let last: Promise<unknown> = Promise.resolve();
  return {
    run<T>(job: () => Promise<T> | T): Promise<T> {
      const result = last.then(job, job); // start after the previous job, even if it failed
      last = result.catch(() => undefined);
      return result;
    },
  };
}
