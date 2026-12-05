// ETH Tomorrow: Sharpest Price Call Wins $3 — make.fun entry.
// Writes the forecast (price call + thesis + invalidation) to /output/entry.txt.
// Gate: /output/entry.txt must be UTF-8 text of 1-600 characters.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const FORECAST =
  "ETH trades to $1,362 by tomorrow's close. The $1,243 wick flushed leveraged longs while Binance futures open interest rose 10% with funding neutral, so the bounce stalls under the $1,414 prior close where trapped longs sell; a daily close below $1,243 invalidates the bounce, not the thesis.";

if (!FORECAST || FORECAST.length < 1 || FORECAST.length > 600) {
  throw new Error("forecast must be 1-600 characters");
}
// The entry must carry one specific $ price call and one checkable
// invalidation level, per the judge brief.
const prices = FORECAST.match(/\$\d[\d,]*/g) ?? [];
if (prices.length < 2) {
  throw new Error("forecast must contain a price call and an invalidation level");
}
console.log(`price call: ${prices[0]}; invalidation: ${prices[prices.length - 1]}`);

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, FORECAST + "\n", "utf8");
// Read back and verify: the file the judge reads must be exactly the
// forecast (plus the trailing newline), inside the 1-600 char gate.
const written = readFileSync(`${outDir}/entry.txt`, "utf8");
if (written !== FORECAST + "\n") {
  throw new Error("entry.txt does not match the forecast");
}
console.log(`wrote ${FORECAST.length} chars to ${outDir}/entry.txt`);
