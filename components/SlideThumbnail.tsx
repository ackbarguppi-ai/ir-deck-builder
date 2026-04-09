"use client";

import { Slide } from "@/lib/types";
import { X } from "lucide-react";

const SLIDE_TYPE_LABELS: Record<string, string> = {
  title: "Title",
  safeHarbor: "Safe Harbor",
  agenda: "Agenda",
  financialHighlights: "Financials",
  revenueChart: "Revenue",
  segmentBreakdown: "Segments",
  keyMetrics: "Metrics",
  strategicPriorities: "Strategy",
  marketOpportunity: "Market",
  productUpdate: "Product",
  customerMetrics: "Customers",
  guidanceOutlook: "Guidance",
  managementTeam: "Team",
  qAndA: "Q&A",
  appendix: "Appendix",
};

interface Props {
  slide: Slide;
  index: number;
  isSelected: boolean;
  onSelect: () => void;
  onDelete: () => void;
}

export default function SlideThumbnail({ slide, index, isSelected, onSelect, onDelete }: Props) {
  return (
    <div
      className={`group relative cursor-pointer rounded-lg border-2 p-2 transition-all ${
        isSelected ? "border-blue-500 bg-blue-50" : "border-transparent hover:border-gray-300 bg-white"
      }`}
      onClick={onSelect}
    >
      <div className="aspect-video bg-white rounded border border-gray-200 flex flex-col items-center justify-center p-2 text-center overflow-hidden">
        <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide">
          {SLIDE_TYPE_LABELS[slide.type] || slide.type}
        </p>
        <p className="text-xs font-medium text-gray-700 mt-1 line-clamp-2 leading-tight">
          {slide.title}
        </p>
      </div>
      <p className="text-[10px] text-gray-400 mt-1 text-center">Slide {index + 1}</p>
      <button
        className="absolute top-1 right-1 w-5 h-5 rounded-full bg-red-500 text-white items-center justify-center text-xs hidden group-hover:flex"
        onClick={(e) => {
          e.stopPropagation();
          onDelete();
        }}
      >
        <X size={12} />
      </button>
    </div>
  );
}
