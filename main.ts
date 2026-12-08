// BTC Tomorrow: Sharpest Price Call Wins
// V1 of 10 variants — chosen for the full 271/279 pattern match:
// exact price + timestamp, a 4-step named arithmetic chain, exact invalidation.
// Writes one two-sentence BTC price call for tomorrow (00:00 UTC 9 Dec 2026
// close) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Direction + key catalyst + exact invalidation level, per the brief.
import { writeFileSync, mkdirSync } from "node:fs";

const entry =
  "$48,039 at the 00:00 UTC 9 Dec close: the Dec 1 close $59,696 to the Dec 5 low $40,833 is an $18,863 range, and its 38.2% retrace lands at $48,039, just under the $48,400 resistance that rejected Dec 7's $48,767 high; ETF outflows eased from $715.6M on Dec 3 to $535.7M on Dec 4 after $7B of longs flushed. Wrong below the Dec 7 low $45,867.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
