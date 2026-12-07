import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { isExpired, isOpen, markReady, openJob } from "./tapos.ts";

describe("isExpired", () => {
  it("is false on open and true after window miss", () => {
    const job = openJob({
      id: 1,
      player: "alice",
      openBlock: 100,
      delayBlocks: 10,
      windowBlocks: 5,
      memoSeed: "aabbccdd",
    });
    assert.equal(isOpen(job), true);
    assert.equal(isExpired(job), false);
    // resolveAfter = 110, expireAt = 115; block 200 is past window
    const row = markReady(job, 200);
    assert.equal(row.ok, true);
    if (!row.ok) return;
    assert.equal(isExpired(row.job), true);
    assert.equal(isOpen(row.job), false);
  });
});
