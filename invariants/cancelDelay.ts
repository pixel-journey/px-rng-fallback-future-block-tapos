/**
 * Educational eosio::canceldelay payload.
 * Related teaching: deferred / delayed work can be cancelled by the sender
 * before it executes. This lab's future-block jobs are *not* native deferred
 * transactions — canceldelay does not cancel an offline TAPOS job id.
 *
 * Does not broadcast. Does not read the generated_transaction table.
 */

export type Auth = { actor: string; permission: string };

export type ChainAction = {
  account: string;
  name: string;
  authorization: Auth[];
  data: Record<string, unknown>;
};

const NAME = /^(?!.*\.\.)(?!\.)(?!.*\.$)[a-z1-5.]{1,12}$/;

/**
 * canceldelay(canceling_auth, trx_id)
 * canceling_auth is the permission level that originally authorized the delay.
 * trx_id is the deferred transaction id (hex string from chain).
 */
export function buildCancelDelayAction(input: {
  /** Account that signs canceldelay */
  actor: string;
  /** Permission level that matched the deferred auth */
  cancelingPermission: string;
  /** Deferred transaction id (hex). Not a TAPOS job number. */
  trxId: string;
  permission?: string;
}):
  | { ok: false; reason: string }
  | { ok: true; actions: ChainAction[]; executed: false; notes: string[] } {
  if (!NAME.test(input.actor)) {
    return { ok: false, reason: "actor must be an Antelope name" };
  }
  if (!NAME.test(input.cancelingPermission)) {
    return { ok: false, reason: "canceling_auth.permission must be an Antelope name" };
  }
  const trx = input.trxId.trim().toLowerCase();
  if (!/^[0-9a-f]{64}$/.test(trx)) {
    return {
      ok: false,
      reason: "trx_id must be a 64-char hex deferred transaction id",
    };
  }

  return {
    ok: true,
    executed: false,
    notes: [
      "canceldelay targets native deferred transactions, not this lab's offline Job ids.",
      "Host must read the live generated_transaction / deferred queue before packing.",
      "Prefer orng.wax for production randomness when available.",
    ],
    actions: [
      {
        account: "eosio",
        name: "canceldelay",
        authorization: [
          {
            actor: input.actor,
            permission: input.permission ?? "active",
          },
        ],
        data: {
          canceling_auth: {
            actor: input.actor,
            permission: input.cancelingPermission,
          },
          trx_id: trx,
        },
      },
    ],
  };
}

/** Offline TAPOS jobs are cancelled by lab logic, not canceldelay. */
export function cancelDelayIsNotTaposJobCancel(): true {
  return true;
}
