export type PresentationType =
  | "quarterly-earnings"
  | "annual-meeting"
  | "investor-day"
  | "ipo-roadshow"
  | "esg-report";

export type Industry =
  | "Technology"
  | "Healthcare"
  | "Financial Services"
  | "Consumer"
  | "Energy"
  | "Industrials"
  | "Real Estate"
  | "Materials"
  | "Utilities"
  | "Telecommunications"
  | "Other";

export type Exchange = "NYSE" | "NASDAQ" | "TSX" | "TSXV" | "Other";
export type Currency = "USD" | "CAD";

export interface CompanyInfo {
  companyName: string;
  ticker: string;
  industry: Industry;
  presentationType: PresentationType;
  exchange: Exchange;
  currency: Currency;
  primaryColor: string;
  secondaryColor: string;
  logo: string | null; // base64
  fiscalYear: number;
  irPageUrl?: string;
}

export interface QuarterlyRevenue {
  q1: number;
  q2: number;
  q3: number;
  q4: number;
}

export interface KPI {
  name: string;
  value: string;
  unit: string;
  change: string;
}

export interface Segment {
  name: string;
  revenue: number; // percentage
}

export interface FinancialData {
  revenueCurrentYear: QuarterlyRevenue;
  revenuePriorYear: QuarterlyRevenue;
  grossMargin: number;
  ebitdaMargin: number;
  netIncome: number;
  eps: number;
  kpis: KPI[];
  guidanceRevenueLow: number;
  guidanceRevenueHigh: number;
  guidancePeriod: string;
  strategicHighlights: string[];
  segments: Segment[];
  reportingQuarter: 1 | 2 | 3 | 4;
}

export interface InspirationDeck {
  id: string;
  type: "upload" | "url" | "example";
  name: string;
  url?: string;
  fileBase64?: string;
  fileName?: string;
  styleNotes?: string;
}

export interface InspirationData {
  decks: InspirationDeck[];
  stylePreference: "formal" | "modern" | "data-heavy" | "narrative" | "balanced";
  tonePreference: "conservative" | "growth-focused" | "analytical" | "storytelling";
}

export interface DeckData {
  company: CompanyInfo;
  financial: FinancialData;
  inspiration?: InspirationData;
}

export interface FetchedFinancials {
  companyName?: string;
  sector?: string;
  currency: Currency;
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

export type FetchStatus = "idle" | "loading" | "success" | "partial" | "error";

// --- Deck Builder types ---

export type SlideType =
  | "title"
  | "safeHarbor"
  | "agenda"
  | "financialHighlights"
  | "revenueChart"
  | "segmentBreakdown"
  | "keyMetrics"
  | "strategicPriorities"
  | "marketOpportunity"
  | "productUpdate"
  | "customerMetrics"
  | "guidanceOutlook"
  | "managementTeam"
  | "qAndA"
  | "appendix";

export interface QuarterlyData {
  period: string;
  revenue: number;
  grossProfit?: number;
  ebitda?: number;
  netIncome?: number;
  eps?: number;
}

export interface MetricCard {
  label: string;
  value: string;
  change: string;
  positive: boolean;
  footnote?: string;
}

export interface TeamMember {
  name: string;
  title: string;
  bio: string;
}

export interface SegmentData {
  name: string;
  value: number;
  color: string;
}

export interface Slide {
  id: string;
  type: SlideType;
  title: string;
  subtitle?: string;
  body?: string;
  bullets?: string[];
  chartData?: QuarterlyData[];
  metrics?: MetricCard[];
  teamMembers?: TeamMember[];
  segments?: SegmentData[];
  isNonGAAP?: boolean;
}

export interface Deck {
  id: string;
  name: string;
  company: string;
  ticker: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  currency: string;
  fiscalYearEnd: string;
  createdAt: string;
  updatedAt: string;
  slides: Slide[];
}

export interface Settings {
  company: string;
  ticker: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  currency: string;
  fiscalYearEnd: string;
  safeHarborText: string;
  openaiApiKey: string;
  logoBase64: string;
}
