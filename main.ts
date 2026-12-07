import { mkdirSync, writeFileSync } from "node:fs";

// Christmas Day 2026 Bitcoin forecast, researched 7 Dec 2026.
// Sources: CoinMarketCap / Finnhub price tape, Farside ETF flows,
// Reuters (7 Dec), Deribit / Binance funding data, FOMC calendar.
const ENTRY =
  "Bitcoin trades near $46,300 on 7 Dec, up 6% in a day, 31% below its $59,700 close on 1 Dec after crashing to a $40,953 weekend low, lowest since Jan 2024. The trigger was fear AI advances threaten Bitcoin encryption (Reuters, 7 Dec), not a protocol failure. Fear & Greed sits at 8, extreme fear. US spot ETFs lost $1.38bn in Dec's first four sessions (1-4 Dec), led by BlackRock's IBIT at -$1.13bn, and the Fed is expected to hike 25bp on 9 Dec. Positioning is washed out: Binance funding runs near 5% annualised and Deribit's 30-day future flipped to backwardation on 6 Dec, so the bounce is short-covering, not fresh leverage. Call: $51,000 on Christmas Day, range $44,000-$57,000, 55% confidence. Wrong if ETF outflows top $500m a day again or BTC closes under $41,000.";

// Bounty constraint: entry must be 1-800 chars, not only whitespace.
// Fail loudly instead of silently writing an invalid entry.
if (ENTRY.trim().length < 1 || ENTRY.length > 800) {
  throw new Error(`entry length ${ENTRY.length} outside the 1-800 char limit`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
