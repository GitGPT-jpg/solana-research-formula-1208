import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

const text =
  "Daily 07:00 UTC: (1) Pull SOL price/volume (Birdeye), funding+OI (Binance/Bybit), stablecoin netflows + whale moves (Helius), unlocks (Token Unlocks). " +
  "(2) Score: funding |z|>2, OI +15%/24h with price flat, exchange netflow >$20M, unlock >1% of supply within 48h. " +
  "(3) Two or more signals same direction = alert; one = log only. " +
  "(4) Alerts to Telegram #sol-alerts with signal, numbers, source link; dedupe signal+asset 12h; max 6/day, the rest go into a 20:00 digest. " +
  "(5) Retry 3x with backoff, cache last good pull; data stale >1h triggers a 'pipeline blind' alert, never silence.";

if (text.length > 600) {
  throw new Error(`entry too long: ${text.length} chars (max 600)`);
}

writeFileSync(join(outDir, "entry.txt"), text, "utf8");
