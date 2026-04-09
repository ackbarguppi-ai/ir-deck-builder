import { DeckData } from "./types";

export const SAMPLE_DATA: DeckData = {
  company: {
    companyName: "Acme Corp",
    ticker: "ACME",
    industry: "Technology",
    presentationType: "quarterly-earnings",
    exchange: "NASDAQ",
    currency: "USD",
    primaryColor: "#1e3a5f",
    secondaryColor: "#0ea5e9",
    logo: null,
    fiscalYear: 2026,
  },
  financial: {
    revenueCurrentYear: { q1: 142, q2: 156, q3: 168, q4: 183 },
    revenuePriorYear: { q1: 115, q2: 128, q3: 137, q4: 149 },
    grossMargin: 72,
    ebitdaMargin: 28,
    netIncome: 41.2,
    eps: 0.84,
    kpis: [
      { name: "Annual Recurring Revenue", value: "649", unit: "M", change: "+24%" },
      { name: "Net Revenue Retention", value: "118", unit: "%", change: "+3pts" },
      { name: "Customers (>$100K ARR)", value: "1,842", unit: "", change: "+31%" },
      { name: "Free Cash Flow", value: "87", unit: "M", change: "+45%" },
      { name: "R&D Investment", value: "19", unit: "% of Rev", change: "" },
    ],
    guidanceRevenueLow: 190,
    guidanceRevenueHigh: 198,
    guidancePeriod: "Q1 2027",
    strategicHighlights: [
      "Launched Acme AI Platform — 2,300 enterprise customers onboarded in first 90 days",
      "Expanded into EMEA with new London and Frankfurt data centers",
      "Completed acquisition of DataStream Analytics, accelerating data pipeline capabilities",
      "Grew partner ecosystem to 450+ certified integration partners",
      "Named Leader in Gartner Magic Quadrant for Cloud Infrastructure Platforms",
    ],
    segments: [
      { name: "Cloud", revenue: 45 },
      { name: "Enterprise", revenue: 35 },
      { name: "SMB", revenue: 20 },
    ],
    reportingQuarter: 4,
  },
  inspiration: {
    decks: [],
    stylePreference: "balanced",
    tonePreference: "growth-focused",
  },
};
