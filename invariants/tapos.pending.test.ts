import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  isPending,
  isResolved,
  markReady,
  openJob,
  resolve,
  blockIdHex,
} from "./tapos.ts";

describe("isPending", () => {
  it("is true until resolve", () => {
    let job = openJob({
      id: 1,
      player: "alice",
      openBlock: 100,
      delayBlocks: 10,
      memoSeed: "aabbccdd",
    });
    assert.equal(isPending(job), true);
    const ready = markReady(job, 110);
    assert.equal(ready.ok, true);
    if (!ready.ok) return;
    assert.equal(isPending(ready.job), true);
    const done = resolve(ready.job, {
      currentBlock: 110,
      blockId: blockIdHex(110),
    });
    assert.equal(done.ok, true);
    if (!done.ok) return;
    assert.equal(isPending(done.job), false);
    assert.equal(isResolved(done.job), true);
  });
});
