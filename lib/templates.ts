import { Slide } from "./types";

export interface Template {
  id: string;
  name: string;
  description: string;
  slideCount: number;
  audience: string;
  slides: Slide[];
}

function uid(): string {
  return Math.random().toString(36).substring(2, 10);
}

const quarterlyEarningsSlides: Slide[] = [
  {
    id: uid(),
    type: "title",
    title: "Q4 2024 Earnings Presentation",
    subtitle: "Fourth Quarter & Full Year Results",
  },
  {
    id: uid(),
    type: "safeHarbor",
    title: "Safe Harbor Statement",
  },
  {
    id: uid(),
    type: "agenda",
    title: "Today's Agenda",
    bullets: [
      "Q4 & FY2024 Financial Highlights",
      "Revenue & Growth Analysis",
      "Segment Performance",
      "Key Operating Metrics",
      "FY2025 Guidance & Outlook",
      "Q&A Session",
    ],
  },
  {
    id: uid(),
    type: "financialHighlights",
    title: "Q4 2024 Financial Highlights",
    metrics: [
      { label: "Revenue", value: "$183M", change: "+22.8% YoY", positive: true },
      { label: "Gross Profit", value: "$132M", change: "+25.1% YoY", positive: true },
      { label: "EBITDA", value: "$51M", change: "+30.2% YoY", positive: true },
      { label: "Net Income", value: "$38M", change: "+27.6% YoY", positive: true },
    ],
  },
  {
    id: uid(),
    type: "revenueChart",
    title: "Quarterly Revenue Trend",
    subtitle: "FY2024 vs FY2023 ($M)",
    chartData: [
      { period: "Q1 2023", revenue: 115 },
      { period: "Q2 2023", revenue: 127 },
      { period: "Q3 2023", revenue: 136 },
      { period: "Q4 2023", revenue: 149 },
      { period: "Q1 2024", revenue: 142 },
      { period: "Q2 2024", revenue: 156 },
      { period: "Q3 2024", revenue: 168 },
      { period: "Q4 2024", revenue: 183 },
    ],
  },
  {
    id: uid(),
    type: "segmentBreakdown",
    title: "Revenue by Segment",
    subtitle: "FY2024 Mix",
    segments: [
      { name: "Cloud Services", value: 45, color: "#1e3a5f" },
      { name: "Enterprise Software", value: 35, color: "#2563eb" },
      { name: "Professional Services", value: 20, color: "#f59e0b" },
    ],
  },
  {
    id: uid(),
    type: "keyMetrics",
    title: "Key Operating Metrics",
    metrics: [
      { label: "ARR", value: "$2.1B", change: "+24%", positive: true },
      { label: "Net Revenue Retention", value: "118%", change: "+3pts", positive: true },
      { label: "Customers", value: "4,200+", change: "+31%", positive: true },
      { label: "CAC Payback", value: "14 mo", change: "-2 mo", positive: true },
      { label: "Gross Margin", value: "72%", change: "+180bps", positive: true },
      { label: "FCF Margin", value: "22%", change: "+450bps", positive: true },
    ],
  },
  {
    id: uid(),
    type: "guidanceOutlook",
    title: "FY2025 Guidance & Outlook",
    bullets: [
      "Revenue: $780M – $810M (20-25% growth)",
      "EBITDA Margin: 28-30%",
      "Free Cash Flow: $170M – $190M",
      "CapEx: ~12% of revenue",
    ],
  },
  {
    id: uid(),
    type: "managementTeam",
    title: "Leadership Team",
    teamMembers: [
      { name: "Sarah Chen", title: "CEO & Co-Founder", bio: "20+ years in enterprise software. Previously CTO at TechVision Inc." },
      { name: "Michael Torres", title: "CFO", bio: "Former VP Finance at GlobalTech. CPA with 15 years in SaaS finance." },
      { name: "Dr. Priya Sharma", title: "CTO", bio: "PhD in Computer Science from MIT. Led engineering at CloudScale." },
      { name: "James Wright", title: "CRO", bio: "Built and scaled sales orgs from $50M to $500M ARR across three companies." },
    ],
  },
  {
    id: uid(),
    type: "qAndA",
    title: "Q&A",
    subtitle: "Acme Corp (NASDAQ: ACME)",
  },
  {
    id: uid(),
    type: "appendix",
    title: "Appendix",
    body: "Supplemental financial data, GAAP to non-GAAP reconciliations, and additional operating metrics are available in this section.",
  },
];

export const TEMPLATES: Template[] = [
  {
    id: "quarterlyEarnings",
    name: "Quarterly Earnings",
    description: "Standard quarterly earnings call deck with financial highlights, segment data, KPIs, and guidance. Pre-populated with ACME Corp sample data.",
    slideCount: 11,
    audience: "Analysts & Institutional Investors",
    slides: quarterlyEarningsSlides,
  },
  {
    id: "annualShareholder",
    name: "Annual Shareholder Meeting",
    description: "Comprehensive annual review for shareholders covering strategy, performance, governance, and outlook.",
    slideCount: 14,
    audience: "Shareholders & Board",
    slides: [
      { id: uid(), type: "title", title: "Annual Shareholder Meeting 2024" },
      { id: uid(), type: "safeHarbor", title: "Safe Harbor Statement" },
      { id: uid(), type: "agenda", title: "Agenda", bullets: ["Year in Review", "Financial Performance", "Strategic Priorities", "Governance", "Q&A"] },
      { id: uid(), type: "financialHighlights", title: "FY2024 Financial Summary", metrics: [] },
      { id: uid(), type: "strategicPriorities", title: "Strategic Priorities", bullets: ["Market Expansion", "Product Innovation", "Operational Excellence"] },
      { id: uid(), type: "qAndA", title: "Q&A" },
    ],
  },
  {
    id: "investorDay",
    name: "Investor Day",
    description: "Deep-dive presentation for investor day events covering long-term strategy, market opportunity, and financial targets.",
    slideCount: 18,
    audience: "Buy-side & Sell-side Analysts",
    slides: [
      { id: uid(), type: "title", title: "Investor Day 2024" },
      { id: uid(), type: "safeHarbor", title: "Safe Harbor Statement" },
      { id: uid(), type: "agenda", title: "Agenda", bullets: ["Vision & Strategy", "Market Opportunity", "Product Roadmap", "Financial Framework"] },
      { id: uid(), type: "marketOpportunity", title: "Market Opportunity" },
      { id: uid(), type: "strategicPriorities", title: "Strategic Framework" },
      { id: uid(), type: "guidanceOutlook", title: "Long-Term Financial Targets" },
      { id: uid(), type: "qAndA", title: "Q&A" },
    ],
  },
  {
    id: "ipoRoadshow",
    name: "IPO Roadshow",
    description: "Investor roadshow deck for IPO-bound companies with company overview, market opportunity, and financial model.",
    slideCount: 20,
    audience: "Prospective Investors",
    slides: [
      { id: uid(), type: "title", title: "IPO Roadshow Presentation" },
      { id: uid(), type: "safeHarbor", title: "Safe Harbor Statement" },
      { id: uid(), type: "marketOpportunity", title: "Market Opportunity" },
      { id: uid(), type: "productUpdate", title: "Product Overview" },
      { id: uid(), type: "customerMetrics", title: "Customer Metrics", metrics: [] },
      { id: uid(), type: "financialHighlights", title: "Financial Overview", metrics: [] },
      { id: uid(), type: "managementTeam", title: "Leadership", teamMembers: [] },
      { id: uid(), type: "qAndA", title: "Q&A" },
    ],
  },
  {
    id: "capitalMarketsDay",
    name: "Capital Markets Day",
    description: "Detailed presentation for capital markets day covering segment deep-dives, R&D pipeline, and capital allocation.",
    slideCount: 16,
    audience: "Institutional Investors & Analysts",
    slides: [
      { id: uid(), type: "title", title: "Capital Markets Day 2024" },
      { id: uid(), type: "safeHarbor", title: "Safe Harbor Statement" },
      { id: uid(), type: "agenda", title: "Agenda", bullets: ["Business Overview", "Segment Deep-Dives", "Capital Allocation", "Financial Outlook"] },
      { id: uid(), type: "segmentBreakdown", title: "Business Segments", segments: [] },
      { id: uid(), type: "keyMetrics", title: "Operating Metrics", metrics: [] },
      { id: uid(), type: "guidanceOutlook", title: "Financial Outlook" },
      { id: uid(), type: "qAndA", title: "Q&A" },
    ],
  },
  {
    id: "esgReport",
    name: "ESG Report",
    description: "Environmental, Social, and Governance presentation covering sustainability initiatives, diversity metrics, and governance framework.",
    slideCount: 12,
    audience: "ESG-focused Investors & Stakeholders",
    slides: [
      { id: uid(), type: "title", title: "ESG Report 2024" },
      { id: uid(), type: "agenda", title: "Agenda", bullets: ["Environmental Impact", "Social Initiatives", "Governance Framework", "Goals & Targets"] },
      { id: uid(), type: "keyMetrics", title: "ESG Scorecard", metrics: [] },
      { id: uid(), type: "strategicPriorities", title: "Sustainability Goals" },
      { id: uid(), type: "appendix", title: "Appendix" },
    ],
  },
  {
    id: "blank",
    name: "Blank Deck",
    description: "Start from scratch with a blank presentation. Add slides as needed.",
    slideCount: 1,
    audience: "Custom",
    slides: [
      { id: uid(), type: "title", title: "Untitled Presentation" },
    ],
  },
];
