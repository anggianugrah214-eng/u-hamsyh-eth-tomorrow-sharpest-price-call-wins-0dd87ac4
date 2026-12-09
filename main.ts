// u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4 entry (Node 22, standard library only).
//
// The sharpest one-to-two sentence call on ETH for the next trading day:
// a direction, one key catalyst behind the move, and the exact level that
// proves the call wrong. This program writes that call, and nothing else,
// to /output/entry.txt, where the house judge reads it.
//
// The gate: 1 to 240 characters, not only whitespace.
//
// The call (written 9 Dec 2026, for 10 Dec 2026): ETH is trading around
// $1,422, down about 14% over the last seven days and about 32% over the
// last thirty, with a 24-hour range of $1,401-$1,467. The FOMC meets 9 Dec
// and US CPI prints 10 Dec — a hold plus a hot CPI extends the slide.
// Direction: down, to $1,350. Catalyst: the FOMC holds rates and a hot CPI
// print. Invalidation: one exact price, $1,468 (above the 24-hour high) —
// a trade above it proves the call wrong.
//
// Draft 1 (CHOSEN): down to $1,350 on the FOMC hold plus hot CPI, wrong
// above $1,468.
//   "ETH drops to $1,350 tomorrow: the FOMC holds rates and a hot CPI
//   print extends the 14% weekly slide. Wrong if ETH trades above $1,468."
//
// Draft 2 (the dovish surprise, opposite direction):
//   "ETH bounces to $1,520 tomorrow as a dovish FOMC surprises a market
//   priced for pain. Wrong if ETH closes below $1,400."
//
// Draft 3 (the outflow grind):
//   "ETH grinds to $1,380 tomorrow: ETF outflows continue and the CPI
//   print gives sellers fresh cover. Wrong if ETH trades above $1,470."
//
// Draft 4 (the dip-buyer defence, opposite direction):
//   "ETH reclaims $1,480 tomorrow after the FOMC signals cuts and dip
//   buyers defend $1,400. Wrong if ETH trades below $1,399."
//
// Run the way the grader does:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';

// Draft 1 (chosen): a committed direction (down to $1,350), one specific
// checkable catalyst (FOMC holds rates + hot CPI print, both dated), and a
// single exact invalidation price ($1,468, just above the 24-hour high) —
// no range, no hedge, no second direction. Verified by running it:
// entry.txt holds exactly this call, 134 code points, inside the
// 240-character gate. No personal details anywhere in this file.
const LINE =
  "ETH drops to $1,350 tomorrow: the FOMC holds rates and a hot CPI print extends the 14% weekly slide. Wrong if ETH trades above $1,468.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate: 1 to 240 characters, not only whitespace.
// Spread into an array so the count is in code points, not UTF-16 units.
const codePoints = [...LINE].length;
if (codePoints < 1 || codePoints > 240 || !LINE.trim()) {
  console.error(`line fails the gate: ${codePoints} code points`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
// Written as UTF-8 with no trailing newline, so the file holds exactly the
// entry and nothing else.
writeFileSync(`${outputDir}/entry.txt`, LINE, 'utf8');
