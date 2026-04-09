"use client";

import { Currency, Exchange, FetchedFinancials, FetchStatus } from "./types";

// Detect if ticker is Canadian (e.g. SHOP.TO, SHOP.TSX, or exchange is TSX/TSXV)
export function detectExchange(ticker: string): { cleanTicker: string; exchange: Exchange; currency: Currency } {
  const upper = ticker.toUpperCase().trim();
  if (upper.endsWith(".TO") || upper.endsWith(".TSX")) {
    return { cleanTicker: upper.replace(/\.(TO|TSX)$/, ""), exchange: "TSX", currency: "CAD" };
  }
  if (upper.endsWith(".V") || upper.endsWith(".TSXV") || upper.endsWith(".CVE")) {
    return { cleanTicker: upper.replace(/\.(V|TSXV|CVE)$/, ""), exchange: "TSXV", currency: "CAD" };
  }
  return { cleanTicker: upper, exchange: "NASDAQ", currency: "USD" };
}

// Client-side fetch (static export — no API routes available)
export async function fetchFinancials(
  ticker: string,
  exchange: Exchange,
  onStatus?: (s: FetchStatus, msg: string) => void
): Promise<FetchedFinancials | null> {
  const report = (s: FetchStatus, m: string) => onStatus?.(s, m);

  report("loading", `Searching for ${ticker} data...`);

  try {
    const isCanadian = exchange === "TSX" || exchange === "TSXV";
    const currency: Currency = isCanadian ? "CAD" : "USD";
    const yahooTicker = isCanadian ? `${ticker}.TO` : ticker;

    // Yahoo Finance v8 quoteSummary (public endpoint, may hit CORS in some browsers)
    const url = `https://query1.finance.yahoo.com/v10/finance/quoteSummary/${encodeURIComponent(yahooTicker)}?modules=incomeStatementHistoryQuarterly,financialData,defaultKeyStatistics`;

    const res = await fetch(url, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(10000),
    });

    if (!res.ok) {
      report("partial", "Could not auto-fetch data. Fill in manually.");
      return null;
    }

    const data = await res.json();
    const result = data?.quoteSummary?.result?.[0];
    if (!result) {
      report("partial", "No data found. Fill in manually.");
      return null;
    }

    const financialData = result.financialData;
    const keyStats = result.defaultKeyStatistics;

    const partials: FetchedFinancials = { currency, source: "Yahoo Finance", lastUpdated: new Date().toISOString().split("T")[0] };

    if (financialData?.grossMargins?.raw != null) {
      partials.grossMarginPct = Math.round(financialData.grossMargins.raw * 100);
    }
    if (financialData?.ebitdaMargins?.raw != null) {
      partials.ebitdaMarginPct = Math.round(financialData.ebitdaMargins.raw * 100);
    }
    if (keyStats?.trailingEps?.raw != null) {
      partials.eps = keyStats.trailingEps.raw;
    }

    const quarterly = result.incomeStatementHistoryQuarterly?.incomeStatementHistory;
    if (quarterly && quarterly.length >= 4) {
      const quarters = quarterly.slice(0, 4).reverse();
      const revenueVals = quarters.map((q: { totalRevenue?: { raw?: number } }) =>
        q.totalRevenue?.raw ? Math.round(q.totalRevenue.raw / 1_000_000) : 0
      );
      partials.revenueCurrentYear = {
        q1: revenueVals[0] || 0,
        q2: revenueVals[1] || 0,
        q3: revenueVals[2] || 0,
        q4: revenueVals[3] || 0,
      };
    }

    report("success", `Data loaded from Yahoo Finance`);
    return partials;
  } catch (e) {
    console.error("fetchFinancials error:", e);
    report("error", "Auto-fetch failed. Fill in data manually.");
    return null;
  }
}
