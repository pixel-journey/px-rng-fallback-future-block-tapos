import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  blockIdHex,
  isPending,
  isTerminal,
  markReady,
  openJob,
  resolve,
} from "./tapos.ts";

describe("isTerminal", () => {
  it("is true after resolve and after expire", () => {
    const job = openJob({
      id: 1,
      player: "alice",
      openBlock: 100,
      delayBlocks: 10,
      windowBlocks: 5,
      memoSeed: "aabbccdd",
    });
    assert.equal(isPending(job), true);
    assert.equal(isTerminal(job), false);

    const ready = markReady(job, 110);
    assert.equal(ready.ok, true);
    if (!ready.ok) return;
    const resolved = resolve(ready.job, {
      currentBlock: 110,
      blockId: blockIdHex(110),
    });
    assert.equal(resolved.ok, true);
    if (!resolved.ok) return;
    assert.equal(isTerminal(resolved.job), true);

    const late = markReady(job, 200);
    assert.equal(late.ok, true);
    if (!late.ok) return;
    assert.equal(isTerminal(late.job), true);
  });
});
