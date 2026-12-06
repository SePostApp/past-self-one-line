import { mkdirSync, writeFileSync } from "node:fs";

// Past-self warning entry: one line, 116 chars (gate: 1-280 chars).
// A message to my past self moments before the XAUUSD long at 4,857:
// specific price, specific loss, specific time — the line that would
// have stopped the trade. No trailing newline: the file holds exactly
// the line, nothing else.
const LINE =
  "Past me, don't buy XAUUSD at 4,857 — in 40 minutes you'll be $312 down at 3 a.m. begging a red candle to turn green.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
