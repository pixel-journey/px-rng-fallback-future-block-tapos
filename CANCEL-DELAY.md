# canceldelay vs offline TAPOS jobs

> **Trust:** `educational-reference`. `invariants/cancelDelay.ts` does not broadcast.

| Mechanism | What it cancels |
| --- | --- |
| `eosio::canceldelay` | A **native deferred transaction** (`trx_id` hex) |
| This lab's `Job` phases | Offline teaching state only — **not** on-chain deferred rows |

```ts
const built = buildCancelDelayAction({
  actor: "alice",
  cancelingPermission: "active",
  trxId: "/* 64-char hex from chain */",
});
```

**Prefer `orng.wax`** for production randomness when available. Future-block TAPOS is a fallback teaching pattern, not a synchronous RNG.

## What this page will not claim

- That canceldelay removes an offline `Job.id` from this repository.
- Live `generated_transaction` table contents without a host read.
- A broadcast from this repository.
