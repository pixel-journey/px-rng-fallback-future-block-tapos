import assert from "node:assert/strict";
import test from "node:test";
import { blocksUntilExpire, markReady, openJob } from "./tapos.ts";

test("the expire block is still ready, and the next block is not", () => {
  const job = openJob({
    id: 1,
    player: "alice",
    openBlock: 100,
    delayBlocks: 10,
    memoSeed: "abcdef12",
  });
  assert.equal(job.expireAt, 142);
  assert.equal(blocksUntilExpire(job, 142), 0);
  const onExpire = markReady(job, 142);
  assert.equal(onExpire.ok, true);
  if (!onExpire.ok) return;
  assert.equal(onExpire.job.phase, "ready");
  const after = markReady(job, 143);
  assert.equal(after.ok, true);
  if (!after.ok) return;
  assert.equal(after.job.phase, "expired");
});
