import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { blocksUntilExpire, blocksUntilReady, openJob } from "./tapos.ts";

describe("window counters", () => {
  it("delay 10 and default window 32", () => {
    const job = openJob({
      id: 1,
      player: "alice",
      openBlock: 100,
      delayBlocks: 10,
      memoSeed: "abcdef12",
    });
    assert.equal(job.resolveAfter, 110);
    assert.equal(job.expireAt, 142);
    assert.equal(blocksUntilReady(job, 100), 10);
    assert.equal(blocksUntilReady(job, 110), 0);
    assert.equal(blocksUntilExpire(job, 110), 32);
    assert.equal(blocksUntilExpire(job, 142), 0);
  });
});
