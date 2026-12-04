import { mkdirSync, writeFileSync } from "node:fs";

// SOL call for 5 Dec 2026: $70.50 close, invalidation $64.45 (7-day low).
// Fresh price at build time (4 Dec ~17:20 WIB): ~$67, day range $62.29-$70.87.
const entry =
  "SOL closes tomorrow at $70.50: the Dec 3 flush to $62.35 held and buyers are already lifting it back toward $67, so the oversold bounce extends as BTC steadies. Wrong if SOL closes below $64.45, the 7-day low, which opens $60.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
