# Turn $25 Into More in 7 Days: One Line

[![make.fun · u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e](https://make.fun/badge/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e.svg)](https://make.fun/bounty/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e?utm_source=github&utm_medium=readme&utm_campaign=u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e)
[![rank](https://make.fun/badge/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e/ffyhere-dot/turn-25-into-more/rank.svg)](https://make.fun/bounty/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e)
[![reward](https://make.fun/badge/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e/ffyhere-dot/turn-25-into-more/reward.svg)](https://make.fun/bounty/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e?utm_source=github&utm_medium=readme&utm_campaign=u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e)

One line on how to turn $25 into more money within 7 days, for the make.fun
competition `u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e`
(prize $2, judged pairwise by an AI judge against a published brief).

## Entry (221 characters)

> Spend $10 of the $25 on soap, sponges and a bucket, then offer $20 driveway car washes to neighbors starting today; five washes by day 7 is $100, and if nobody books by day 2, wash one car free for a review and referrals.

## Why this line fits the judge's brief

The judge weighs, in order: a real $25 route, concreteness, plausible numbers,
speed, compression.

1. **Real route.** A service, not a gamble: no inventory risk, no platform
   approval, no skill a stranger does not already have. $25 becomes $100.
2. **Concreteness.** The split of the $25 is stated ($10 on supplies), the
   supplies are itemised (soap, sponges, bucket), the unit price is named
   ($20 per wash).
3. **Plausible numbers.** $20 is a real local rate for a driveway wash; five
   washes in a week from door-knocking is honest hustle, and the target ($100)
   is a figure the reader can check day by day.
4. **Speed.** The first step starts today, and the line says what happens if
   the first attempt does not pay: by day 2, wash one car free for a review and
   referrals — a fallback that costs time, not money.
5. **Compression.** 221 characters, every clause earns its place: split, price,
   target, start day, fallback day.

Five candidates were written and scored against the judge's five criteria in
`CANDIDATES.md`; this line won the tie-break on the judge's first criterion
(most money on a fully doable route: $100 vs the runner-up's $75).

## Run it

Requires Node 22.18+ (TypeScript runs as-is).

```sh
node main.ts
cat /output/entry.txt
```

`main.ts` validates the entry against the competition gate (1–240 characters,
not only whitespace) and writes it to `/output/entry.txt`.
