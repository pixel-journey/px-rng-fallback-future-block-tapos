import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { isOpen, openJob } from "./tapos.ts";

describe("isOpen", () => {
  it("is true on a freshly opened job", () => {
    const job = openJob({
      id: 1,
      player: "alice",
      openBlock: 100,
      delayBlocks: 10,
      memoSeed: "aabbccdd",
    });
    assert.equal(isOpen(job), true);
  });
});
