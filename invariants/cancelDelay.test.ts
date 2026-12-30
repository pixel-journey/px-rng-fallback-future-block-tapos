import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  buildCancelDelayAction,
  cancelDelayIsNotTaposJobCancel,
} from "./cancelDelay.ts";

describe("cancelDelay", () => {
  it("builds eosio::canceldelay and refuses bad trx_id", () => {
    const trxId = "a".repeat(64);
    const ok = buildCancelDelayAction({
      actor: "alice",
      cancelingPermission: "active",
      trxId,
    });
    assert.equal(ok.ok, true);
    if (ok.ok) {
      assert.equal(ok.actions[0].account, "eosio");
      assert.equal(ok.actions[0].name, "canceldelay");
      assert.equal(ok.executed, false);
      assert.equal(ok.notes.some((n) => n.includes("deferred")), true);
    }

    assert.equal(
      buildCancelDelayAction({
        actor: "alice",
        cancelingPermission: "active",
        trxId: "not-hex",
      }).ok
    , false);

    assert.equal(cancelDelayIsNotTaposJobCancel(), true);
  });
});
