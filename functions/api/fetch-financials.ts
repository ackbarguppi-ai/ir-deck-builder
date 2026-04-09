// Cloudflare Pages Function — runs as a Worker at /api/fetch-financials
// Handles financial data fetching for US (Yahoo Finance / SEC EDGAR) and
// Canadian (TMX Money / Yahoo Finance .TO) companies.

interface Env {
  [key: string]: unknown;
}

type Currency = "USD" | "CAD";
type Exchange = "NYSE" | "NASDAQ" | "TSX" | "TSXV" | "Other";

interface Segment {
  name: string;
  revenue: number;
}

interface QuarterlyRevenue {
  q1: number;
  q2: number;
  q3: number;
  q4: number;
}

interface FetchedFinancials {
  currency: Currency;
  companyName?: string;
  sector?: string;
  revenueCurrentYear?: Partial<QuarterlyRevenue>;
  revenuePriorYear?: Partial<QuarterlyRevenue>;
  grossMarginPct?: number;
  ebitdaMarginPct?: number;
  netIncome?: number;
  eps?: number;
  segments?: Segment[];
  reportingQuarter?: 1 | 2 | 3 | 4;
  irPageUrl?: string;
  source?: string;
  lastUpdated?: string;
}

async function fetchYahooFinance(ticker: string, currency: Currency): Promise<Partial<FetchedFinancials>> {
  try {
    const yahooTicker = currency === "CAD" ? `${ticker}.TO` : ticker;
    const url = `https://query1.finance.yahoo.com/v10/finance/quoteSummary/${encodeURIComponent(yahooTicker)}?modules=incomeStatementHistory,incomeStatementHistoryQuarterly,financialData,summaryProfile,defaultKeyStatistics`;

    const res = await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
        Accept: "application/json",
        "Accept-Language": "en-US,en;q=0.9",
        Referer: "https://finance.yahoo.com/",
      },
    });

    if (!res.ok) return {};

    const data: {
      quoteSummary?: {
        result?: Array<{
          summaryProfile?: { sector?: string };
          financialData?: { grossMargins?: { raw?: number }; ebitdaMargins?: { raw?: number } };
          defaultKeyStatistics?: { trailingEps?: { raw?: number } };
          incomeStatementHistoryQuarterly?: {
            incomeStatementHistory?: Array<{
              totalRevenue?: { raw?: number };
              netIncome?: { raw?: number };
            }>;
          };
          incomeStatementHistory?: {
            incomeStatementHistory?: Array<{
              totalRevenue?: { raw?: number };
            }>;
          };
        }>;
      };
    } = await res.json();

    const result = data?.quoteSummary?.result?.[0];
    if (!result) return {};

    const partials: Partial<FetchedFinancials> = {
      source: "Yahoo Finance",
      currency,
      lastUpdated: new Date().toISOString().split("T")[0],
    };

    if (result.summaryProfile?.sector) partials.sector = result.summaryProfile.sector;
    if (result.financialData?.grossMargins?.raw != null) {
      partials.grossMarginPct = Math.round(result.financialData.grossMargins.raw * 100);
    }
    if (result.financialData?.ebitdaMargins?.raw != null) {
      partials.ebitdaMarginPct = Math.round(result.financialData.ebitdaMargins.raw * 100);
    }
    if (result.defaultKeyStatistics?.trailingEps?.raw != null) {
      partials.eps = Math.round(result.defaultKeyStatistics.trailingEps.raw * 100) / 100;
    }

    const quarterly = result.incomeStatementHistoryQuarterly?.incomeStatementHistory;
    if (quarterly && quarterly.length >= 4) {
      const quarters = quarterly.slice(0, 4).reverse();
      const revenueVals = quarters.map((q) =>
        q.totalRevenue?.raw ? Math.round(q.totalRevenue.raw / 1_000_000) : 0
      );
      partials.revenueCurrentYear = {
        q1: revenueVals[0] || 0,
        q2: revenueVals[1] || 0,
        q3: revenueVals[2] || 0,
        q4: revenueVals[3] || 0,
      };
      const netIncomeVals = quarters.map((q) =>
        q.netIncome?.raw ? Math.round(q.netIncome.raw / 1_000_000 * 10) / 10 : 0
      );
      partials.netIncome = netIncomeVals[netIncomeVals.length - 1];
    }

    const annual = result.incomeStatementHistory?.incomeStatementHistory;
    if (annual && annual.length >= 2) {
      const priorYearRev = annual[1]?.totalRevenue?.raw;
      if (priorYearRev) {
        const perQ = Math.round(priorYearRev / 4 / 1_000_000);
        partials.revenuePriorYear = { q1: perQ, q2: perQ, q3: perQ, q4: perQ };
      }
    }

    return partials;
  } catch (e) {
    console.error("Yahoo Finance error:", e);
    return {};
  }
}

async function fetchTMX(ticker: string): Promise<Partial<FetchedFinancials>> {
  try {
    const apiUrl = "https://app-money.tmx.com/graphql";
    const body = JSON.stringify({
      operationName: "getQuoteBySymbol",
      variables: { symbol: ticker, locale: "en" },
      query: `query getQuoteBySymbol($symbol: String, $locale: String) {
        getQuoteBySymbol(symbol: $symbol, locale: $locale) {
          name
          symbol
          sector
          industry
          website
        }
      }`,
    });

    const res = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "User-Agent": "Mozilla/5.0",
        Origin: "https://money.tmx.com",
        Referer: `https://money.tmx.com/en/quote/${ticker}`,
      },
      body,
    });

    if (!res.ok) return {};
    const data: {
      data?: {
        getQuoteBySymbol?: {
          name?: string;
          sector?: string;
          website?: string;
        };
      };
    } = await res.json();
    const profile = data?.data?.getQuoteBySymbol;

    return {
      source: "TMX Money",
      currency: "CAD",
      companyName: profile?.name,
      sector: profile?.sector,
      irPageUrl: profile?.website ? `${profile.website}/investors` : `https://money.tmx.com/en/quote/${ticker}`,
    };
  } catch {
    return {};
  }
}

async function fetchSECEdgar(ticker: string): Promise<Partial<FetchedFinancials>> {
  try {
    // Look up CIK from ticker
    const tickerRes = await fetch(
      `https://data.sec.gov/submissions/CIK${ticker.toUpperCase()}.json`,
      { headers: { "User-Agent": "IR-Deck-Builder research@ir-deck-builder.com" } }
    );
    if (tickerRes.ok) {
      return { source: "SEC EDGAR", currency: "USD" };
    }
    return {};
  } catch {
    return {};
  }
}

export const onRequestGet: PagesFunction<Env> = async (context) => {
  const url = new URL(context.request.url);
  const ticker = (url.searchParams.get("ticker") || "").toUpperCase().trim();
  const exchange = (url.searchParams.get("exchange") || "NASDAQ") as Exchange;

  if (!ticker) {
    return new Response(JSON.stringify({ error: "ticker required" }), {
      status: 400,
      headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" },
    });
  }

  const isCanadian = exchange === "TSX" || exchange === "TSXV";
  const currency: Currency = isCanadian ? "CAD" : "USD";

  let result: FetchedFinancials = { currency };

  if (isCanadian) {
    const [tmxData, yahooData] = await Promise.all([
      fetchTMX(ticker),
      fetchYahooFinance(ticker, "CAD"),
    ]);
    result = { ...result, ...tmxData, ...yahooData };
    if (yahooData.source) result.source = yahooData.source;
    else if (tmxData.source) result.source = tmxData.source;
  } else {
    const [yahooData, edgarData] = await Promise.all([
      fetchYahooFinance(ticker, "USD"),
      fetchSECEdgar(ticker),
    ]);
    result = { ...result, ...edgarData, ...yahooData };
    if (yahooData.source) result.source = yahooData.source;
    else if (edgarData.source) result.source = edgarData.source;
  }

  return new Response(JSON.stringify(result), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "public, max-age=3600",
    },
  });
};

// Handle CORS preflight
export const onRequestOptions: PagesFunction<Env> = async () => {
  return new Response(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
};
