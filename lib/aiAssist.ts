import { SlideType } from "./types";

export const SAFE_HARBOR_TEXT = `This presentation contains forward-looking statements within the meaning of Section 27A of the Securities Act of 1933, as amended, and Section 21E of the Securities Exchange Act of 1934, as amended. These forward-looking statements include, but are not limited to, statements regarding our expected future financial performance, results of operations, guidance, strategy, plans, objectives, and growth opportunities. Forward-looking statements are based on our current expectations and assumptions regarding our business, the economy, and other future conditions. Because forward-looking statements relate to the future, they are subject to inherent uncertainties, risks, and changes in circumstances that are difficult to predict. Our actual results may differ materially from those contemplated by the forward-looking statements. We caution you therefore against relying on any of these forward-looking statements. They are neither statements of historical fact nor guarantees or assurances of future performance. Important factors that could cause actual results to differ materially from those in the forward-looking statements are set forth in our Annual Report on Form 10-K, Quarterly Reports on Form 10-Q, and other filings with the Securities and Exchange Commission. Any forward-looking statement made by us in this presentation speaks only as of the date on which it is made. We undertake no obligation to publicly update any forward-looking statement, whether as a result of new information, future developments, or otherwise, except as may be required by law.`;

const talkingPointsMap: Record<SlideType, string[]> = {
  title: [
    "Welcome investors and introduce the presentation theme",
    "Mention the reporting period and highlight the company mission",
    "Set expectations for the agenda and key takeaways",
  ],
  safeHarbor: [
    "Read or reference the full safe harbor statement",
    "Note that non-GAAP measures may be used with reconciliations in the appendix",
    "Remind audience that forward-looking statements involve risks and uncertainties",
  ],
  agenda: [
    "Walk through today's agenda items and time allocations",
    "Highlight key sections investors should pay attention to",
    "Mention that Q&A will follow the formal presentation",
  ],
  financialHighlights: [
    "Lead with the strongest metric to anchor the narrative",
    "Provide year-over-year and sequential comparisons for context",
    "Highlight margin expansion or contraction drivers",
    "Call out any one-time items or adjustments",
  ],
  revenueChart: [
    "Discuss revenue growth trajectory and acceleration or deceleration trends",
    "Break down organic vs. inorganic growth contributions",
    "Highlight seasonal patterns and how this quarter compares",
    "Provide color on revenue quality — recurring vs. one-time",
  ],
  segmentBreakdown: [
    "Explain the strategic rationale for each business segment",
    "Discuss relative growth rates and margin profiles by segment",
    "Highlight any segment mix shift and what's driving it",
    "Address cross-selling opportunities between segments",
  ],
  keyMetrics: [
    "Connect each KPI to the company's strategic objectives",
    "Provide context on what 'good' looks like for each metric",
    "Highlight metrics that exceeded or missed internal targets",
    "Discuss leading indicators and what they signal for future quarters",
  ],
  strategicPriorities: [
    "Articulate 3-4 clear strategic pillars with measurable goals",
    "Discuss progress against each priority since last update",
    "Explain how capital allocation supports these priorities",
    "Address competitive dynamics and defensive moats",
  ],
  marketOpportunity: [
    "Define TAM, SAM, and SOM with credible third-party sources",
    "Explain current market penetration and runway for growth",
    "Discuss secular tailwinds supporting market expansion",
    "Address competitive landscape and differentiation",
  ],
  productUpdate: [
    "Highlight key product launches and feature releases",
    "Share customer adoption metrics and early feedback",
    "Discuss product roadmap priorities for coming quarters",
    "Connect product investments to revenue growth drivers",
  ],
  customerMetrics: [
    "Discuss net revenue retention and what drives expansion",
    "Highlight customer acquisition costs and payback periods",
    "Share logo wins and notable customer case studies",
    "Address churn trends and mitigation strategies",
  ],
  guidanceOutlook: [
    "Provide specific guidance ranges for revenue and earnings",
    "Discuss key assumptions underlying the guidance",
    "Address any changes vs. prior guidance and the drivers",
    "Highlight investment areas that may impact near-term margins",
    "Reiterate long-term financial model targets",
  ],
  managementTeam: [
    "Briefly introduce each executive and their relevant experience",
    "Highlight recent leadership additions and their strategic fit",
    "Discuss management's track record of execution",
  ],
  qAndA: [
    "Invite questions from analysts and investors",
    "Remind participants of IR contact information for follow-ups",
    "Thank attendees for their time and interest",
  ],
  appendix: [
    "Reference GAAP to non-GAAP reconciliation tables",
    "Point to supplemental data tables for detailed breakdowns",
    "Note where to find the replay and transcript",
  ],
};

export function getTalkingPoints(slideType: SlideType): string[] {
  return talkingPointsMap[slideType] || [];
}
