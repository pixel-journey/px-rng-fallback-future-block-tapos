import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  blockIdHex,
  isOpen,
  isReady,
  isResolved,
  markReady,
  openJob,
  resolve,
} from "./tapos.ts";

describe("isReady / isResolved", () => {
  it("tracks phase from open to ready to resolved", () => {
    const job = openJob({
      id: 1,
      player: "alice",
      openBlock: 100,
      delayBlocks: 10,
      windowBlocks: 32,
      memoSeed: "aabbccdd",
    });
    assert.equal(isOpen(job), true);
    assert.equal(isReady(job), false);
    const ready = markReady(job, 110);
    assert.equal(ready.ok, true);
    if (!ready.ok) return;
    assert.equal(isReady(ready.job), true);
    const done = resolve(ready.job, {
      currentBlock: 110,
      blockId: blockIdHex(110),
    });
    assert.equal(done.ok, true);
    if (!done.ok) return;
    assert.equal(isResolved(done.job), true);
  });
});
