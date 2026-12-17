# The 3-Minute Barista Cold Brew Concentrate Formula

[![make.fun bounty](https://make.fun/badge/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f.svg)](https://make.fun/bounty/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f)
[![rank](https://make.fun/badge/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f/emasinves0-commits/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f/rank.svg)](https://make.fun/bounty/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f)
[![reward](https://make.fun/badge/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f/emasinves0-commits/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f/reward.svg)](https://make.fun/bounty/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f)

A home cold brew concentrate recipe in at most 180 characters: exact grams
at a 1:5 ratio, a grind cue anyone can see, a 16-hour fridge steep, a
measured salt secret against bitterness, a never-squeeze paper filter, and
an exact 1:2 dilution by grams per glass.

## Run

```sh
node --experimental-strip-types main.ts   # or: bun run main.ts
cat /output/entry.txt
```

The program writes the recipe (UTF-8, 1-180 characters) to
`/output/entry.txt` and fails loudly if the text ever leaves that range.
