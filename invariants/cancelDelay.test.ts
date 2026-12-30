import { describe, expect, it } from "vitest";
import {
  buildCancelDelayAction,
  cancelDelayIsNotTaposJobCancel,
} from "./cancelDelay";

describe("cancelDelay", () => {
  it("builds eosio::canceldelay and refuses bad trx_id", () => {
    const trxId = "a".repeat(64);
    const ok = buildCancelDelayAction({
      actor: "alice",
      cancelingPermission: "active",
      trxId,
    });
    expect(ok.ok).toBe(true);
    if (ok.ok) {
      expect(ok.actions[0].account).toBe("eosio");
      expect(ok.actions[0].name).toBe("canceldelay");
      expect(ok.executed).toBe(false);
      expect(ok.notes.some((n) => n.includes("deferred"))).toBe(true);
    }

    expect(
      buildCancelDelayAction({
        actor: "alice",
        cancelingPermission: "active",
        trxId: "not-hex",
      }).ok
    ).toBe(false);

    expect(cancelDelayIsNotTaposJobCancel()).toBe(true);
  });
});
