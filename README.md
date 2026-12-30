# Future-block TAPOS randomness fallback

Educational delayed resolve using future block id × memo seed. Prefer orng.wax when available.

The expire block is still ready. A job opened at block `100` with a delay of `10` accepts block `142` and expires on `143`, even though the counter is already `0` at `142`. [EXPIRE-BLOCK.md](EXPIRE-BLOCK.md).

| Doc | Role |
| --- | --- |
| [EDUCATION.md](EDUCATION.md) | Timing phases |
| [WORKED-EXAMPLES.md](WORKED-EXAMPLES.md) | Block table |
| [TIPS.md](TIPS.md) | When to use |
| [SECURITY.md](SECURITY.md) | Limits |
| [SOURCES.md](SOURCES.md) | Links |

```bash
npm test
```

MIT — Pixel Journey
