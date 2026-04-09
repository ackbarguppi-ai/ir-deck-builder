"use client";

import { Slide } from "@/lib/types";
import TitleSlide from "./slides/TitleSlide";
import SafeHarborSlide from "./slides/SafeHarborSlide";
import AgendaSlide from "./slides/AgendaSlide";
import FinancialHighlightsSlide from "./slides/FinancialHighlightsSlide";
import RevenueChartSlide from "./slides/RevenueChartSlide";
import SegmentBreakdownSlide from "./slides/SegmentBreakdownSlide";
import KeyMetricsSlide from "./slides/KeyMetricsSlide";
import StrategicPrioritiesSlide from "./slides/StrategicPrioritiesSlide";
import MarketOpportunitySlide from "./slides/MarketOpportunitySlide";
import ProductUpdateSlide from "./slides/ProductUpdateSlide";
import CustomerMetricsSlide from "./slides/CustomerMetricsSlide";
import GuidanceOutlookSlide from "./slides/GuidanceOutlookSlide";
import ManagementTeamSlide from "./slides/ManagementTeamSlide";
import QAndASlide from "./slides/QAndASlide";
import AppendixSlide from "./slides/AppendixSlide";

interface Props {
  slide: Slide;
  primaryColor: string;
}

export default function SlideRenderer({ slide, primaryColor }: Props) {
  switch (slide.type) {
    case "title":
      return <TitleSlide slide={slide} primaryColor={primaryColor} />;
    case "safeHarbor":
      return <SafeHarborSlide slide={slide} primaryColor={primaryColor} />;
    case "agenda":
      return <AgendaSlide slide={slide} primaryColor={primaryColor} />;
    case "financialHighlights":
      return <FinancialHighlightsSlide slide={slide} primaryColor={primaryColor} />;
    case "revenueChart":
      return <RevenueChartSlide slide={slide} primaryColor={primaryColor} />;
    case "segmentBreakdown":
      return <SegmentBreakdownSlide slide={slide} primaryColor={primaryColor} />;
    case "keyMetrics":
      return <KeyMetricsSlide slide={slide} primaryColor={primaryColor} />;
    case "strategicPriorities":
      return <StrategicPrioritiesSlide slide={slide} primaryColor={primaryColor} />;
    case "marketOpportunity":
      return <MarketOpportunitySlide slide={slide} primaryColor={primaryColor} />;
    case "productUpdate":
      return <ProductUpdateSlide slide={slide} primaryColor={primaryColor} />;
    case "customerMetrics":
      return <CustomerMetricsSlide slide={slide} primaryColor={primaryColor} />;
    case "guidanceOutlook":
      return <GuidanceOutlookSlide slide={slide} primaryColor={primaryColor} />;
    case "managementTeam":
      return <ManagementTeamSlide slide={slide} primaryColor={primaryColor} />;
    case "qAndA":
      return <QAndASlide slide={slide} primaryColor={primaryColor} />;
    case "appendix":
      return <AppendixSlide slide={slide} primaryColor={primaryColor} />;
    default:
      return (
        <div className="flex items-center justify-center h-full text-gray-400">
          Unknown slide type
        </div>
      );
  }
}
