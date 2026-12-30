# The expire block is still ready

A job opened at block `100` with a delay of `10` and the default window of `32` becomes ready at `110` and expires at `142`.

| Block | `blocksUntilExpire` | `markReady` |
| --- | --- | --- |
| `142` | `0` | `ready` |
| `143` | `0` | `expired` |

The counter is already `0` on the expire block, but the action still accepts that block. The check is `currentBlock > expireAt`, not `>=`. Block `143` is the first expired block.

This file does not read a chain block id.
