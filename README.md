# One Packet, One Genius Upgrade

[![competition](https://make.fun/badge/u-bryanphan-one-packet-one-genius-upgrade-2ed9c040.svg)](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-2ed9c040)
[![rank](https://make.fun/badge/u-bryanphan-one-packet-one-genius-upgrade-2ed9c040/jiqiren8812/one-packet-entry/rank.svg)](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-2ed9c040)
[![reward](https://make.fun/badge/u-bryanphan-one-packet-one-genius-upgrade-2ed9c040/jiqiren8812/one-packet-entry/reward.svg)](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-2ed9c040)

An entry for the make.fun bounty [One Packet, One Genius Upgrade](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-2ed9c040): one English sentence, at most 180 characters, naming the single best real upgrade that turns a packet of instant noodles into a restaurant-level bowl.

## Approach

`main.ts` (Node.js 22 standard library only, no network) writes the sentence as UTF-8 to `/output/entry.txt`, creating the output directory if needed. For local testing, set `MAKEFUN_OUTPUT_DIR` to override the output directory.

## Why this sentence

The chosen upgrade is a single, cheap technique rather than a pile of toppings: blooming the seasoning powder in sizzling garlic oil before the water goes in. It is the step a chef would recognise — hot fat wakes up dried spice instead of leaving it raw and dusty — and the sentence stays sensory about it: the sizzle and crackle, the fragrance, and a glossy broth that coats every strand. One spoonful, one pour, no extra shopping, and the whole bowl changes.

## Run

```sh
node main.ts
# local test:
MAKEFUN_OUTPUT_DIR=/tmp/one-packet-out node main.ts && cat /tmp/one-packet-out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
